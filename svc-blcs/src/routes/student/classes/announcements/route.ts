import { QueryCommand } from "@aws-sdk/lib-dynamodb";
import HttpError from "http-errors";
import express from "express";
import { ddbDocClient } from "../../../../utils/dynamoClient.ts";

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

	getClassAnnouncements = async (req: express.Request, res: express.Response) => {
		try {
			const classId = req.params.classId;

			const command = new QueryCommand({
			TableName: "Classes",
			KeyConditionExpression: "ID = :pkValue AND begins_with(METADATA, :sortKey)",
			ExpressionAttributeValues: {
				":pkValue": `Class::${classId}`,
				":sortKey": "Announcement::",
			},
			});

			const result = await ddbDocClient.send(command);

			res.status(200).send(
			(result.Items || []).map(item => ({
				...item,
				authorName: item.authorName ?? "Unknown", // ✅ ensure it's always sent
			}))
			);
		} catch (err) {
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

	getSpecificAnnouncement = async (req: express.Request, res: express.Response) => {
		try {
			const classId = req.params.classId;
			const announcementId = req.params.announcementId;

			const command = new QueryCommand({
				TableName: "Classes",
				KeyConditionExpression: "ID = :pkValue AND METADATA = :sortKey",
				ExpressionAttributeValues: {
				":pkValue": `Class::${classId}`,
				":sortKey": `Announcement::${announcementId}`,
				},
			});

			const result = await ddbDocClient.send(command);

			if (!result.Items || result.Items.length === 0) {
				return res.status(404).send({ message: "Announcement not found" });
			}

			const item = result.Items[0];
			const authorName =
				item.authorName ||
				(item.authorId ? item.authorId.replace("Teacher::", "Teacher ") : "Unknown");

			res.status(200).send({
				...item,
				authorName, 
			});
		} catch (err) {
			HttpError.isHttpError(err)
				? res.status(err.status).send({ message: err.message })
				: res.status(500).send({ message: "Unknown error" });
		}
	};
}
