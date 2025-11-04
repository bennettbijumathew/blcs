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
			console.log(studentId)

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
			
			let details = {}
			let records = []

			for (const item of result.Items ?? []) {
				if (item.METADATA.includes("Student::")) {
					records.push({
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
			
			// Sort by creation date if available, otherwise by METADATA
			const sortedItems = result.Items.sort((a, b) => {
				if (a.creationDate && b.creationDate) {
					return new Date(b.creationDate).getTime() - new Date(a.creationDate).getTime();
				}
				// Fallback to sorting by METADATA
				return (b.METADATA ?? "").localeCompare(a.METADATA ?? "");
			});

			res.status(200).send({
				details, 
				records
			});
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
