import HttpError from "http-errors";
import express from "express";
import { ddbDocClient } from "../../../../utils/dynamoClient.ts";
import { QueryCommand } from "@aws-sdk/lib-dynamodb";

const { Router } = express;

export default class StudentAnnouncementRouter {
  readonly routes: express.Router;

  constructor() {
    this.routes = Router();

    // Get all announcements for a given class
    this.routes.get("/:classId/announcements", this.getAllAnnouncements);

    // Get a specific announcement for a class
    this.routes.get("/:classId/announcement/:id", this.getAnnouncementById);
  }

  // Get all announcements for a given class
  getAllAnnouncements = async (req: express.Request, res: express.Response) => {
    try {
      const classId = req.params.classId; // e.g. "Class::1"

      const command = new QueryCommand({
        TableName: "Announcements",
        KeyConditionExpression: "ID = :classId AND begins_with(METADATA, :metaPrefix)",
        ExpressionAttributeValues: {
          ":classId": classId,
          ":metaPrefix": "Announcement::",
        },
      });

      const result = await ddbDocClient.send(command);
      res.status(200).send(result.Items);
    } catch (err) {
      HttpError.isHttpError(err)
        ? res.status(err.status).send({ message: err.message })
        : res.status(500).send({ message: "Unknown error" });
    }
  };

  // Get a specific announcement by ID for a class
  getAnnouncementById = async (req: express.Request, res: express.Response) => {
    try {
      const classId = req.params.classId;     // e.g. "Class::1"
      const announcementId = req.params.id;   // e.g. "3"

      const command = new QueryCommand({
        TableName: "Announcements",
        KeyConditionExpression: "ID = :classId AND METADATA = :metaValue",
        ExpressionAttributeValues: {
          ":classId": classId,
          ":metaValue": `Announcement::${announcementId}`,
        },
      });

      const result = await ddbDocClient.send(command);
      res.status(200).send(result.Items);
    } catch (err) {
      HttpError.isHttpError(err)
        ? res.status(err.status).send({ message: err.message })
        : res.status(500).send({ message: "Unknown error" });
    }
  };
}
