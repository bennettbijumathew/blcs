import HttpError from "http-errors";
import express from "express";
import { ddbDocClient } from "../../../utils/dynamoClient.ts";
import {
  ScanCommand,
  UpdateCommand,
  PutCommand,
  DeleteCommand,
  BatchGetCommand,
} from "@aws-sdk/lib-dynamodb";

const { Router } = express;

export default class AdminGuardiansRouter {
  readonly routes: express.Router;

  constructor() {
    this.routes = Router();

    // Students dropdown (unlinked to this guardian) 
    this.routes.get("/guardians/students", this.getAllStudents);
    this.routes.get("/guardian/students", this.getAllStudents);

    // List guardians
    this.routes.get("/guardians", this.getAllGuardians);
    this.routes.get("/guardian", this.getAllGuardians);

    // Get specific guardian  /guardian/students
    this.routes.get("/guardians/:guardianId", this.getSpecificGuardian);
    this.routes.get("/guardian/:guardianId", this.getSpecificGuardian);

    // Update guardian
    this.routes.put("/guardians/:guardianId", this.updateGuardian);
    this.routes.put("/guardian/:guardianId", this.updateGuardian);

    // Add student to guardian
    this.routes.post("/guardians/:guardianId/student", this.addStudentToGuardian);
    this.routes.post("/guardian/:guardianId/student", this.addStudentToGuardian);

    // Remove student from guardian
    this.routes.delete("/guardians/:guardianId/student/:studentId", this.removeStudentFromGuardian);
    this.routes.delete("/guardian/:guardianId/student/:studentId", this.removeStudentFromGuardian);
  }

  //  Get all guardians 
  getAllGuardians = async (_req: express.Request, res: express.Response) => {
    try {
      const command = new ScanCommand({
        TableName: "Users",
        FilterExpression: "begins_with(ID, :prefix)",
        ExpressionAttributeValues: { ":prefix": "Guardian::" },
      });

      const result = await ddbDocClient.send(command);
      res.status(200).send(result.Items || []);
    } catch (err) {
      if (HttpError.isHttpError(err)) {
        res.status(err.status).send({ message: err.message });
      } else {
        res.status(500).send({ message: "Unknown error" });
      }
    }
  };

  //  Get specific guardian (with linked students and details) 
  getSpecificGuardian = async (req: express.Request, res: express.Response) => {
    try {
      const guardianId = req.params.guardianId;
      const fullGuardianId = guardianId.startsWith("Guardian::")
        ? guardianId
        : `Guardian::${guardianId}`;

      // Pull everything for this Guardian::X
      const scanCmd = new ScanCommand({
        TableName: "Users",
        FilterExpression: "ID = :id",
        ExpressionAttributeValues: { ":id": fullGuardianId },
      });

      const result = await ddbDocClient.send(scanCmd);
      if (!result.Items || result.Items.length === 0) {
        return res.status(404).send({ message: "Guardian not found" });
      }

      const guardianData: any = {
        id: fullGuardianId,
        details: null,
        students: [] as any[],
        other: [] as any[],
      };

      const studentIds: string[] = [];

      for (const item of result.Items) {
        const md = item.METADATA || "";
        if (md === "Details") guardianData.details = item;
        else if (md.startsWith("Student::")) {
          guardianData.students.push(item);
          studentIds.push(md);
        } else {
          guardianData.other.push(item);
        }
      }

      // Fetch detail rows for each linked student (Student::X, METADATA=Details)
      if (studentIds.length > 0) {
        const studentDetailsMap = await this.fetchStudentDetails(studentIds);
        guardianData.students = guardianData.students.map((s: any) => ({
          ...s,
          studentDetails: studentDetailsMap[s.METADATA] || null,
        }));
      }

      res.status(200).send(guardianData);
    } catch (err) {
      console.error("getSpecificGuardian error:", err);
      if (HttpError.isHttpError(err)) {
        res.status(err.status).send({ message: err.message });
      } else {
        res.status(500).send({ message: "Unknown error" });
      }
    }
  };

  //  Update guardian details 
  updateGuardian = async (req: express.Request, res: express.Response) => {
    try {
      const guardianId = req.params.guardianId;
      const { firstName, lastName, phoneNumber, email } = req.body;

      const fullGuardianId = guardianId.startsWith("Guardian::")
        ? guardianId
        : `Guardian::${guardianId}`;

      const command = new UpdateCommand({
        TableName: "Users",
        Key: { ID: fullGuardianId, METADATA: "Details" },
        UpdateExpression:
          "SET firstName = :fn, lastName = :ln, phoneNumber = :pn, email = :em",
        ExpressionAttributeValues: {
          ":fn": firstName ?? null,
          ":ln": lastName ?? null,
          ":pn": phoneNumber ?? null,
          ":em": email ?? null,
        },
        ReturnValues: "ALL_NEW",
      });

      const result = await ddbDocClient.send(command);
      res.status(200).send(result.Attributes);
    } catch (err) {
      if (HttpError.isHttpError(err)) {
        res.status(err.status).send({ message: err.message });
      } else {
        res.status(500).send({ message: "Unknown error" });
      }
    }
  };

