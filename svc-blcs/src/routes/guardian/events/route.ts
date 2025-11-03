import HttpError from "http-errors"
import express from "express"
import { ddbDocClient } from "../../../utils/dynamoClient.ts"
import { ScanCommand, QueryCommand, UpdateCommand } from "@aws-sdk/lib-dynamodb"
import cookieParser from "cookie-parser"
import { CognitoJwtVerifier } from "aws-jwt-verify"

const { Router } = express

export default class GuardianEventRouter {
  readonly routes: express.Router

  constructor() {
    this.routes = Router();

    this.routes.use(cookieParser());
  
    this.routes.get("/events/child-specific/:childId", this.getAllEventsForChild);
    this.routes.get("/events/:eventId", this.getSingleEvent);
    this.routes.put("/events/:eventId/consent", this.updateConsent);
    this.routes.put("/events/:eventId/reset", this.resetConsent);
    this.routes.get("/event/:id/attendees", this.getEventAttendeesList);
  }

  // Get all of the events from the table
  getAllEventsForChild = async (req: express.Request, res: express.Response) => {
    try {
      const childId = req.params.childId

      const getChildEvents = new ScanCommand({
        TableName: "Events",
        FilterExpression: "userId = :studentKey",
        ExpressionAttributeValues: {
           ":studentKey": childId,
        },
        ProjectionExpression: "ID, consentGiven"
      });

      // Gathers id and consent status of events into a list of events that the child is in. 
      const childEventsResult = await ddbDocClient.send(getChildEvents);
      const childEvents = childEventsResult.Items ?? [];

      // Returns an empty array, if there are no events for the student
      if (childEvents.length === 0) {
        return res.status(200).send([]);
      }

      // Gets a list of events that are viewable to the guardian
      const getGuardianViewableEvents = new ScanCommand({
        TableName: "Events",
        FilterExpression: "METADATA = :details AND contains(viewers, :viewerType)",
        ExpressionAttributeValues: {
          ":details": "Details",
          ":viewerType": "Guardian",
        },
      });

      // Gathers all event data relating to the guardian
      const guardianEventsResult = await ddbDocClient.send(getGuardianViewableEvents);
      const guardianEvents = guardianEventsResult.Items ?? [];

      const filteredEvents = guardianEvents
        .filter(event => childEvents.some(childEvent => childEvent.ID === event.ID))
        .map(event => {
          const currentEvent = childEvents.find(childEvent => childEvent.ID === event.ID)

          return {
            location: event.location,
            viewers: event.viewers,
            endDate: event.endDate,
            METADATA: event.METADATA,
            startDate: event.startDate,
            createdAt: event.createdAt,
            description: event.description,
            ID: event.ID,
            title: event.title,
            consentGiven: currentEvent?.consentGiven ?? false
          }
        })
      
        // Sends the filtered event list
        return res.status(200).send(filteredEvents);
    } 
    catch (err) {
      console.error("Error in guardian getAllEvents:", err)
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
      const { eventId, userId } = req.params
      const { consentGiven } = req.body
      const token = req.cookies.cognitoIdToken

      // Returns an error message for an incore
      if (typeof consentGiven !== "boolean") {
        return res.status(400).send({ message: "Invalid consent value. Must be boolean" })
      }

      // Using the token cookie from the website, the token is verified.
      const verifier = CognitoJwtVerifier.create({
        userPoolId: process.env.userPoolId ?? "",
        tokenUse: "id",
        clientId: process.env.userPoolClientId ?? "",
      });

      // Once the token is verified, it can be used to fetch details of the user 
      const payload = await verifier.verify(token);
      const guardianId = `Guardian::${payload["cognito:username"]}`

      // First, check if an Attendees entry already exists for this guardian and event. 
      const queryCommand = new QueryCommand({
        TableName: "Events",
        KeyConditionExpression: "ID = :eventId AND begins_with(METADATA, :attendeesPrefix)",
        FilterExpression: "consentGiverId = :guardianId",
        ExpressionAttributeValues: {
          ":eventId": eventId,
          ":attendeesPrefix": "Attendees::",
          ":guardianId": guardianId
        }
      })

      const queryResult = await ddbDocClient.send(queryCommand)

      if (queryResult.Items && queryResult.Items.length > 0) {
        const existingItem = queryResult.Items[0]

        console.log(existingItem)
        
        const updateCommand = new UpdateCommand({
          TableName: "Events",
          Key: {
            ID: eventId,
            METADATA: existingItem.METADATA
          },
          UpdateExpression: "SET consentGiven = :consentGiven, updatedAt = :updatedAt",
          ExpressionAttributeValues: {
            ":consentGiven": consentGiven,
            ":updatedAt": new Date().toISOString()
          },
          ReturnValues: "ALL_NEW"
        })
        
        const result = await ddbDocClient.send(updateCommand)

        return res.status(200).send({ message: "Consent updated successfully", item: result.Attributes })
      } 
      else {
        // Create new Attendees entry
        // Find the next available Attendees number
        const allAttendeesQuery = new QueryCommand({
          TableName: "Events",
          KeyConditionExpression: "ID = :eventId AND begins_with(METADATA, :attendeesPrefix)",
          ExpressionAttributeValues: {
            ":eventId": eventId,
            ":attendeesPrefix": "Attendees::"
          }
        })
        
        const allAttendeesResult = await ddbDocClient.send(allAttendeesQuery)
        const nextAttendeeNumber = (allAttendeesResult.Items?.length || 0) + 1
        
        const putCommand = new UpdateCommand({
          TableName: "Events",
          Key: {
            ID: eventId,
            METADATA: `Attendees::${nextAttendeeNumber}`
          },
          UpdateExpression: "SET consentGiven = :consentGiven, consentGiverId = :guardianId, eventRole = :role, userId = :userId, createdAt = :createdAt, updatedAt = :updatedAt",
          ExpressionAttributeValues: {
            ":consentGiven": consentGiven,
            ":guardianId": guardianId,
            ":role": "Participant",
            ":userId": userId,
            ":createdAt": new Date().toISOString(),
            ":updatedAt": new Date().toISOString()
          },
          ReturnValues: "ALL_NEW"
        })
        
        const result = await ddbDocClient.send(putCommand)
        return res.status(201).send({ message: "Consent created successfully", item: result.Attributes })
      }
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
