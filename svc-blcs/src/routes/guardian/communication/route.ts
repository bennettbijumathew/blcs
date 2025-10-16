import HttpError from "http-errors"
import express from "express"
import { ddbDocClient } from "../../../utils/dynamoClient.ts"
import { ScanCommand } from "@aws-sdk/lib-dynamodb"

const { Router } = express

export default class GuardianCommunicationRouter {
  readonly routes: express.Router

  constructor() {
    this.routes = Router()
    this.routes.get("/communication/:studentId", this.getTeachers) // HEAD version
    this.routes.get("/communication", this.getTeachers) // announcements-backend version
  }

  getTeachers = async (req: express.Request, res: express.Response) => {
    try {
      console.log("Communication route accessed")

      const params = {
        TableName: "Users",
        FilterExpression: "#data = :detailsValue AND begins_with(ID, :teacherPrefix)", // Using HEAD version
        ExpressionAttributeNames: {
          "#data": "METADATA"
        },
        ExpressionAttributeValues: {
          ":detailsValue": "Details",
          ":teacherPrefix": "Teacher::",
        },
        // Alternative: FilterExpression: "#data = :detailsValue AND begins_with(userId, :teacherPrefix)"
        // Alternative: "#data": "metadata", ":teacherPrefix": "Teacher#"
      }

      console.log("Scanning Users table with params:", params)
      const result = await ddbDocClient.send(new ScanCommand(params))
      console.log("Teachers found:", result.Items?.length)

      res.status(200).send(result.Items || [])
    } catch (err) {
      console.log("Error in communication route:", err)
      HttpError.isHttpError(err)
        ? res.status(err.status).send({ message: err.message })
        : res.status(500).send({ message: "Unknown error" })
    }
  }
}
