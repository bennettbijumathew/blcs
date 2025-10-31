import HttpError from "http-errors";
import express from "express";
import { ddbDocClient } from "../../../utils/dynamoClient.ts";
import {
  ScanCommand,
  UpdateCommand,
  BatchGetCommand,
} from "@aws-sdk/lib-dynamodb";

const { Router } = express;

export default class AdminTeachersRouter {
  readonly routes: express.Router;

  constructor() {
    this.routes = Router();

    // Teacher endpoints
    this.routes.get("/teachers", this.getAllTeachers);
    this.routes.get("/teacher/:teacherId", this.getSpecificTeacher);
    this.routes.put("/teacher/:teacherId", this.updateTeacher);
    this.routes.post("/teacher/:teacherId/class", this.addClassToTeacher);
    this.routes.delete("/teacher/:teacherId/class/:classId", this.removeClassFromTeacher);

    // Filtered dropdown route (only Schedules)
    this.routes.get("/teacher/:teacherId/classes", this.getAvailableClasses);
  }

  //  Get all teachers 
  getAllTeachers = async (_req: express.Request, res: express.Response) => {
    try {
      const command = new ScanCommand({
        TableName: "Users",
        FilterExpression: "begins_with(ID, :prefix)",
        ExpressionAttributeValues: { ":prefix": "Teacher::" },
      });

      const result = await ddbDocClient.send(command);
      res.status(200).send(result.Items || []);
    } catch (err) {
      HttpError.isHttpError(err)
        ? res.status(err.status).send({ message: err.message })
        : res.status(500).send({ message: "Unknown error" });
    }
  };

  //  Get specific teacher with linked classes (Schedules only) 
  getSpecificTeacher = async (req: express.Request, res: express.Response) => {
    try {
      const teacherId = req.params.teacherId;
      const fullTeacherId = teacherId.startsWith("Teacher::")
        ? teacherId
        : `Teacher::${teacherId}`;

      // Get teacher details
      const teacherCmd = new ScanCommand({
        TableName: "Users",
        FilterExpression: "ID = :id AND METADATA = :md",
        ExpressionAttributeValues: {
          ":id": fullTeacherId,
          ":md": "Details",
        },
      });

      const teacherResult = await ddbDocClient.send(teacherCmd);

      if (!teacherResult.Items || teacherResult.Items.length === 0)
        return res.status(404).send({ message: "Teacher not found" });

      const teacherData: any = { id: fullTeacherId, details: null, classes: [], other: [] };
      teacherResult.Items.forEach((item) => {
        const md = item.METADATA || "";
        if (md === "Details") teacherData.details = item;
        else teacherData.other.push(item);
      });

      // Get linked classes (Schedules only)
      const classScan = new ScanCommand({
        TableName: "Classes",
        FilterExpression: "teacherId = :tid AND METADATA = :md",
        ExpressionAttributeValues: { ":tid": fullTeacherId, ":md": "Schedule" },
      });
      const classResult = await ddbDocClient.send(classScan);

      teacherData.classes = (classResult.Items || []).map((cls) => ({
        id: cls.ID,
        title: cls.title || cls.ID.replace("Class::", ""),
      }));

      res.status(200).send(teacherData);
    } catch (err) {
      console.error("Error fetching teacher:", err);
      HttpError.isHttpError(err)
        ? res.status(err.status).send({ message: err.message })
        : res.status(500).send({ message: "Unknown error" });
    }
  };

