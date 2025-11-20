import express from "express";
import { ddbDocClient } from "../../../../utils/dynamoClient.ts";
import { cognitoClient } from "../../../../utils/cognitoClient.ts";
import { PutCommand } from "@aws-sdk/lib-dynamodb";
import {
	AdminCreateUserCommand,
	AdminAddUserToGroupCommand,
} from "@aws-sdk/client-cognito-identity-provider";
import dayjs from "dayjs";
import "dotenv/config";

const { Router } = express;

interface Student {
	username: string;
	email: string;
	firstName: string;
	lastName: string;
	tempPassword: string;
	dateOfBirth?: string;
	conditions?: Condition[];
}

interface Condition {
	name: string;
	plan: string;
}

interface FormBody extends Student {
	conditionName?: string | string[];
	conditionPlan?: string | string[];
}

export default class StudentCreateRouter {
	readonly routes: express.Router;

	constructor() {
		this.routes = Router();
		// JSON body parsing
		this.routes.post("/students/create", express.json(), this.postStudent);
	}

	postStudent = async (req: express.Request, res: express.Response) => {
		try {
			const rawBody = req.body as Record<string, unknown> & FormBody;
			const {
				username,
				email,
				firstName,
				lastName,
				tempPassword,
				dateOfBirth,
			} = rawBody;

			// Validate required fields
			if (!username || !email || !firstName || !lastName || !tempPassword) {
				return res.status(400).json({ message: "Missing required fields" });
			}

			// Handle conditions
			const conditionNames = Array.isArray(rawBody.conditionName)
				? rawBody.conditionName
				: rawBody.conditionName
					? [rawBody.conditionName]
					: [];
			const conditionPlans = Array.isArray(rawBody.conditionPlan)
				? rawBody.conditionPlan
				: rawBody.conditionPlan
					? [rawBody.conditionPlan]
					: [];

			const conditions: Condition[] = [];
			const count = Math.min(conditionNames.length, conditionPlans.length);
			for (let i = 0; i < count; i++) {
				const name = conditionNames[i]?.trim();
				const plan = conditionPlans[i]?.trim();
				if (name && plan) conditions.push({ name, plan });
			}

			// Handle guardians
			const guardians: string[] = [];
			for (const key in rawBody) {
				if (key.startsWith("guardianId_")) {
					const guardianId = rawBody[key];
					if (typeof guardianId === "string" && guardianId.trim().length > 0) {
						guardians.push(guardianId.trim());
					}
				}
			}

			// Create Cognito user
			await cognitoClient.send(
				new AdminCreateUserCommand({
					UserPoolId: process.env.userPoolId ?? "",
					Username: username,
					TemporaryPassword: tempPassword,
					MessageAction: "SUPPRESS",
					UserAttributes: [
						{ Name: "given_name", Value: firstName },
						{ Name: "family_name", Value: lastName },
						{ Name: "email", Value: email },
						{ Name: "email_verified", Value: "true" },
					],
				}),
			);

			// Add user to "student" group
			await cognitoClient.send(
				new AdminAddUserToGroupCommand({
					UserPoolId: process.env.userPoolId ?? "",
					Username: username,
					GroupName: "student",
				}),
			);

			// Save student details in DynamoDB
			await ddbDocClient.send(
				new PutCommand({
					TableName: "Users",
					Item: {
						ID: `Student::${username}`,
						METADATA: "Details",
						firstName,
						lastName,
						birthDate: dateOfBirth ? dayjs(dateOfBirth).unix() : null,
					},
				}),
			);

			// Save conditions
			for (let i = 0; i < conditions.length; i++) {
				const condition = conditions[i];
				await ddbDocClient.send(
					new PutCommand({
						TableName: "Users",
						Item: {
							ID: `Student::${username}`,
							METADATA: `Condition::${i + 1}`,
							conditions: condition.name,
							planOfAction: condition.plan,
						},
					}),
				);
			}

			// Save guardian links
			for (const guardianId of guardians) {
				if (!guardianId) continue;
				await ddbDocClient.send(
					new PutCommand({
						TableName: "Users",
						Item: {
							ID: `Guardian::${guardianId}`,
							METADATA: `Student::${username}`,
						},
					}),
				);
				await ddbDocClient.send(
					new PutCommand({
						TableName: "Users",
						Item: {
							ID: `Student::${username}`,
							METADATA: `Guardian::${guardianId}`,
						},
					}),
				);
			}

			res.status(201).json({ message: "Student created successfully" });
		} catch (err: unknown) {
			if (err instanceof Error)
				return res.status(500).json({ message: err.message });
			return res.status(500).json({ message: "Unknown error" });
		}
	};
}
