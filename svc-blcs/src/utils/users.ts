import { QueryCommand } from "@aws-sdk/lib-dynamodb";
import { ddbDocClient } from "./dynamoClient.ts";

const USERS_TABLE = process.env.USERS_TABLE ?? "";

export async function getUserById(userId: string) {
	const command = new QueryCommand({
		TableName: USERS_TABLE,
		KeyConditionExpression: "eventId = :pkValue",
		ExpressionAttributeValues: {
			":pkValue": `Student#${userId}`,
		}
	});

	const result = await ddbDocClient.send(command)

	return result.Items;
}