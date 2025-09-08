/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/prefer-nullish-coalescing */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-call */
// src/guardian/feedback/feedbackService.ts
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import {
	DynamoDBDocumentClient,
	PutCommand,
	ScanCommand,
} from "@aws-sdk/lib-dynamodb";

// DynamoDB client
const client = new DynamoDBClient({ region: process.env.AWS_REGION });
const ddbDocClient = DynamoDBDocumentClient.from(client);

const TABLE_NAME = process.env.FEEDBACK_TABLE || "guardian-feedback";

export interface Feedback {
	id: string;
	satisfaction: string;
	progress: string;
	rating: number;
	[key: string]: any; // for dynamic q0-q8 and textarea fields
}

// Save feedback
export async function saveFeedback(feedback: Feedback) {
	const params = {
		TableName: TABLE_NAME,
		Item: { ...feedback },
	};
	await ddbDocClient.send(new PutCommand(params));
	return feedback;
}

// Get all feedback
export async function getAllFeedback() {
	const params = {
		TableName: TABLE_NAME,
	};
	const result = await ddbDocClient.send(new ScanCommand(params));
	return result.Items ?? [];
}
