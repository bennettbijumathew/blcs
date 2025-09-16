 
 
// src/utils/dynamoClient.ts
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient } from "@aws-sdk/lib-dynamodb";

const client = new DynamoDBClient({
	region: process.env.AWS_REGION ?? "ap-southeast-2",
});

// // For running the local version of DynamoDB from NoSQL Workbench, uncomment this and comment the other client variable. 
// // After that, you should find the access and secret key from the workbench. 
// // Once you have found those details, enter those keys into the equivlent variable and start the server. 
// const client = new DynamoDBClient({ 
// 	region: 'localhost', 
// 	endpoint: 'http://localhost:8000', 
// 	credentials: { 
// 		accessKeyId: '', 
// 		secretAccessKey: '' 
// 	} 
// });

export const ddbDocClient = DynamoDBDocumentClient.from(client);


