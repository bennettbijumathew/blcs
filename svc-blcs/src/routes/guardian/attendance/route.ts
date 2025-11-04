import HttpError from "http-errors";
import express from "express";
import { ddbDocClient } from "../../../utils/dynamoClient.ts";
import { ScanCommand } from "@aws-sdk/lib-dynamodb";

const { Router } = express;

export default class GuardianAttendanceRouter {
	readonly routes: express.Router;

	constructor() {
		this.routes = Router();
		
		// Get all attendance records for a specific student
		this.routes.get("/attendance/:studentId", this.getStudentAttendance);
	}

	// Get all attendance records for a specific student (e.g., /guardian/attendance/1)
	getStudentAttendance = async (req: express.Request, res: express.Response) => {
		try {
			const studentId = req.params.studentId;

			// Scan the Attendance table for records with matching studentId
			const params = {
				TableName: "Attendance",
				FilterExpression: "METADATA = :studentMetadata OR METADATA = :detailsMetadata",
				ExpressionAttributeValues: {
					":studentMetadata": studentId,
					":detailsMetadata": "Details",
				}
			};

			const command = new ScanCommand(params);
			const result = await ddbDocClient.send(command);
			
			// If no attendance records found, return empty array
			if (!result.Items || result.Items.length === 0) {
				return res.status(200).send([]);
			}
			
			let details = []
			let records = []

			for (const item of result.Items ?? []) {
				if (item.METADATA.includes("Student::")) {
					records.push({
						sessionId: item.ID,
						classId: item.META,
						studentId: item.studentId,
						studentName: item.studentName,
						notes: item.notes,
						status: item.status
					})
				}

				else if (item.METADATA == "Details") {
					console.log(item)
					details.push({
						sessionId: item.ID,
						classId: item.classId,
						createdAt: item.createdAt,
						date: item.date,
						lessonType: item.lessonType,
						roomNumber: item.roomNumber,
						teacherId: item.teacherId,
						time: item.time
					})
				}
			}
			
			const combined = records.map((record) => {
				let matchingObj2 = details.find(obj2 => obj2.sessionId === record.sessionId);
				return { ...record, ...matchingObj2 };
			})

			res.status(200).send(combined);
		} 
		catch (err) {
			console.error("Error fetching attendance:", err);
			if (HttpError.isHttpError(err)) {
				return res.status(err.status).send({ message: err.message });
			} else {
				return res.status(500).send({ message: "Unknown error" });
			}
		}
	};
}
