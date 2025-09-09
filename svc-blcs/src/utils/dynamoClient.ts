 
 
/* eslint-disable @typescript-eslint/prefer-nullish-coalescing */
 
// src/utils/dynamoClient.ts
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient } from "@aws-sdk/lib-dynamodb";

const client = new DynamoDBClient({
	region: process.env.AWS_REGION || "ap-southeast-2",
});

export const ddbDocClient = DynamoDBDocumentClient.from(client);


