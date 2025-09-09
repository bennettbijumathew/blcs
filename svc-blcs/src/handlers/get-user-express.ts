import { APIGatewayProxyEvent, APIGatewayProxyHandler } from "aws-lambda";
import { getUserById } from "../services/users.ts";

export const handler: APIGatewayProxyHandler = async (event: APIGatewayProxyEvent) => {
    console.log(event)
	const userId = event.pathParameters?.userId;
	if (!userId) {
		return {
			statusCode: 400,
			body: JSON.stringify({ message: "Missing userId" }),
		};
	}

	try {
		const user = await getUserById(userId);
		if (!user) {
			return {
				statusCode: 404,
				body: JSON.stringify({ message: "User not found" }),
			};
		}

		return {
			statusCode: 200,
			body: JSON.stringify(user),
		};
	} catch (err) {
		console.error("Error:", err);
		return {
			statusCode: 500,
			body: JSON.stringify({ message: "Internal server error" }),
		};
	}
};
