import HttpError from "http-errors"
import express from "express"
import { ddbDocClient } from "../../../utils/dynamoClient.ts"
import { ScanCommand, QueryCommand, UpdateCommand, PutCommand } from "@aws-sdk/lib-dynamodb"
import cookieParser from "cookie-parser"
import { CognitoJwtVerifier } from "aws-jwt-verify"
import { randomUUID } from "crypto"

const { Router } = express

export default class TeacherEventRouter {
  readonly routes: express.Router

  constructor() {
    this.routes = Router();

    this.routes.use(cookieParser());
    
    this.routes.get("/events", this.getAllEvents);
    this.routes.get("/events/:eventId", this.getSingleEvent);
    this.routes.put("/events/:eventId/consent", this.updateConsent);
    this.routes.get("/events/:eventId/consent", this.getTeacherConsentInEvent);
  }
  // Get all of the events from the table
  getAllEvents = async (req: express.Request, res: express.Response) => {
    try {
      let token = ""

      if (req.cookies.cognitoIdToken == undefined) {
        const authHeader = req.headers.authorization;

        // Returns error message for when no token is provided
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ message: "No Bearer token provided" });
        }
        
        // Verifys the given token and is then used to fetch the current user's name and id.
        token = authHeader.replace("Bearer ", "");
      }
      else {
        token = req.cookies.cognitoIdToken
      }
      
      // Using the token cookie from the website, the token is verified.
      const verifier = CognitoJwtVerifier.create({
        userPoolId: process.env.userPoolId ?? "",
        tokenUse: "id",
        clientId: process.env.userPoolClientId ?? "",
      });

      // Once the token is verified, it can be used to fetch details of the user 
      const payload = await verifier.verify(token);
      const teacherId = `Teacher::${payload["cognito:username"]}`
        
      const command = new ScanCommand({
        TableName: "Events",
        FilterExpression: "userId = :teacherId OR METADATA = :metadata",
        ExpressionAttributeValues: {
          ":teacherId": teacherId,
          ":metadata": "Details",
        },
        ProjectionExpression: "ID, title, consentGiven, METADATA, startDate, endDate, description, createdAt, userId"
      })

      const result = await ddbDocClient.send(command)

      if (result.Items == undefined || result.Items.length <= 0) {
        return res.status(200).send([])
      }

      const mergedMap = new Map<string, any>();
      
      // Merges user attendance to event to the details of the events
      for (const item of result.Items) {
        const id = String(item.ID ?? "");
        if (!id) continue;

        if (!mergedMap.has(id)) {
          mergedMap.set(id, { ...item });

          // Turn single attendee rows into an attendees array on Details if present
          if (typeof item.METADATA === "string" && item.METADATA.startsWith("Attendees")) {
            const base = mergedMap.get(id);
            base.userId = item.userId, 
            base.consentGiven = item.consentGiven
          }
        } 
        else {
          const existing = mergedMap.get(id);

          if (typeof item.METADATA === "string" && item.METADATA.startsWith("Attendees")) {
            if (!Array.isArray(existing.attendees)) existing.attendees = [];

            existing.userId = item.userId
            existing.consentGiven = item.consentGiven
          } 
          else {
            // merge Details row fields into the accumulator
            Object.assign(existing, item);
          }

          mergedMap.set(id, existing);
        }
      }
      
      const mergedResult = Array.from(mergedMap.values());

      return res.status(200).send(mergedResult)
    } 
    catch (err) {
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

  updateConsent = async (req: express.Request, res: express.Response) => {
    try {
      const { eventId } = req.params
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
      const teacherId = `Teacher::${payload["cognito:username"]}`

      // First, check if an Attendees entry already exists for this teacher and event. 
      const queryCommand = new QueryCommand({
        TableName: "Events",
        KeyConditionExpression: "ID = :eventId AND begins_with(METADATA, :attendeesPrefix)",
        FilterExpression: "consentGiverId = :teacherId AND userId = :teacherId",
        ExpressionAttributeValues: {
          ":eventId": eventId,
          ":attendeesPrefix": "Attendees::",
          ":teacherId": teacherId,
        }
      })

      const queryResult = await ddbDocClient.send(queryCommand)

      if (queryResult.Items && queryResult.Items.length > 0) {
        const existingItem = queryResult.Items[0]     
                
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
          UpdateExpression: "SET consentGiven = :consentGiven, consentGiverId = :userId, eventRole = :role, userId = :userId, createdAt = :createdAt, updatedAt = :updatedAt",
          ExpressionAttributeValues: {
            ":consentGiven": consentGiven,
            ":role": "Participant",
            ":userId": teacherId,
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

  getTeacherConsentInEvent = async (req: express.Request, res: express.Response) => {
    try {
      const { eventId } = req.params
      const token = req.cookies.cognitoIdToken

      // Using the token cookie from the website, the token is verified.
      const verifier = CognitoJwtVerifier.create({
        userPoolId: process.env.userPoolId ?? "",
        tokenUse: "id",
        clientId: process.env.userPoolClientId ?? "",
      });

      // Once the token is verified, it can be used to fetch details of the user 
      const payload = await verifier.verify(token);
      const teacherId = `Teacher::${payload["cognito:username"]}`

      const command = new QueryCommand({
        TableName: "Events",
        KeyConditionExpression: "ID = :eventId AND begins_with(METADATA, :metadata)",
        FilterExpression: "userId = :userId",
        ExpressionAttributeValues: {
          ":eventId": eventId,
          ":metadata": "Attendees::",
          ":userId": teacherId,
        }
      });

      const result = await ddbDocClient.send(command);
      return res.status(200).send(result.Items ?? [])
    }

    catch (err) {
      HttpError.isHttpError(err)
        ? res.status(err.status).send({ message: err.message })
        : res.status(500).send({ message: "Unknown error" })
    }
  }
}