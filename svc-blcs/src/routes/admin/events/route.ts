import HttpError from "http-errors";
import express from "express";
import { ddbDocClient } from "../../../utils/dynamoClient.ts";
import { ScanCommand, PutCommand, DeleteCommand } from "@aws-sdk/lib-dynamodb";

const { Router } = express;

export default class AdminEventRouter {
  readonly routes: express.Router;

  constructor() {
    this.routes = Router();

    // Get all events
    this.routes.get("/events", this.getAllEvents);

    // Get a specific event
    this.routes.get("/events/:eventId", this.getSpecificEvent);

    // Get attendees for a specific event
    this.routes.get("/events/:eventId/attendees", this.getEventAttendees);

    // Create a new event
    this.routes.post("/events", this.createEvent);

    // Update an event
    this.routes.put("/events/:eventId", this.updateEvent);

    // Delete an event
    this.routes.delete("/events/:eventId", this.deleteEvent);
  }

  // Get all events
  getAllEvents = async (req: express.Request, res: express.Response) => {
    try {
      const command = new ScanCommand({
        TableName: "Events",
        FilterExpression: "begins_with(ID, :prefix) AND METADATA = :metadata",
        ExpressionAttributeValues: {
          ":prefix": "Event::",
          ":metadata": "Details",
        },
      });

      const result = await ddbDocClient.send(command);
      res.status(200).send(result.Items || []);
    } catch (err) {
      console.error("Error fetching all events:", err);
      res.status(500).send({ message: "Unknown error" });
    }
  };

  // Get a specific event
  getSpecificEvent = async (req: express.Request, res: express.Response) => {
    try {
      const eventId = req.params.eventId;
      console.log(`Fetching event with ID: Event::${eventId}`);

      const command = new ScanCommand({
        TableName: "Events",
        FilterExpression: "ID = :id AND METADATA = :metadata",
        ExpressionAttributeValues: {
          ":id": `Event::${eventId}`,
          ":metadata": "Details",
        },
      });

      const result = await ddbDocClient.send(command);
      console.log("DynamoDB result:", result);

      if (!result.Items || result.Items.length === 0) {
        console.log(`No event found for ID: Event::${eventId}`);
        return res.status(404).send({ message: "Event not found" });
      }

      res.status(200).send(result.Items[0]);
    } catch (err) {
      console.error("Error fetching specific event:", err);
      res.status(500).send({ message: "Unknown error" });
    }
  };

  // Get attendees for a specific event
  getEventAttendees = async (req: express.Request, res: express.Response) => {
    try {
      const eventId = req.params.eventId;

      const command = new ScanCommand({
        TableName: "Events",
        FilterExpression: "ID = :id AND begins_with(METADATA, :prefix)",
        ExpressionAttributeValues: {
          ":id": `Event::${eventId}`,
          ":prefix": "Attendees::",
        },
      });

      const result = await ddbDocClient.send(command);
      res.status(200).send(result.Items || []);
    } catch (err) {
      console.error("Error fetching attendees:", err);
      res.status(500).send({ message: "Unknown error" });
    }
  };

  // Create a new event
  createEvent = async (req: express.Request, res: express.Response) => {
    try {
      const { eventId, eventName, eventLocation, eventDesc, eventDate, eventTime, viewers, attendees } = req.body;
      
      console.log("Received event data:", req.body);
      console.log("Viewers field:", viewers);
      
      // If a guardian is selected, a student is also selected
      if (viewers.includes("Guardian") == true) {
        viewers.push("Student")
      }

      if (!eventId || !eventName || !eventLocation || !eventDate) {
        return res.status(400).send({ message: "Missing required fields" });
      }

      const eventItem = {
        ID: `Event::${eventId}`,
        METADATA: "Details",
        title: eventName,
        location: eventLocation,
        description: eventDesc,
        startDate: eventDate,
        endDate: eventTime,
        viewers: viewers || [],
        createdAt: new Date().toISOString(),
      };
      
      console.log("Event item to save:", eventItem);

      await ddbDocClient.send(new PutCommand({ TableName: "Events", Item: eventItem }));

      if (attendees && attendees.length > 0) {
        for (const attendee of attendees) {
          const attendeeItem = {
            ID: `Event::${eventId}`,
            METADATA: `Attendees::${attendee.firstName}::${attendee.lastName}`,
            firstName: attendee.firstName,
            lastName: attendee.lastName,
            role: attendee.role,
          };
          await ddbDocClient.send(new PutCommand({ TableName: "Events", Item: attendeeItem }));
        }
      }

      res.status(201).send({ message: "Event created successfully", eventId });
    } catch (err) {
      console.error("Error creating event:", err);
      res.status(500).send({ message: "Unknown error" });
    }
  };

