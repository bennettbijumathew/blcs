// src/guardian/feedback/service.ts
import { v4 as uuidv4 } from "uuid";
import { ddbDocClient } from "../../../utils/dynamoClient.ts";
import { PutCommand, ScanCommand } from "@aws-sdk/lib-dynamodb";
import type { Feedback } from "../../../models/guardian/feedback/model.ts";

const TABLE_NAME = "Feedback";

export async function saveFeedback(feedback: Feedback) {
	const item = {
		id: Date.now().toString(),
		createdAt: new Date().toISOString(),
		status: "New",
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

	return result.Items ?? [];
}
