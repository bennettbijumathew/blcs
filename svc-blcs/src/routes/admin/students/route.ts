import HttpError from "http-errors";
import express from "express";
import { ddbDocClient } from "../../../utils/dynamoClient.ts";
import {
  ScanCommand,
  BatchGetCommand,
  UpdateCommand,
  DeleteCommand,
} from "@aws-sdk/lib-dynamodb";

const { Router } = express;

export default class AdminStudentsRouter {
  readonly routes: express.Router;

  constructor() {
    this.routes = Router();

    // Get all students
    this.routes.get("/students", this.getAllStudents);
    
    // Get specific student
    this.routes.get("/student/:studentId", this.getSpecificStudent);

    // Update student
    this.routes.put("/student/:studentId", this.updateStudent);
    
    // Remove guardian from student
    this.routes.delete(
      "/student/:studentId/guardian/:guardianId",
      this.removeGuardianFromStudent
    );
  }

  //Get all students
  getAllStudents = async (_req: express.Request, res: express.Response) => {
    try {
      const command = new ScanCommand({
        TableName: "Users",
        FilterExpression: "begins_with(ID, :prefix)",
        ExpressionAttributeValues: { ":prefix": "Student::" },
      });

      const result = await ddbDocClient.send(command);
      res.status(200).send(result.Items || []);
    } catch (err) {
      console.error("Error fetching students:", err);
      res.status(500).send({ message: "Unknown error" });
    }
  };

  //Get a specific student with details, conditions, incidents, guardians
  getSpecificStudent = async (req: express.Request, res: express.Response) => {
    try {
      const studentId = req.params.studentId.startsWith("Student::")
        ? req.params.studentId
        : `Student::${req.params.studentId}`;

      const scan = new ScanCommand({
        TableName: "Users",
        FilterExpression: "ID = :id",
        ExpressionAttributeValues: { ":id": studentId },
      });

      const result = await ddbDocClient.send(scan);
      if (!result.Items || result.Items.length === 0)
        return res.status(404).send({ message: "Student not found" });

      const studentData: any = {
        id: studentId,
        details: null,
        conditions: [],
        incidents: [],
        guardians: [],
        other: [],
      };

      const guardianIds: string[] = [];

      result.Items.forEach((item) => {
        const meta = item.METADATA || "";
        if (meta === "Details") studentData.details = item;
        else if (meta.startsWith("Condition::")) studentData.conditions.push(item);
        else if (meta.startsWith("Incident::")) studentData.incidents.push(item);
        else if (meta.startsWith("Guardian::")) {
          studentData.guardians.push(item);
          guardianIds.push(meta);
        } else studentData.other.push(item);
      });

      if (guardianIds.length > 0) {
        const guardianDetails = await this.fetchGuardianDetails(guardianIds);
        studentData.guardians = studentData.guardians.map((g: any) => ({
          ...g,
          guardianDetails: guardianDetails[g.METADATA] || null,
        }));
      }

      res.status(200).send(studentData);
    } catch (err) {
      console.error("Error fetching student:", err);
      res.status(500).send({ message: "Unknown error" });
    }
  };

  //Update student details
  updateStudent = async (req: express.Request, res: express.Response) => {
    try {
      const studentId = req.params.studentId.startsWith("Student::")
        ? req.params.studentId
        : `Student::${req.params.studentId}`;

      const { firstName, lastName, birthDate, gender } = req.body;

      const update = new UpdateCommand({
        TableName: "Users",
        Key: { ID: studentId, METADATA: "Details" },
        UpdateExpression:
          "SET firstName = :fn, lastName = :ln, birthDate = :bd, gender = :g",
        ExpressionAttributeValues: {
          ":fn": firstName ?? null,
          ":ln": lastName ?? null,
          ":bd": birthDate ?? null,
          ":g": gender ?? null,
        },
        ReturnValues: "ALL_NEW",
      });

      const result = await ddbDocClient.send(update);
      res.status(200).send(result.Attributes);
    } catch (err) {
      console.error("Error updating student:", err);
      res.status(500).send({ message: "Unknown error" });
    }
  };

  //Remove guardian link 
  removeGuardianFromStudent = async (req: express.Request, res: express.Response) => {
    try {
      const studentId = req.params.studentId.startsWith("Student::")
        ? req.params.studentId
        : `Student::${req.params.studentId}`;

      let { guardianId } = req.params;
      if (!guardianId.startsWith("Guardian::"))
        guardianId = `Guardian::${guardianId}`;

      const del = new DeleteCommand({
        TableName: "Users",
        Key: { ID: studentId, METADATA: guardianId },
      });

      await ddbDocClient.send(del);
      res.status(200).send({ message: "Guardian unlinked" });
    } catch (err) {
      console.error("Error removing guardian:", err);
      res.status(500).send({ message: "Unknown error" });
    }
  };

  // Helper fetch guardian details 
  private fetchGuardianDetails = async (
    guardianIds: string[]
  ): Promise<Record<string, any>> => {
    const details: Record<string, any> = {};
    const batchSize = 100;
    for (let i = 0; i < guardianIds.length; i += batchSize) {
      const keys = guardianIds.slice(i, i + batchSize).map((id) => ({
        ID: id,
        METADATA: "Details",
      }));
      const command = new BatchGetCommand({
        RequestItems: { Users: { Keys: keys } },
      });
      const res = await ddbDocClient.send(command);
      res.Responses?.Users?.forEach((item) => (details[item.ID] = item));
    }
    return details;
  };
}