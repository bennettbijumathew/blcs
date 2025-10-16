import HttpError from "http-errors";
import express from "express";
import { ddbDocClient } from "../../../utils/dynamoClient.ts";
import { ScanCommand, ScanCommandInput } from "@aws-sdk/lib-dynamodb";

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

			// Scan the table and filter for attendance records with matching studentId
			const params: ScanCommandInput = {
				TableName: "Classes",
				FilterExpression: "contains(METADATA, :attendance) AND studentId = :studentId",
				ExpressionAttributeValues: {
					":attendance": "Attendance::",
					":studentId": `Student::${studentId}`, // announcements-backend format
					// Alternative format: ":studentId": studentId, // HEAD format
				}
			};

			const command = new ScanCommand(params);
			const result = await ddbDocClient.send(command);
			
			// If no attendance records found, return empty array
			if (!result.Items || result.Items.length === 0) {
				return res.status(200).send([]);
			}

			// Sort by creation date if available, otherwise by METADATA
			const sortedItems = result.Items.sort((a, b) => {
				if (a.creationDate && b.creationDate) {
					return new Date(b.creationDate).getTime() - new Date(a.creationDate).getTime();
				}
				// Fallback to sorting by METADATA
				return (b.METADATA ?? "").localeCompare(a.METADATA ?? "");
			});

			res.status(200).send(sortedItems);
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
