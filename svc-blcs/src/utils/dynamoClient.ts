 // src/utils/dynamoClient.ts
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient } from "@aws-sdk/lib-dynamodb";
import 'dotenv/config'

// For running the local version of DynamoDB from NoSQL Workbench, uncomment this and comment the other client variable. 
// After that, you should find the access and secret key from the workbench. 
// Once you have found those details, enter those keys into the equivlent variable and start the server. 
const client = new DynamoDBClient({ 
	region: process.env.AWS_REGION, 
	endpoint: process.env.AWS_DYNAMODB_ENDPOINT ?? "", // HEAD version includes endpoint support
	credentials: { 
		accessKeyId: process.env.AWS_DYNAMODB_ACCESS_KEY ?? "", 
		secretAccessKey: process.env.AWS_DYNAMODB_SECRET_ACCESS_KEY ?? "" 
	} 
});

export const ddbDocClient = DynamoDBDocumentClient.from(client);
