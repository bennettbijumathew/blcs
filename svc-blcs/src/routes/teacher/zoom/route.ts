import express from "express"
import { ddbDocClient } from "../../../utils/dynamoClient.ts"
import { ScanCommand, PutCommand, UpdateCommand, DeleteCommand, QueryCommand} from "@aws-sdk/lib-dynamodb"
import HttpError from "http-errors"
import { CognitoJwtVerifier } from "aws-jwt-verify"

const { Router } = express

export default class TeacherZoomRouter {
  readonly routes: express.Router

  constructor() {
    this.routes = Router();
    this.routes.get("/classes/:classId/zoom", this.getZoomData);
    this.routes.post("/classes/:classId/zoom/session", this.postZoomSession);
    this.routes.post("/classes/:classId/zoom/recording", this.postZoomRecording);
    this.routes.put("/classes/:classId/:zoomId", this.putZoomEntry);
    this.routes.delete("/classes/:classId/:zoomId", this.deleteZoomEntry);
  }

  // GET all zoom sessions and recordings for a class
  getZoomData = async (req: express.Request, res: express.Response) => {
    try {
      const classId = req.params.classId

      const params = {
        TableName: "Classes",
        FilterExpression: "ID = :classId AND begins_with(#metadata, :zoom)",
        ExpressionAttributeNames: {
          "#metadata": "METADATA",
        },
        ExpressionAttributeValues: {
          ":classId": `Class::${classId}`,
          ":zoom": "Zoom::",
        },
      }

      const result = await ddbDocClient.send(new ScanCommand(params))
      res.status(200).send(result.Items ?? [])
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

  // POST METHOD, create new zoom session for the class
  postZoomSession = async (req: express.Request, res: express.Response) => {
    try {
      const classId = req.params.classId
      const { title, startDate, endDate, zoomLink, description, recurring } = JSON.parse(req.body)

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

      const existingItems = await ddbDocClient.send(new QueryCommand(queryParams))
      const maxId =
        existingItems.Items?.reduce((max, item) => {
          const id = Number.parseInt((item.METADATA as string).split("::")[1])
          return id > max ? id : max
        }, 0) ?? 0

      const newZoomId = maxId + 1

      const putCommand = new PutCommand({
        TableName: "Classes",
        Item: {
          ID: `Class::${classId}`,
          METADATA: `Zoom::${newZoomId}`,
          title: title,
          startDate: startDate,
          endDate: endDate,
          description: description,
          recurring: recurring, 
          zoomLink: zoomLink
        },
      })

      await ddbDocClient.send(putCommand)

      return res.status(201).send({ success: true, zoomId: newZoomId })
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

  // POST METHOD, create new zoom recording for the class
  postZoomRecording = async (req: express.Request, res: express.Response) => {
    try {
      const classId = req.params.classId
      const { title, startDate, endDate, recordingLink, description, recurring } = JSON.parse(req.body)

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

      const existingItems = await ddbDocClient.send(new QueryCommand(queryParams))
      const maxId =
        existingItems.Items?.reduce((max, item) => {
          const id = Number.parseInt((item.METADATA as string).split("::")[1])
          return id > max ? id : max
        }, 0) ?? 0

      const newZoomId = maxId + 1

      const putCommand = new PutCommand({
        TableName: "Classes",
        Item: {
          ID: `Class::${classId}`,
          METADATA: `Zoom::${newZoomId}`,
          title: title,
          startDate: startDate,
          endDate: endDate,
          description: description,
          recurring: recurring, 
          recordingLink: recordingLink
        },
      })

      await ddbDocClient.send(putCommand)

      return res.status(201).send({ success: true, zoomId: newZoomId })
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

  // PUT update zoom session/recording for Class
  putZoomEntry = async (req: express.Request, res: express.Response) => {
    try {
      const { zoomId, classId } = req.params
      const {
        title,
        startDate,
        endDate,
        zoomLink,
        recordingLink,
        description,
        recurring,
      } = req.body as {
        title?: string
        startDate?: string
        endDate?: string
        zoomLink?: string
        recordingLink?: string
        description?: string
        recurring?: string
      }

      const updateExpression: string[] = []
      const expressionAttributeValues: Record<string, unknown> = {}
      const expressionAttributeNames: Record<string, string> = {}

      if (title) {
        updateExpression.push("#title = :title")
        expressionAttributeNames["#title"] = "title"
        expressionAttributeValues[":title"] = title
      }
      if (startDate) {
        updateExpression.push("startDate = :startDate")
        expressionAttributeValues[":startDate"] = startDate
      }
      if (endDate) {
        updateExpression.push("endDate = :endDate")
        expressionAttributeValues[":endDate"] = endDate
      }
      if (zoomLink !== undefined) {
        updateExpression.push("zoomLink = :zoomLink")
        expressionAttributeValues[":zoomLink"] = zoomLink
      }
      if (recordingLink !== undefined) {
        updateExpression.push("recordingLink = :recordingLink")
        expressionAttributeValues[":recordingLink"] = recordingLink
      }
      if (description !== undefined) {
        updateExpression.push("#description = :description")
        expressionAttributeNames["#description"] = "description"
        expressionAttributeValues[":description"] = description
      }
      if (recurring !== undefined) {
        updateExpression.push("recurring = :recurring")
        expressionAttributeValues[":recurring"] = recurring
      }

      const updateCommand = new UpdateCommand({
        TableName: "Classes",
        Key: {
          ID: `Class::${classId}`,
          METADATA: `Zoom::${zoomId}`,
        },
        UpdateExpression: `SET ${updateExpression.join(", ")}`,
        ExpressionAttributeValues: expressionAttributeValues,
        ...(Object.keys(expressionAttributeNames).length > 0 && {
          ExpressionAttributeNames: expressionAttributeNames,
        }),
      })

      await ddbDocClient.send(updateCommand)

      return res.status(200).send({ success: true })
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

  // DELETE zoom session/recording for Class
  deleteZoomEntry = async (req: express.Request, res: express.Response) => {
    try {
      const { zoomId, classId } = req.params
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

      // Exits the function if a the user deleting the entry is not a teacher
      if (payload["cognito:groups"]?.includes("teacher") == false) {
        return res.status(500).send({ message: "Not authorized to delete the zoom entry" })
      }

      const deleteCommand = new DeleteCommand({
        TableName: "Classes",
        Key: {
          ID: `Class::${classId}`,
          METADATA: `Zoom::${zoomId}`,
        },
      })

      await ddbDocClient.send(deleteCommand)

      return res.status(201).send({ message: "Announcement has been deleted" })
    } 
    catch (err: unknown) {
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