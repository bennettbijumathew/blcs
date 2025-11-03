import HttpError from "http-errors";
import express from "express";
import { ddbDocClient } from "../../../../utils/dynamoClient.ts";
import { DeleteCommand, UpdateCommand, PutCommand, QueryCommand } from "@aws-sdk/lib-dynamodb";
import { CognitoJwtVerifier } from "aws-jwt-verify";

const { Router } = express;

export default class TeacherClassAnnouncementRouter {
	readonly routes: express.Router;

	constructor() {
		this.routes = Router();
		
		// Get all announcements for a specific class
		this.routes.get("/classes/:classId/announcements", this.getClassAnnouncements);
		
		// Get a specific announcement from a specific class
		this.routes.get("/classes/:classId/announcements/:announcementId", this.getSpecificAnnouncement);

		// Adds a new announcement to the database
		this.routes.post("/classes/:classId/postAnnouncement", this.postAnnouncement);

		// Delete an announcement from the database
		this.routes.delete("/classes/:classId/deleteAnnouncement", this.deleteAnnouncement);

		// Updates an announcement to the database
		this.routes.put("/classes/:classId/updateAnnouncement", this.updateAnnouncement);
	}

	// Get all announcements for a specific class (e.g., /classes/1/announcements)
	getClassAnnouncements = async (req: express.Request, res: express.Response) => {
		try {
			const classId = req.params.classId;

			// Query for all announcements in the specified class
			// This uses the ID as partition key and filters for announcement metadata
			const command = new QueryCommand({
				TableName: "Classes",
				KeyConditionExpression: "ID = :pkValue AND begins_with(METADATA, :sortKey)",
				ExpressionAttributeValues: {
					":pkValue": `Class::${classId}`,
					":sortKey": "Announcement::",
				}
			});

			const result = await ddbDocClient.send(command);
			
			// If no announcements found, return empty array
			if (!result.Items || result.Items.length === 0) {
				return res.status(200).send([]);
			}

			return res.status(200).send(result.Items);
		} 
		catch (err) {
			HttpError.isHttpError(err)
				? res.status(err.status).send({ message: err.message })
				: res.status(500).send({ message: "Unknown error" });
		}
	};

	// Get a specific announcement from a specific class (e.g., /classes/1/announcements/1)
	getSpecificAnnouncement = async (req: express.Request, res: express.Response) => {
		try {
			const classId = req.params.classId;
			const announcementId = req.params.announcementId;

			// Query for the specific announcement using both partition key and sort key
			const command = new QueryCommand({
				TableName: "Classes",
				KeyConditionExpression: "ID = :pkValue AND METADATA = :sortKey",
				ExpressionAttributeValues: {
					":pkValue": `Class::${classId}`,
					":sortKey": `Announcement::${announcementId}`,
				}
			});

			const result = await ddbDocClient.send(command);
			
			// If no announcement found, return 404
			if (!result.Items || result.Items.length === 0) {
				return res.status(404).send({ message: "Announcement not found" });
			}

			// Return the single announcement (should only be one item)
			return res.status(200).send(result.Items[0]);
		} 
		catch (err) {
			HttpError.isHttpError(err)
				? res.status(err.status).send({ message: err.message })
				: res.status(500).send({ message: "Unknown error" });
		}
	};

