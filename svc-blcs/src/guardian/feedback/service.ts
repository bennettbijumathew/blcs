/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/prefer-nullish-coalescing */
// src/guardian/feedback/service.ts
import { PutCommand, ScanCommand } from "@aws-sdk/lib-dynamodb";
import { ddbDocClient } from "../../utils/dynamoClient";
import { Feedback } from "./model";
import { v4 as uuidv4 } from "uuid";

const TABLE_NAME =
	process.env.FEEDBACK_TABLE_NAME || "dev-guardian-blcs-feedback";

export async function saveFeedback(feedback: Feedback) {
	const item = {
		id: uuidv4(),
		createdAt: new Date().toISOString(),
		...feedback,
	};

	await ddbDocClient.send(
		new PutCommand({
			TableName: TABLE_NAME,
			Item: item,
		}),
	);

	return item;
}

export async function getAllFeedback() {
	const result = await ddbDocClient.send(
		new ScanCommand({
			TableName: TABLE_NAME,
		}),
	);

	return result.Items || [];
}
