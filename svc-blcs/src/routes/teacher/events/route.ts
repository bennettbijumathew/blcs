import HttpError from "http-errors";
import express from "express";
import { ddbDocClient } from "../../../utils/dynamoClient.ts";
import { ScanCommand } from "@aws-sdk/lib-dynamodb";

const { Router } = express;

export default class TeacherEventRouter {
	readonly routes: express.Router;

	constructor() {
		this.routes = Router();
		this.routes.get("/events", this.getAllEvents);
	}

    // Get all of the events from the table
	getAllEvents = async (req: express.Request, res: express.Response) => {
		try {

			// This command gets all details of events that is created for teachers
			const command = new ScanCommand({
				TableName: "Events",
				FilterExpression: "contains(viewers, :viewerType)",
				ExpressionAttributeValues: {
					":viewerType": "Teacher"
				}
			})

            // The scan command is sent to the database client to return the result from DynamoDB
			const result = await ddbDocClient.send(command);
			
            // If the api call is successful, the api is able to send the result from the database client. 
			res.status(200).send(result.Items);
		} 
		
		catch (err) {
			HttpError.isHttpError(err)
				? res.status(err.status).send({ message: err.message })
				: res.status(500).send({ message: "Unknown error" });
		}
	};
}