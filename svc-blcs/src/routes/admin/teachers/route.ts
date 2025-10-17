import HttpError from "http-errors";
import express from "express";
import { ddbDocClient } from "../../../utils/dynamoClient.ts";
import { ScanCommand } from "@aws-sdk/lib-dynamodb";

const { Router } = express;

export default class AdminTeachersRouter {
	readonly routes: express.Router;

	constructor() {
		this.routes = Router();
		
		// Get all teachers for admin view
		this.routes.get("/teachers", this.getAllTeachers);
		
		// Get specific teacher by ID (singular route)
		this.routes.get("/teacher/:teacherId", this.getSpecificTeacher);
	}

	// Get all teachers
	getAllTeachers = async (req: express.Request, res: express.Response) => {
		try {
			const command = new ScanCommand({
				TableName: "Users", 
				FilterExpression: "begins_with(ID, :prefix)",
				ExpressionAttributeValues: {
					":prefix": "Teacher::"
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

	// Get a specific teacher entry with all related data
	getSpecificTeacher = async (req: express.Request, res: express.Response) => {
		try {
			const teacherId = req.params.teacherId;
			
			// Add "Teacher::" prefix if not provided
			const fullTeacherId = teacherId.startsWith("Teacher::") 
				? teacherId 
				: `Teacher::${teacherId}`;

			// Get all items for this teacher (all METADATA entries)
			const command = new ScanCommand({
				TableName: "Users", 
				FilterExpression: "ID = :id",
				ExpressionAttributeValues: {
					":id": fullTeacherId,
				}
			});

			const result = await ddbDocClient.send(command);
			
			if (!result.Items || result.Items.length === 0) {
				return res.status(404).send({ message: "Teacher not found" });
			}

			// Organize data by METADATA type
			const teacherData: any = {
				id: fullTeacherId,
				details: null,
				classes: [],
				other: []
			};

			result.Items.forEach(item => {
				const metadata = item.METADATA || "";
				
				if (metadata === "Details") {
					teacherData.details = item;
				} else if (metadata.startsWith("Class::")) {
					teacherData.classes.push(item);
				} else {
					teacherData.other.push(item);
				}
			});

			res.status(200).send(teacherData);
		} 
		catch (err) {
			HttpError.isHttpError(err)
				? res.status(err.status).send({ message: err.message })
				: res.status(500).send({ message: "Unknown error" });
		}
	};
}