  // Update an event
  updateEvent = async (req: express.Request, res: express.Response) => {
    try {
      const eventId = req.params.eventId;
      const { eventName, eventLocation, eventDesc, eventDate, eventTime, viewers, attendees } = req.body;

      // Fetch existing event
      const scanCommand = new ScanCommand({
        TableName: "Events",
        FilterExpression: "ID = :id AND METADATA = :metadata",
        ExpressionAttributeValues: {
          ":id": `Event::${eventId}`,
          ":metadata": "Details",
        },
      });
      const existingEvent = await ddbDocClient.send(scanCommand);

      if (!existingEvent.Items || existingEvent.Items.length === 0) {
        return res.status(404).send({ message: "Event not found" });
      }

      const updatedEvent = {
        ...existingEvent.Items[0],
        title: eventName || existingEvent.Items[0].title,
        location: eventLocation || existingEvent.Items[0].location,
        description: eventDesc || existingEvent.Items[0].description,
        startDate: eventDate || existingEvent.Items[0].startDate,
        endDate: eventTime || existingEvent.Items[0].endDate,
        viewers: viewers !== undefined ? viewers : existingEvent.Items[0].viewers,
      };

      await ddbDocClient.send(new PutCommand({ TableName: "Events", Item: updatedEvent }));

      // Replace attendees
      if (attendees) {
        // Delete old attendees
        const attendeesCommand = new ScanCommand({
          TableName: "Events",
          FilterExpression: "ID = :id AND begins_with(METADATA, :prefix)",
          ExpressionAttributeValues: {
            ":id": `Event::${eventId}`,
            ":prefix": "Attendees::",
          },
        });
        const existingAttendees = await ddbDocClient.send(attendeesCommand);

        if (existingAttendees.Items) {
          for (const attendee of existingAttendees.Items) {
            await ddbDocClient.send(new DeleteCommand({
              TableName: "Events",
              Key: { ID: attendee.ID, METADATA: attendee.METADATA },
            }));
          }
        }

        // Add new attendees
        for (const attendee of attendees) {
          const attendeeItem = {
            ID: `Event::${eventId}`,
            METADATA: `Attendees::${attendee.firstName}::${attendee.lastName}`,
            firstName: attendee.firstName,
            lastName: attendee.lastName,
            role: attendee.role,
          };
          await ddbDocClient.send(new PutCommand({ TableName: "Events", Item: attendeeItem }));
        }
      }

      res.status(200).send({ message: "Event updated successfully" });
    } catch (err) {
      console.error("Error updating event:", err);
      res.status(500).send({ message: "Unknown error" });
    }
  };

  // Delete an event
  deleteEvent = async (req: express.Request, res: express.Response) => {
    try {
      const eventId = req.params.eventId;

      // Delete attendees
      const attendeesCommand = new ScanCommand({
        TableName: "Events",
        FilterExpression: "ID = :id AND begins_with(METADATA, :prefix)",
        ExpressionAttributeValues: {
          ":id": `Event::${eventId}`,
          ":prefix": "Attendees::",
        },
      });
      const attendeesResult = await ddbDocClient.send(attendeesCommand);

      if (attendeesResult.Items) {
        for (const attendee of attendeesResult.Items) {
          await ddbDocClient.send(new DeleteCommand({
            TableName: "Events",
            Key: { ID: attendee.ID, METADATA: attendee.METADATA },
          }));
        }
      }

      // Delete main event
      const eventCommand = new ScanCommand({
        TableName: "Events",
        FilterExpression: "ID = :id AND METADATA = :metadata",
        ExpressionAttributeValues: {
          ":id": `Event::${eventId}`,
          ":metadata": "Details",
        },
      });
      const existingEvent = await ddbDocClient.send(eventCommand);

      if (existingEvent.Items && existingEvent.Items.length > 0) {
        await ddbDocClient.send(new DeleteCommand({
          TableName: "Events",
          Key: { ID: existingEvent.Items[0].ID, METADATA: existingEvent.Items[0].METADATA },
        }));
      }

      res.status(200).send({ message: "Event deleted successfully" });
    } catch (err) {
      console.error("Error deleting event:", err);
      res.status(500).send({ message: "Unknown error" });
    }
  };
}