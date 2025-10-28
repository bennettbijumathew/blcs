import express from "express";
import { ddbDocClient } from "../../../utils/dynamoClient.ts";
import { ScanCommand, PutCommand, QueryCommand } from "@aws-sdk/lib-dynamodb";
import HttpError from "http-errors";

const { Router } = express;

export default class TeacherAttendanceRouter {
  readonly routes: express.Router;

  constructor() {
    this.routes = Router();
    this.routes.get("/attendance", this.getAttendance);
    this.routes.post("/attendance", this.createAttendance);
    this.routes.get("/attendance/students", this.getStudents);
  }

  // Get attendance records
  getAttendance = async (req: express.Request, res: express.Response) => {
    try {
      const command = new ScanCommand({
        TableName: "Attendance",
        FilterExpression: "begins_with(ID, :prefix)",
        ExpressionAttributeValues: {
          ":prefix": "Session::"
        }
      });

      const result = await ddbDocClient.send(command);
      res.status(200).json(result.Items || []);
    } catch (err) {
      HttpError.isHttpError(err)
        ? res.status(err.status).send({ message: err.message })
        : res.status(500).send({ message: "Unknown error" });
    }
  };

  // Create attendance session
  createAttendance = async (req: express.Request, res: express.Response) => {
    try {
      const { date, time, lessonType, roomNumber, students } = req.body;
      
      const sessionId = `Session::${Date.now()}`;
      
      // Create session record
      const sessionCommand = new PutCommand({
        TableName: "Attendance",
        Item: {
          ID: sessionId,
          METADATA: "Details",
          date,
          time,
          lessonType,
          roomNumber,
          createdAt: new Date().toISOString(),
          teacherId: "Teacher::1" // Should come from auth
        }
      });

      await ddbDocClient.send(sessionCommand);

      // Create student attendance records
      for (let i = 0; i < students.length; i++) {
        const student = students[i];
        const attendanceCommand = new PutCommand({
          TableName: "Attendance",
          Item: {
            ID: sessionId,
            METADATA: `Student::${i + 1}`,
            studentId: student.studentId,
            studentName: student.studentName,
            status: student.status, // "present", "absent", "late"
            notes: student.notes || "",
            createdAt: new Date().toISOString()
          }
        });

        await ddbDocClient.send(attendanceCommand);
      }

      res.status(201).json({ success: true, sessionId });
    } catch (err) {
      HttpError.isHttpError(err)
        ? res.status(err.status).send({ message: err.message })
        : res.status(500).send({ message: "Unknown error" });
    }
  };

  // Get students for attendance
  getStudents = async (req: express.Request, res: express.Response) => {
    try {
      const command = new ScanCommand({
        TableName: "Users",
        FilterExpression: "begins_with(ID, :prefix) AND #metadata = :metadata",
        ExpressionAttributeNames: {
          "#metadata": "METADATA"
        },
        ExpressionAttributeValues: {
          ":prefix": "Student::",
          ":metadata": "Details"
        }
      });

      const result = await ddbDocClient.send(command);
      res.status(200).json(result.Items || []);
    } catch (err) {
      HttpError.isHttpError(err)
        ? res.status(err.status).send({ message: err.message })
        : res.status(500).send({ message: "Unknown error" });
    }
  };
}