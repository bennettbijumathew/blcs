import express from "express"
import { ddbDocClient } from "../../../utils/dynamoClient.ts";
import { QueryCommand, ScanCommand } from "@aws-sdk/lib-dynamodb"
import HttpError from "http-errors"

export default class StudentZoomRouter {
  readonly routes: express.Router

  constructor() {
    this.routes = express.Router();
    this.routes.get("/classes/:classId/zoom", this.getZoomSessions);
  }

  // GET all zoom sessions
  getZoomSessions = async (req: express.Request, res: express.Response) => {
    try {
      const classId = req.params.classId

      const queryParams = {
        TableName: "Classes",
        KeyConditionExpression: "ID = :classId AND begins_with(#metadata, :zoom)",
        ExpressionAttributeNames: {
          "#metadata": "METADATA",
        },
        ExpressionAttributeValues: {
          ":classId": `Class::${classId}`,
          ":zoom": "Zoom::",
        },
      }

      const result = await ddbDocClient.send(new QueryCommand(queryParams))
      return res.status(200).send(result.Items || [])
    } catch (err: unknown) {
      if (HttpError.isHttpError(err)) {
        return res.status(err.status).send({ message: err.message })
      }
      if (err instanceof Error) {
        return res.status(500).send({ message: err.message })
      }
      return res.status(500).send({ message: "Unknown Error" })
    }
  }
}
