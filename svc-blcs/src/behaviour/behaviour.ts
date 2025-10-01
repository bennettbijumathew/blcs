// svc/src/behavior.ts
import {
	DynamoDBClient,
	GetItemCommand,
	QueryCommand,
} from "@aws-sdk/client-dynamodb";

const client = new DynamoDBClient({});

export async function getIncidents(studentId: string) {
	const result = await client.send(
		new QueryCommand({
			TableName: "StudentBehavior",
			KeyConditionExpression: "studentId = :id",
			ExpressionAttributeValues: {
				":id": { S: studentId },
			},
		}),
	);

	return result.Items?.map((item) => ({
		recordDate: item.recordDate?.S,
		type: item.type?.S,
		reason: item.reason?.S,
		reportedBy: item.reportedBy?.S,
		status: item.status?.S || "Resolved",
		resolution: item.resolution?.S,
	}));
}
