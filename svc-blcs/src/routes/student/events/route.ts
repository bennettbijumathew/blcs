import HttpError from "http-errors";
import express from "express";
import { ddbDocClient } from "../../../utils/dynamoClient.ts";
import { ScanCommand, QueryCommand } from "@aws-sdk/lib-dynamodb";

const { Router } = express;

export default class StudentEventRouter {
	readonly routes: express.Router;

	constructor() {
		this.routes = Router();
		this.routes.get("/events", this.getAllEvents);

        // With the :id, it takes a parameter such as the string 's4'
		this.routes.get("/event/:id/attendees", this.getEventAttendeesList);
	}

    // Get all of the events from the table
	getAllEvents = async (req: express.Request, res: express.Response) => {
		try {
			const params = {
				TableName: "Events",
			};

            // Once you pass the table, the scan command returns all of the items in the events table.
			const result = await ddbDocClient.send(new ScanCommand(params));
			
            // If the api call is successful, the api is able to send the result from the database client. 
			res.status(200).send(result.Items);
		} 
		
		catch (err) {
			HttpError.isHttpError(err)
				? res.status(err.status).send({ message: err.message })
				: res.status(500).send({ message: "Unknown error" });
		}
	};

	// Get the attendees that are involved with the event
	getEventAttendeesList = async (req: express.Request, res: express.Response) => {
		try {
            // To access the parameter in the url, the request parameters are accessed.
			const eventNumber = parseInt(req.params.id);

			// In the table, userID is the partition key, while the metadata is the sort key.
			// For this query command, the event id is referenced, and shows sort keys that start with "Attendees#"
			const command = new QueryCommand({
				TableName: "Events",
				KeyConditionExpression: "eventId = :pkValue AND begins_with(metadata, :sortKey)",
				ExpressionAttributeValues: {
					":pkValue": `Event#${eventNumber}`,
					":sortKey": "Attendees#",
				}
			});

			// Sends the query command to the database client. 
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