import express from "express";
import { ddbDocClient } from "../../../utils/dynamoClient.ts";
import { ScanCommand, PutCommand, QueryCommand } from "@aws-sdk/lib-dynamodb";
import HttpError from "http-errors";
import { moodleAPILink } from "../../../utils/moodle.ts";
import cookieParser from "cookie-parser";
import { CognitoJwtVerifier } from "aws-jwt-verify";
import { cognitoClient } from "../../../utils/cognitoClient.ts";
import { ListUsersCommand } from "@aws-sdk/client-cognito-identity-provider";

const { Router } = express;

export default class TeacherAttendanceRouter {
  readonly routes: express.Router;

  constructor() {
    this.routes = Router();

    this.routes.use(cookieParser());
    
    this.routes.get("/attendance/:classId", this.getClassAttendanceDetails);
    this.routes.post("/attendance/:classId", this.createAttendance);
    this.routes.get("/attendance/:classId/students", this.getStudentsFromMoodle);
    this.routes.get("/attendance/:classId/:sessionId", this.getSesssionDetails);
  }

  // Get attendance records
  getClassAttendanceDetails = async (req: express.Request, res: express.Response) => {
    try {
      const classId = req.params.classId.toString();

      const command = new ScanCommand({
        TableName: "Attendance",
        FilterExpression: "classId = :id",
        ExpressionAttributeValues: {
          ":id": `Class::${classId}`,
        },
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
      const classId = req.params.classId.toString();
      const { date, time, lessonType, roomNumber, students } = req.body;
      const token = req.cookies.cognitoIdToken

      // Using the token cookie from the website, the token is verified.
      const verifier = CognitoJwtVerifier.create({
        userPoolId: process.env.userPoolId ?? "",
        tokenUse: "id",
        clientId: process.env.userPoolClientId ?? "",
      });

      // Once the token is verified, it can be used to fetch details of the user 
      const payload = await verifier.verify(token);
      const teacherId = `Teacher::${payload["cognito:username"]}`
      
      const sessionId = `Session::${Date.now()}`;
      
      // Create session record
      const sessionCommand = new PutCommand({
        TableName: "Attendance",
        Item: {
          ID: sessionId,
          METADATA: "Details",
          date: date,
          time: time,
          lessonType: lessonType,
          roomNumber: roomNumber,
          createdAt: new Date().toISOString(),
          teacherId: teacherId, // Should come from auth
          classId: `Class::${classId}`
        }
      });

      await ddbDocClient.send(sessionCommand);

      // Create student attendance records
      for (const student of students) {
        // Gets the username of the student from Cognito
        const command = new ListUsersCommand({
          UserPoolId: process.env.userPoolId,
          Filter: `sub = "${student.studentId}"`,
          Limit: 1,
        });

        const response = await cognitoClient.send(command);

        // Adds a new attendance record with the student's cognito username and other details
        if (response.Users && response.Users.length > 0) {
          const user = response.Users[0].Username;

          const attendanceCommand = new PutCommand({
            TableName: "Attendance",
            Item: {
              ID: sessionId,
              METADATA: `Student::${user}`,
              studentId: student.studentId,
              studentName: student.studentName,
              status: student.status,
              notes: student.notes || "",
              createdAt: new Date().toISOString()
            }
          })

          await ddbDocClient.send(attendanceCommand);
        }

      }

      res.status(201).json({ success: true, sessionId });
    } 
    catch (err) {
      HttpError.isHttpError(err)
        ? res.status(err.status).send({ message: err.message })
        : res.status(500).send({ message: "Unknown error" });
    }
  };

  getStudentsFromMoodle = async (req: express.Request, res: express.Response) => {
    try {
      const classId = req.params.classId.toString();

      // This parts calls the core_grades_get_enrolled_users_for_selector from the Moodle API, this gets a list of users in that course. 
      const moodleURL = `${moodleAPILink}&wsfunction=core_grades_get_enrolled_users_for_selector&courseid=${classId}`;
      const response = await fetch(moodleURL);
      
      const result = await response.json()
      
      if (result.message !== undefined) {
        return res.status(400).send({ error: "Couldn't find students in current class" });
      }

      if (result.length < 0) {
        return res.status(400).send({ error: "There is no students in the class" });
      }

      let filteredResults = []
      
      for (let i = 0; i < result.users.length; i++) {
        filteredResults.push({
          firstName: result.users[i].firstname,
          lastName: result.users[i].lastname,
          moodleId: result.users[i].id,
          userId: result.users[i].idnumber
        })
      }

      // On getting the result, the result is s ent as a sucessful response
      res.status(200).send(filteredResults);
    } 
    
    // This section runs where there is an issue with moodle, or a network issue
    catch (err) {
      HttpError.isHttpError(err)
        ? res.status(err.status).send({ message: err.message })
        : res.status(500).send({ message: "Unknown error" });
    }
  }

  getSesssionDetails = async (req: express.Request, res: express.Response) => {
    try {
      const classId = req.params.classId.toString();
      const sessionId = req.params.sessionId.toString();

      const command = new QueryCommand({
          TableName: "Attendance",
          KeyConditionExpression: "ID = :pkValue",
          ExpressionAttributeValues: {
            ":pkValue": `Session::${sessionId}`,
          }
      });

      const result = await ddbDocClient.send(command)

      let students = []
      let details = {}
      
      for (const item of result.Items ?? []) {
        if (item.METADATA.includes("Student::")) {
          students.push({
            studentId: item.studentId,
            studentName: item.studentName,
            notes: item.notes,
            status: item.status
          })
        }

        else if (item.METADATA == "Details") {
          details = {
            classId: item.classId,
            createdAt: item.createdAt,
            date: item.date,
            lessonType: item.lessonType,
            roomNumber: item.roomNumber,
            teacherId: item.teacherId,
            time: item.time
          }
        }
      }

      res.status(200).send({
        details: details,
        students: students
      })
    }
    catch (err) {
      HttpError.isHttpError(err)
        ? res.status(err.status).send({ message: err.message })
        : res.status(500).send({ message: "Unknown error" });
    }
  }
}