  //  Add a student link (ID=Guardian::X, METADATA=Student::Y) 
  addStudentToGuardian = async (req: express.Request, res: express.Response) => {
    try {
      const guardianId = req.params.guardianId;
      let { studentId } = req.body as { studentId: string };

      const fullGuardianId = guardianId.startsWith("Guardian::")
        ? guardianId
        : `Guardian::${guardianId}`;

      if (!studentId.startsWith("Student::")) {
        studentId = `Student::${studentId}`;
      }

      const command = new PutCommand({
        TableName: "Users",
        Item: {
          ID: fullGuardianId,
          METADATA: studentId,
          linkedAt: new Date().toISOString(),
        },
      });

      await ddbDocClient.send(command);
      res.status(201).send({ message: "Student linked successfully" });
    } catch (err) {
      console.error("addStudentToGuardian error:", err);
      res.status(500).send({ message: "Unknown error" });
    }
  };

  //  Remove a student link 
  removeStudentFromGuardian = async (req: express.Request, res: express.Response) => {
    try {
      const guardianId = req.params.guardianId;
      let { studentId } = req.params;

      const fullGuardianId = guardianId.startsWith("Guardian::")
        ? guardianId
        : `Guardian::${guardianId}`;

      if (!studentId.startsWith("Student::")) {
        studentId = `Student::${studentId}`;
      }

      const command = new DeleteCommand({
        TableName: "Users",
        Key: { ID: fullGuardianId, METADATA: studentId },
      });

      await ddbDocClient.send(command);
      res.status(200).send({ message: "Student unlinked successfully" });
    } catch (err) {
      console.error("removeStudentFromGuardian error:", err);
      res.status(500).send({ message: "Unknown error" });
    }
  };

  //  Students dropdown: return only students NOT yet linked to the guardian 
  getAllStudents = async (req: express.Request, res: express.Response) => {
    try {
      const guardianIdParam = req.query.guardianId as string | undefined;
      if (!guardianIdParam) {
        return res.status(400).send({ message: "guardianId is required" });
      }

      const fullGuardianId = guardianIdParam.startsWith("Guardian::")
        ? guardianIdParam
        : `Guardian::${guardianIdParam}`;

      console.log(` Fetching students for guardian: ${fullGuardianId}`);

      //  Fetch all students with METADATA=Details
      const studentScan = new ScanCommand({
        TableName: "Users",
        FilterExpression: "begins_with(ID, :prefix) AND METADATA = :details",
        ExpressionAttributeValues: {
          ":prefix": "Student::",
          ":details": "Details",
        },
      });

      const studentResult = await ddbDocClient.send(studentScan);
      const allStudents = studentResult.Items || [];
      console.log(` Total students in DB: ${allStudents.length}`);

      //  Fetch linked students for this guardian
      const linkScan = new ScanCommand({
        TableName: "Users",
        FilterExpression: "ID = :gid AND begins_with(METADATA, :sPrefix)",
        ExpressionAttributeValues: {
          ":gid": fullGuardianId,
          ":sPrefix": "Student::",
        },
      });

      const linkResult = await ddbDocClient.send(linkScan);
      const linkedStudentIds = (linkResult.Items || []).map((i) => i.METADATA);
      console.log(` Already linked: ${linkedStudentIds.length}`, linkedStudentIds);

      // Filter out already-linked students
      const unlinked = allStudents.filter((s) => !linkedStudentIds.includes(s.ID));
      console.log(` Unlinked students: ${unlinked.length}`);

      //  Format for dropdown
      const formatted = unlinked.map((s: any) => ({
        id: s.ID,
        name: `${s.firstName ?? ""} ${s.lastName ?? ""}`.trim() || s.ID,
      }));

      console.log(` Returning ${formatted.length} students for dropdown`);

      res.status(200).send(formatted);
    } catch (err) {
      console.error(" getAllStudents error:", err);
      res.status(500).send({ message: "Failed to fetch students" });
    }
  };

  //  Helper: Batch get student detail items (Student::X, METADATA=Details) 
  private fetchStudentDetails = async (
    studentIds: string[]
  ): Promise<Record<string, any>> => {
    const studentDetails: Record<string, any> = {};
    const batchSize = 100;

    for (let i = 0; i < studentIds.length; i += batchSize) {
      const batch = studentIds.slice(i, i + batchSize);
      const keys = batch.map((id) => ({
        ID: id,
        METADATA: "Details",
      }));

      const command = new BatchGetCommand({
        RequestItems: {
          Users: { Keys: keys },
        },
      });

      const result = await ddbDocClient.send(command);
      if (result.Responses?.Users) {
        for (const item of result.Responses.Users) {
          studentDetails[item.ID] = item;
        }
      }
    }

    return studentDetails;
  };
}