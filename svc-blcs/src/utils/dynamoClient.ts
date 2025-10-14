 
 
// src/utils/dynamoClient.ts
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient } from "@aws-sdk/lib-dynamodb";
import 'dotenv/config'

const client = new DynamoDBClient({ 
	region: process.env.AWS_REGION, 
	endpoint: process.env.AWS_DYNAMODB_ENDPOINT ?? "", 
	credentials: { 
		accessKeyId: process.env.AWS_DYNAMODB_ACCESS_KEY ?? "", 
		secretAccessKey: process.env.AWS_DYNAMODB_SECRET_ACCESS_KEY ?? "" 
	} 
});

export const ddbDocClient = DynamoDBDocumentClient.from(client);
