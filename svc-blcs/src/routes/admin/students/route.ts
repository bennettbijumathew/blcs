import HttpError from "http-errors";
import express from "express";
import { ddbDocClient } from "../../../utils/dynamoClient.ts";
import { ScanCommand, QueryCommand } from "@aws-sdk/lib-dynamodb";

const { Router } = express;

export default class AdminStudentsRouter {
	readonly routes: express.Router;

	constructor() {
		this.routes = Router();
		
		// Get all students for admin view
		this.routes.get("/students", this.getAllStudents);
		
		// Get specific student by ID (singular route)
		this.routes.get("/student/:studentId", this.getSpecificStudent);
	}

	// Get all students
	getAllStudents = async (req: express.Request, res: express.Response) => {
		try {
			const command = new ScanCommand({
				TableName: "Users", 
				FilterExpression: "begins_with(ID, :prefix)",
				ExpressionAttributeValues: {
					":prefix": "Student::"
				}
			});

			const result = await ddbDocClient.send(command);
			
			if (!result.Items || result.Items.length === 0) {
				return res.status(200).send([]);
			}

			res.status(200).send(result.Items);
		} 
		catch (err) {
			HttpError.isHttpError(err)
				? res.status(err.status).send({ message: err.message })
				: res.status(500).send({ message: "Unknown error" });
		}
	};

	// Get a specific student entry with all related data
	getSpecificStudent = async (req: express.Request, res: express.Response) => {
		try {
			const studentId = req.params.studentId;
			
			// Add "Student::" prefix if not provided
			const fullStudentId = studentId.startsWith("Student::") 
				? studentId 
				: `Student::${studentId}`;

			// Get all items for this student (all METADATA entries)
			const command = new ScanCommand({
				TableName: "Users", 
				FilterExpression: "ID = :id",
				ExpressionAttributeValues: {
					":id": fullStudentId,
				}
			});

			const result = await ddbDocClient.send(command);
			
			if (!result.Items || result.Items.length === 0) {
				return res.status(404).send({ message: "Student not found" });
			}

			// Organize data by METADATA type
			const studentData: any = {
				id: fullStudentId,
				details: null,
				conditions: [],
				incidents: [],
				guardians: [],
				other: []
			};

			result.Items.forEach(item => {
				const metadata = item.METADATA || "";
				
				if (metadata === "Details") {
					studentData.details = item;
				} else if (metadata.startsWith("Condition::")) {
					studentData.conditions.push(item);
				} else if (metadata.startsWith("Incident::")) {
					studentData.incidents.push(item);
				} else if (metadata.startsWith("Guardian::")) {
					studentData.guardians.push(item);
				} else {
					studentData.other.push(item);
				}
			});

			res.status(200).send(studentData);
		} 
		catch (err) {
			HttpError.isHttpError(err)
				? res.status(err.status).send({ message: err.message })
				: res.status(500).send({ message: "Unknown error" });
		}
	};
}