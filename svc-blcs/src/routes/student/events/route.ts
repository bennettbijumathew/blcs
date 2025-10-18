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
		this.routes.get("/events/:eventId", this.getSingleEvent);
		this.routes.get("/event/:id/attendees", this.getEventAttendeesList);
	}

	// Get all of the events from the table
	getAllEvents = async (req: express.Request, res: express.Response) => {
		try {
			// This command gets all details of events that is created for students
			const command = new ScanCommand({
				TableName: "Events",
				FilterExpression: "contains(viewers, :viewerType)",
				ExpressionAttributeValues: {
					":viewerType": "Student"
				}
			})
<<<<<<< HEAD
            // The scan command is sent to the database client to return the result from DynamoDB
=======

			// The scan command is sent to the database client to return the result from DynamoDB
>>>>>>> events-backend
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

	// Get a single event by ID
	getSingleEvent = async (req: express.Request, res: express.Response) => {
		try {
			// Expecting eventId as a string path param
			const { eventId } = req.params;

			const command = new QueryCommand({
				TableName: "Events",
				KeyConditionExpression: "ID = :eventId AND METADATA = :metadata",
				ExpressionAttributeValues: {
					":eventId": eventId,
					":metadata": "Details",
				},
			});

			const result = await ddbDocClient.send(command);

			// If nothing found, return 404
			if (!result.Items || result.Items.length === 0) {
				return res.status(404).send({ message: "Event not found" });
			}

			// Return the first (and presumably only) matching item
			res.status(200).send(result.Items[0]);
		} catch (err) {
			HttpError.isHttpError(err)
				? res.status(err.status).send({ message: err.message })
				: res.status(500).send({ message: "Unknown error" });
		}
	};

	// Get the attendees that are involved with the event
	getEventAttendeesList = async (req: express.Request, res: express.Response) => {
		try {
<<<<<<< HEAD
            // To access the parameter in the url, the request parameters are accessed.
			const eventId = req.params.id;
=======
			// To access the parameter in the url, the request parameters are accessed.
			const eventNumber = parseInt(req.params.id);
>>>>>>> events-backend

			// In the table, userID is the partition key, while the metadata is the sort key.
			// For this query command, the event id is referenced, and shows sort keys that start with "Attendees#"
			const command = new QueryCommand({
				TableName: "Events",
				KeyConditionExpression: "ID = :pkValue AND begins_with(METADATA, :sortKey)",
				ExpressionAttributeValues: {
					":pkValue": eventId,
					":sortKey": "Attendees::",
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
