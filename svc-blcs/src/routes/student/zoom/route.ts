import express from "express"
import { ddbDocClient } from "../../../utils/dynamoClient.ts";
import { ScanCommand } from "@aws-sdk/lib-dynamodb"
import HttpError from "http-errors"

export default class StudentZoomRouter {
  readonly routes: express.Router

  constructor() {
    this.routes = express.Router()
    this.routes.get("/zoom", this.getZoomSessions)
  }

  // GET all zoom sessions for Class::1 (read-only for students)
  getZoomSessions = async (req: express.Request, res: express.Response) => {
    try {
      const params = {
        TableName: "Classes",
        FilterExpression: "ID = :classId AND begins_with(#metadata, :zoom)",
        ExpressionAttributeNames: {
          "#metadata": "METADATA",
        },
        ExpressionAttributeValues: {
          ":classId": "Class::1",
          ":zoom": "Zoom::",
        },
      }

      const result = await ddbDocClient.send(new ScanCommand(params))
      res.json(result.Items || [])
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
