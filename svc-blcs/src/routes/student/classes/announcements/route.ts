import HttpError from "http-errors";
import express from "express";
import { ddbDocClient } from "../../../../utils/dynamoClient.ts";
import { QueryCommand } from "@aws-sdk/lib-dynamodb";

const { Router } = express;

export default class StudentClassAnnouncementRouter {
	readonly routes: express.Router;

	constructor() {
		this.routes = Router();
		
		// Get all announcements for a specific class
		this.routes.get("/classes/:classId/announcements", this.getClassAnnouncements);
		
		// Get all announcements from all classes
		this.routes.get("/classes/announcements", this.getAllAnnouncements);
		
		// Get a specific announcement from a specific class
		this.routes.get("/classes/:classId/announcements/:announcementId", this.getSpecificAnnouncement);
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

			res.status(200).send(result.Items);
		} 
		catch (err) {
			HttpError.isHttpError(err)
				? res.status(err.status).send({ message: err.message })
				: res.status(500).send({ message: "Unknown error" });
		}
	};

	// Get all announcements from all classes
	getAllAnnouncements = async (req: express.Request, res: express.Response) => {
		try {
			// Scan for all announcements across all classes
			const { ScanCommand } = await import("@aws-sdk/lib-dynamodb");
			const command = new ScanCommand({
				TableName: "Classes",
				FilterExpression: "begins_with(METADATA, :sortKey)",
				ExpressionAttributeValues: {
					":sortKey": "Announcement::",
				}
			});

			const result = await ddbDocClient.send(command);
			
			// If no announcements found, return empty array
			if (!result.Items || result.Items.length === 0) {
				return res.status(200).send([]);
			}

			// Sort by creation date (newest first)
			const sortedAnnouncements = result.Items.sort((a, b) => {
				const dateA = parseInt(a.creationDate || "0");
				const dateB = parseInt(b.creationDate || "0");
				return dateB - dateA;
			});

			res.status(200).send(sortedAnnouncements);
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
			res.status(200).send(result.Items[0]);
		} 
		catch (err) {
			HttpError.isHttpError(err)
				? res.status(err.status).send({ message: err.message })
				: res.status(500).send({ message: "Unknown error" });
		}
	};
}