  //  Update teacher details 
  updateTeacher = async (req: express.Request, res: express.Response) => {
    try {
      const teacherId = req.params.teacherId;
      const { firstName, lastName, email, phoneNumber, gender } = req.body;
      const fullTeacherId = teacherId.startsWith("Teacher::")
        ? teacherId
        : `Teacher::${teacherId}`;

      const command = new UpdateCommand({
        TableName: "Users",
        Key: { ID: fullTeacherId, METADATA: "Details" },
        UpdateExpression:
          "SET firstName = :fn, lastName = :ln, email = :em, phoneNumber = :pn, gender = :gn",
        ExpressionAttributeValues: {
          ":fn": firstName ?? null,
          ":ln": lastName ?? null,
          ":em": email ?? null,
          ":pn": phoneNumber ?? null,
          ":gn": gender ?? null,
        },
        ReturnValues: "ALL_NEW",
      });

      const result = await ddbDocClient.send(command);
      res.status(200).send(result.Attributes);
    } catch (err) {
      console.error("Error updating teacher:", err);
      HttpError.isHttpError(err)
        ? res.status(err.status).send({ message: err.message })
        : res.status(500).send({ message: "Unknown error" });
    }
  };

  //  Add class link (set teacherId in Schedule item) 
  addClassToTeacher = async (req: express.Request, res: express.Response) => {
    try {
      const teacherId = req.params.teacherId;
      const { classId } = req.body as { classId: string };

      const fullTeacherId = teacherId.startsWith("Teacher::")
        ? teacherId
        : `Teacher::${teacherId}`;
      const fullClassId = classId.startsWith("Class::")
        ? classId
        : `Class::${classId}`;

      // Update Schedule record (composite key)
      const command = new UpdateCommand({
        TableName: "Classes",
        Key: { ID: fullClassId, METADATA: "Schedule" },
        UpdateExpression: "SET teacherId = :tid, linkedAt = :now",
        ExpressionAttributeValues: {
          ":tid": fullTeacherId,
          ":now": new Date().toISOString(),
        },
        ReturnValues: "ALL_NEW",
      });

      const result = await ddbDocClient.send(command);
      console.log(`[addClassToTeacher] Linked ${fullClassId} (Schedule) → ${fullTeacherId}`);
      res.status(200).send(result.Attributes);
    } catch (err) {
      console.error("Error linking class to teacher:", err);
      res.status(500).send({ message: "Unknown error" });
    }
  };

  //  Remove class link (clear teacherId only from Schedule) 
  removeClassFromTeacher = async (req: express.Request, res: express.Response) => {
    try {
      const { classId } = req.params;
      const fullClassId = classId.startsWith("Class::")
        ? classId
        : `Class::${classId}`;

      const command = new UpdateCommand({
        TableName: "Classes",
        Key: { ID: fullClassId, METADATA: "Schedule" },
        UpdateExpression: "REMOVE teacherId",
        ReturnValues: "ALL_NEW",
      });

      const result = await ddbDocClient.send(command);
      console.log(`[removeClassFromTeacher] Unlinked ${fullClassId} Schedule`);
      res.status(200).send(result.Attributes);
    } catch (err) {
      console.error("Error removing class link:", err);
      res.status(500).send({ message: "Unknown error" });
    }
  };

  //  Get all classes (Schedules only) not assigned to this teacher 
  getAvailableClasses = async (req: express.Request, res: express.Response) => {
    try {
      const { teacherId } = req.params;
      const fullTeacherId = teacherId.startsWith("Teacher::")
        ? teacherId
        : `Teacher::${teacherId}`;

      const command = new ScanCommand({
        TableName: "Classes",
        FilterExpression: "METADATA = :md",
        ExpressionAttributeValues: { ":md": "Schedule" },
      });

      const result = await ddbDocClient.send(command);
      const items = result.Items || [];

      // Filter to show only unlinked or different teacher classes
      const available = items.filter(
        (cls: any) => !cls.teacherId || cls.teacherId !== fullTeacherId
      );

      const classes = available.map((cls: any) => ({
        id: cls.ID,
        name: cls.title || cls.ID,
        teacherId: cls.teacherId || null,
      }));

      console.log(
        `[getAvailableClasses] Found ${classes.length} unlinked Schedules for ${teacherId}`
      );
      res.status(200).send(classes);
    } catch (err) {
      console.error("Error listing available classes:", err);
      res.status(500).send({ message: "Unknown error" });
    }
  };
}
