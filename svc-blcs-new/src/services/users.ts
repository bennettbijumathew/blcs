import docClient from "./dynamodb.js";

const USERS_TABLE = process.env.USERS_TABLE as string;

export async function getUserById(userId: string) {
	const result = await docClient
		.get({
			TableName: USERS_TABLE,
			Key: { userId },
		})
		.promise();

	return result.Item;
}
