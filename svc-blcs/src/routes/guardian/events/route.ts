import HttpError from "http-errors"
import express from "express"
import { ddbDocClient } from "../../../utils/dynamoClient.ts"
import { ScanCommand, QueryCommand, UpdateCommand } from "@aws-sdk/lib-dynamodb"

const { Router } = express

export default class GuardianEventRouter {
  readonly routes: express.Router

  constructor() {
    this.routes = Router()
    this.routes.get("/events/child-specific/:childId", this.getAllEvents)
    this.routes.get("/events/:eventId", this.getSingleEvent)
    this.routes.put("/events/:eventId/consent", this.updateConsent)
    this.routes.put("/events/:eventId/reset", this.resetConsent)
    this.routes.get("/event/:id/attendees", this.getEventAttendeesList)
  }

  // Get all of the events from the table
  getAllEvents = async (req: express.Request, res: express.Response) => {
    try {
      const { childId } = req.params;

      const getChildEvents = new ScanCommand({
        TableName: "Events",
        FilterExpression: "begins_with(METADATA, :attendeesPrefix) AND userId = :studentKey",
        ExpressionAttributeValues: {
          ":attendeesPrefix": "Attendees::",
           ":studentKey": childId,
        },
        ProjectionExpression: "ID"
      });

      const childEventsResult = await ddbDocClient.send(getChildEvents);
      const childEventIds = (childEventsResult.Items ?? []).map(item => item.ID);

      if (childEventIds.length === 0) {
        return res.status(200).send([]);
      }

      const getGuardianViewableEvents = new ScanCommand({
        TableName: "Events",
        FilterExpression: "METADATA = :details AND contains(viewers, :viewerType)",
        ExpressionAttributeValues: {
          ":details": "Details",
          ":viewerType": "Guardian",
        },
      });

      const guardianEventsResult = await ddbDocClient.send(getGuardianViewableEvents);
      const guardianEvents = guardianEventsResult.Items ?? [];

      const filteredEvents = guardianEvents.filter(event => childEventIds.includes(event.ID));

      res.status(200).send(filteredEvents);
    } catch (err) {
      HttpError.isHttpError(err)
        ? res.status(err.status).send({ message: err.message })
        : res.status(500).send({ message: "Unknown error" })
    }
  }

  // Get a single event by ID
  getSingleEvent = async (req: express.Request, res: express.Response) => {
    try {
      // Expecting eventId as a string path param
      const { eventId } = req.params;

      const command = new QueryCommand({
        TableName: "Events",
        KeyConditionExpression: "ID = :eventId AND METADATA = :metadata",
        ExpressionAttributeValues: {
          ":eventId": eventId,
          ":metadata": "Details",
        },
      });

      const result = await ddbDocClient.send(command);

      // If nothing found, return 404
      if (!result.Items || result.Items.length === 0) {
        return res.status(404).send({ message: "Event not found" });
      }

      // Return the first (and presumably only) matching item
      res.status(200).send(result.Items[0]);
    } catch (err) {
      HttpError.isHttpError(err)
        ? res.status(err.status).send({ message: err.message })
        : res.status(500).send({ message: "Unknown error" });
    }
  };

  updateConsent = async (req: express.Request, res: express.Response) => {
    try {
      const { eventId } = req.params
      const { consent, guardianId } = req.body

      if (!consent || (consent !== "Yes" && consent !== "No")) {
        return res.status(400).send({ message: "Invalid consent value. Must be 'Yes' or 'No'" })
      }

      const command = new UpdateCommand({
        TableName: "Events",
        Key: {
          eventId: eventId,
          metadata: `Guardian#${guardianId}#Consent`,
        },
        UpdateExpression: "SET consent = :consent, consentLocked = :locked, updatedAt = :updatedAt",
        ExpressionAttributeValues: {
          ":consent": consent,
          ":locked": true, // Lock consent after first selection
          ":updatedAt": new Date().toISOString(),
        },
        ReturnValues: "ALL_NEW",
      })

      const result = await ddbDocClient.send(command)
      res.status(200).send({ message: "Consent updated successfully", item: result.Attributes })
    } catch (err) {
      HttpError.isHttpError(err)
        ? res.status(err.status).send({ message: err.message })
        : res.status(500).send({ message: "Unknown error" })
    }
  }

  resetConsent = async (req: express.Request, res: express.Response) => {
    try {
      const { eventId } = req.params
      const { guardianId } = req.body

      const command = new UpdateCommand({
        TableName: "Events",
        Key: {
          eventId: eventId,
          metadata: `Guardian#${guardianId}#Consent`,
        },
        UpdateExpression: "SET consent = :consent, consentLocked = :locked, updatedAt = :updatedAt",
        ExpressionAttributeValues: {
          ":consent": "Pending",
          ":locked": false,
          ":updatedAt": new Date().toISOString(),
        },
        ReturnValues: "ALL_NEW",
      })

      const result = await ddbDocClient.send(command)
      res.status(200).send({ message: "Consent reset successfully", item: result.Attributes })
    } catch (err) {
      HttpError.isHttpError(err)
        ? res.status(err.status).send({ message: err.message })
        : res.status(500).send({ message: "Unknown error" })
    }
  }

  // Get the attendees that are involved with the event
  getEventAttendeesList = async (req: express.Request, res: express.Response) => {
    try {
      // To access the parameter in the url, the request parameters are accessed.
      const eventNumber = Number.parseInt(req.params.id)

      // In the table, eventID is the partition key, while the metadata is the sort key.
      // For this query command, the event id is referenced, and shows sort keys that start with "Attendees#"
      const command = new QueryCommand({
        TableName: "Events",
        KeyConditionExpression: "eventId = :pkValue AND begins_with(metadata, :sortKey)",
        ExpressionAttributeValues: {
          ":pkValue": `Event#${eventNumber}`,
          ":sortKey": "Attendees#",
        },
      })

      // Sends the query command to the database client.
      const result = await ddbDocClient.send(command)

      // If the api call is successful, the api is able to send the result from the database client.
      res.status(200).send(result.Items)
    } catch (err) {
      HttpError.isHttpError(err)
        ? res.status(err.status).send({ message: err.message })
        : res.status(500).send({ message: "Unknown error" })
    }
  }
}
