import { QueryCommand } from "@aws-sdk/lib-dynamodb";
import HttpError from "http-errors";
import express from "express";
import { ddbDocClient } from "../../../../utils/dynamoClient.ts";

export default class StudentClassAnnouncementRouter {
  readonly routes: express.Router;

  constructor() {
    this.routes = express.Router();

    // Get all announcements for a specific class
    this.routes.get("/classes/:classId/announcements", this.getClassAnnouncements);

    // Get a specific announcement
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


  // unchanged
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
