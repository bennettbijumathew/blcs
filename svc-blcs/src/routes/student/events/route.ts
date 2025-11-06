import HttpError from "http-errors";
import express from "express";
import { ddbDocClient } from "../../../utils/dynamoClient.ts";
import { ScanCommand, QueryCommand } from "@aws-sdk/lib-dynamodb";
import { CognitoJwtVerifier } from "aws-jwt-verify";
import cookieParser from "cookie-parser";

const { Router } = express;

export default class StudentEventRouter {
	readonly routes: express.Router;

	constructor() {
		this.routes = Router();
		
		this.routes.use(cookieParser());

		this.routes.get("/events", this.getAllEvents);
		this.routes.get("/events/:eventId", this.getSingleEvent);
	}

	// Get all of the events from the table
	getAllEvents = async (req: express.Request, res: express.Response) => {
		try {
			let token = ""
	
			if (req.cookies.cognitoIdToken == undefined) {
				const authHeader = req.headers.authorization;
		
				// Returns error message for when no token is provided
				if (!authHeader || !authHeader.startsWith("Bearer ")) {
					return res.status(401).json({ message: "No Bearer token provided" });
				}
				
				// Verifys the given token and is then used to fetch the current user's name and id.
				token = authHeader.replace("Bearer ", "");
			}
			else {
				token = req.cookies.cognitoIdToken
			}
			
			// Using the token cookie from the website, the token is verified.
			const verifier = CognitoJwtVerifier.create({
				userPoolId: process.env.userPoolId ?? "",
				tokenUse: "id",
				clientId: process.env.userPoolClientId ?? "",
			});
	
			// Once the token is verified, it can be used to fetch details of the user 
			const payload = await verifier.verify(token);

			const userId = `Student::${payload["cognito:username"]}`

			// This command gets all details of events that is created for students and guardians
			const command = new ScanCommand({
				TableName: "Events",
				FilterExpression: "contains(viewers, :studentType) OR begins_with(userId, :userId)",
				ExpressionAttributeValues: {
					":studentType": "Student",
					":userId": userId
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
}
