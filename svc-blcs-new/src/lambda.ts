/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/require-await */
/* eslint-disable @typescript-eslint/no-unsafe-call */

import { configure } from "@codegenie/serverless-express";
import { APIGatewayProxyEvent, Context } from "aws-lambda";
import app from "./app.ts";

const handler = async (event: APIGatewayProxyEvent, ctx: Context) => {
    const app_handler = configure({ app });
    console.log("AppHandler::Event: ", event);
    console.log("AppHandler::Context: ", ctx);
    const response = await app_handler(event, ctx, async (err, res) => {
		console.log("AppHandler::Error: ", err?.toString());
		console.log("AppHandler::Result: ", res);
	});

	// eslint-disable-next-line @typescript-eslint/no-unsafe-return
	return response;
};

export { handler };
