import express from "express";
import HttpError from "http-errors";
import { ddbDocClient } from "../../../utils/dynamoClient.ts";
import { QueryCommand } from "@aws-sdk/lib-dynamodb";

const { Router } = express;

export default class StudentBehaviorRouter {
  readonly routes: express.Router;

  constructor() {
    this.routes = Router();
    this.routes.get("/behaviour/:studentId", this.getBehaviorIncidents);
  }

  getBehaviorIncidents = async (req: express.Request, res: express.Response) => {
    try {
      const { studentId } = req.params;
      const decodedStudentId = decodeURIComponent(studentId);

      console.log("Fetching behavior incidents for:", decodedStudentId);

      const params = {
        TableName: "Users",
        KeyConditionExpression: "ID = :id AND begins_with(METADATA, :sortKey)",
        ExpressionAttributeValues: {
          ":id": decodedStudentId,
          ":sortKey": "Incident::"
        },
        ScanIndexForward: false,
      };

      const result = await ddbDocClient.send(new QueryCommand(params));

      console.log(result.Items)

      const incidents = result.Items?.map((item) => ({
        recordDate: item.incidentDate,
        type: item.incidentType,
        reason: item.incidentMessage,
        reportedBy: item.reporterName != null ? item.reporterName : item.reporter,
      }));

      res.status(200).send(incidents ?? []);
    } catch (err: unknown) {
      console.error("Error fetching behavior incidents:", err);

      if (HttpError.isHttpError(err)) {
        return res.status(err.status).send({ message: err.message });
      }
      if (err instanceof Error) {
        return res.status(500).send({ message: err.message });
      }
      return res.status(500).send({ message: "Unknown error" });
    }
  };
}
