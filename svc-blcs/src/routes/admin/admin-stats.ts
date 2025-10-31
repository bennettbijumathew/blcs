import HttpError from "http-errors";
import express from "express";
import { ddbDocClient } from "../../utils/dynamoClient.ts";
import { ScanCommand } from "@aws-sdk/lib-dynamodb";

const { Router } = express;

export default class AdminStatsRouter {
	readonly routes: express.Router;

	constructor() {
		this.routes = Router();
		this.routes.get("/stats", this.getStats);
	}

	getStats = async (req: express.Request, res: express.Response) => {
		try {
			const command = new ScanCommand({
				TableName: "Users",
				FilterExpression: "METADATA = :details",
				ExpressionAttributeValues: {
					":details": "Details"
				}
			});

			const result = await ddbDocClient.send(command);
			const users = result.Items ?? [];

			let studentCount = 0;
			let teacherCount = 0;
			let guardianCount = 0;

			users.forEach(user => {
				const id = user.ID || "";
				if (id.startsWith("Student::")) {
					studentCount++;
				} else if (id.startsWith("Teacher::")) {
					teacherCount++;
				} else if (id.startsWith("Guardian::")) {
					guardianCount++;
				}
			});

			res.status(200).json({
				students: studentCount,
				teachers: teacherCount,
				guardians: guardianCount,
				total: studentCount + teacherCount + guardianCount
			});
		} catch (err) {
			console.error('DynamoDB error:', err);
			HttpError.isHttpError(err)
				? res.status(err.status).send({ message: err.message })
				: res.status(500).send({ message: "Unknown error" });
		}
	};
}