	postAnnouncement = async (req: express.Request, res: express.Response) => {
		try {
			const classId = req.params.classId
			const announcementId = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15) + Date.now().toString(36)
			const { title, date, type, content, priority } = JSON.parse(req.body)
			const authHeader = req.headers.authorization;

			// Returns an error for empty title or contents in the request body
			if (title.trim() == "" || content.trim() == "") {
				return res.status(401).json({ message: "Content / Title is not provided" });
			}

			// Returns error message for when no token is provided
			if (!authHeader || !authHeader.startsWith("Bearer ")) {
				return res.status(401).json({ message: "No Bearer token provided" });
			}

			// Verifys the given token and is then used to fetch the current user's name and id.
			const token = authHeader.replace("Bearer ", "");

			const verifier = CognitoJwtVerifier.create({
				userPoolId: process.env.userPoolId ?? "",
				tokenUse: "id",
				clientId: process.env.userPoolClientId ?? "",
			});

			const payload = await verifier.verify(token);
			
			// Divides the content string into an array of strings, causing each line to be its own string.
			const formattedContent = content.split('\r\n').map((paragraph: string) => paragraph.trim())

			// Create a command to create new annonucement to the database with the acquired details
			const command = new PutCommand({
				TableName: "Classes",
				Item: {
					ID: `Class::${classId}`,
					METADATA: `Announcement::${announcementId}`,
					title: title,
					priority: priority,
					creationDate: date,
					type: type,
					content: formattedContent,
					authorId: `Teacher::${payload["cognito:username"]}`,
					authorName: `${payload["given_name"]} ${payload["family_name"]}`,
				}
			})

			// Sends the new command into the client so that the database can be updated
			await ddbDocClient.send(command)

			// Sends a sucessful status for the new announcement addition
			return res.status(201).send({ message: "Announcents created successfully" });
		}
		catch (err) {
			HttpError.isHttpError(err)
				? res.status(err.status).send({ message: err.message })
				: res.status(500).send({ message: "Unknown error" });
		}
	}

	deleteAnnouncement = async (req: express.Request, res: express.Response) => {
		try {
			const classId = req.params.classId
			const { announcementId } = JSON.parse(req.body)
			const authHeader = req.headers.authorization;
			
			// Returns an error message for when no token is provided
			if (!authHeader || !authHeader.startsWith("Bearer ")) {
				return res.status(401).json({ message: "No Bearer token provided" });
			}

			// Verifys the given token and is then used to fetch the current user's name and id.
			const token = authHeader.replace("Bearer ", "");

			const verifier = CognitoJwtVerifier.create({
				userPoolId: process.env.userPoolId ?? "",
				tokenUse: "id",
				clientId: process.env.userPoolClientId ?? "",
			});

			const payload = await verifier.verify(token);

			const command = new DeleteCommand({
				TableName: "Classes",
				Key: {
					ID: `Class::${classId}`,
					METADATA: `Announcement::${announcementId}`
				},
				ConditionExpression: 'authorId = :authorId AND authorName = :authorName', 
				ExpressionAttributeValues: {
					':authorId': `Teacher::${payload["cognito:username"]}`,
					':authorName': `${payload["given_name"]} ${payload["family_name"]}`,
				}
			})

			// Sends the new command into the client so that the database can be updated
			await ddbDocClient.send(command)

			// Sends a sucessful status for the deleted announcement
			return res.status(201).send({ message: "Announcement has been deleted" }); 
		}

		catch (err: any) {
			if (err?.name == "ConditionalCheckFailedException") {
				return res.status(403).send({ message: "Not authorized to delete this announcement" });
			}

			HttpError.isHttpError(err)
				? res.status(err.status).send({ message: err.message })
				: res.status(500).send({ message: "Unknown error" });
		}
	}

	updateAnnouncement = async (req: express.Request, res: express.Response) => {
		try {
			const classId = req.params.classId
			const { announcementId, title, date, content, priority } = JSON.parse(req.body)
			const authHeader = req.headers.authorization;

			// Returns an error for empty title or contents in the request body
			if (title.trim() == "" || content.trim() == "") {
				return res.status(401).json({ message: "Content / Title is not provided" });
			}

			// Returns error message for when no token is provided
			if (!authHeader || !authHeader.startsWith("Bearer ")) {
				return res.status(401).json({ message: "No Bearer token provided" });
			}
			
			// Divides the content string into an array of strings, causing each line to be its own string.
			const formattedContent = content.split('\r\n').map((paragraph: string) => paragraph.trim())

			const command = new UpdateCommand({
				TableName: "Classes",
				Key: {
					ID: `Class::${classId}`,
					METADATA: `Announcement::${announcementId}`,
				},
				UpdateExpression: "set title = :title, priority = :priority, creationDate = :creationDate, content = :content",
				ExpressionAttributeValues: {
					":title": title,
					":priority": priority,
					":creationDate": date,
					":content": formattedContent,
				}
			})

			// Sends the new command into the client so that the database can be updated
			await ddbDocClient.send(command)

			// Sends a sucessful status for the new announcement addition
			return res.status(201).send({ message: "Announcement updated successfully" });
		}
		catch (err) {
			HttpError.isHttpError(err)
				? res.status(err.status).send({ message: err.message })
				: res.status(500).send({ message: "Unknown error" });
		}
	}
}

