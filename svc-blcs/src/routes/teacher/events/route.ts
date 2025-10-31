import HttpError from "http-errors"
import express from "express"
import { ddbDocClient } from "../../../utils/dynamoClient.ts"
import { ScanCommand, QueryCommand } from "@aws-sdk/lib-dynamodb"

const { Router } = express

export default class TeacherEventRouter {
  readonly routes: express.Router

  constructor() {
    this.routes = Router()
    this.routes.get("/events", this.getAllEvents)
    this.routes.get("/events/:eventId", this.getSingleEvent)
    this.routes.get("/event/:id/attendees", this.getEventAttendeesList)
  }

  // Get all of the events from the table
  getAllEvents = async (req: express.Request, res: express.Response) => {
    try {
      // This command gets all details of events that is created for teachers
      const command = new ScanCommand({
        TableName: "Events",
        FilterExpression: "METADATA = :metadata",
        ExpressionAttributeValues: {
          ":metadata": "Details",
        },
      })

      const result = await ddbDocClient.send(command)

      // Filter events that have viewers array containing "Teacher"
      const teacherEvents = result.Items?.filter(item => {
        const viewers = item.viewers
        if (!viewers || !Array.isArray(viewers)) {
          return false
        }
        
        // Handle both DynamoDB format [{"S": "Teacher"}] and simple format ["Teacher"]
        return viewers.some(viewer => {
          if (typeof viewer === 'string') {
            return viewer === "Teacher"
          }
          if (viewer && typeof viewer === 'object' && viewer.S) {
            return viewer.S === "Teacher"
          }
          return false
        })
      }) || []

      res.status(200).send(teacherEvents)
    } catch (err) {
      console.error("Error in teacher getAllEvents:", err)
      HttpError.isHttpError(err)
        ? res.status(err.status).send({ message: err.message })
        : res.status(500).send({ message: "Unknown error" })
    }
  }

  // Get a single event by ID
  getSingleEvent = async (req: express.Request, res: express.Response) => {
    try {
      const { eventId } = req.params

      const command = new QueryCommand({
        TableName: "Events",
        KeyConditionExpression: "ID = :eventId AND METADATA = :metadata",
        ExpressionAttributeValues: {
          ":eventId": eventId,
          ":metadata": "Details",
        },
      })

      const result = await ddbDocClient.send(command)

      if (!result.Items || result.Items.length === 0) {
        return res.status(404).send({ message: "Event not found" })
      }

      res.status(200).send(result.Items[0])
    } catch (err) {
      HttpError.isHttpError(err)
        ? res.status(err.status).send({ message: err.message })
        : res.status(500).send({ message: "Unknown error" })
    }
  }

  // Get the attendees that are involved with the event
  getEventAttendeesList = async (req: express.Request, res: express.Response) => {
    try {
      const eventNumber = Number.parseInt(req.params.id)

      const command = new QueryCommand({
        TableName: "Events",
        KeyConditionExpression: "eventId = :pkValue AND begins_with(metadata, :sortKey)",
        ExpressionAttributeValues: {
          ":pkValue": `Event#${eventNumber}`,
          ":sortKey": "Attendees#",
        },
      })

      const result = await ddbDocClient.send(command)

      res.status(200).send(result.Items)
    } catch (err) {
      HttpError.isHttpError(err)
        ? res.status(err.status).send({ message: err.message })
        : res.status(500).send({ message: "Unknown error" })
    }
  }
}