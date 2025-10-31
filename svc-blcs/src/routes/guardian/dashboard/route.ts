import HttpError from "http-errors";
import express from "express";
import { ddbDocClient } from "../../../utils/dynamoClient.ts";
import { ScanCommand, QueryCommand } from "@aws-sdk/lib-dynamodb";
import { moodleAPILink } from "../../../utils/moodle.ts";

const { Router } = express;

export default class GuardianDashboardRouter {
    readonly routes: express.Router;

    constructor() {
        this.routes = Router();
        
        this.routes.get("/dashboard/:studentId", this.getStudentDashboard);

        this.routes.get("/dashboard/:studentId/moodleId", this.getStudentMoodleId);
    }

    getStudentDashboard = async (req: express.Request, res: express.Response) => {
        try {
            const { studentId } = req.params;

            const currentTime = Math.floor(Date.now() / 1000); 

            const attendanceParams = {
				TableName: "Classes",
				FilterExpression: "contains(METADATA, :attendance) AND studentId = :studentId",
				ExpressionAttributeValues: {
					":attendance": "Attendance::",
					":studentId": studentId,
				}
			};

            const attendanceCommand = new ScanCommand(attendanceParams);
            const attendanceResult = await ddbDocClient.send(attendanceCommand);
            const attendanceItems = attendanceResult.Items ?? [];

            const sortedAttendance = attendanceItems.sort((a, b) => {
                if (a.creationDate && b.creationDate) {
                    return new Date(b.creationDate).getTime() - new Date(a.creationDate).getTime();
                }
                return (b.METADATA || "").localeCompare(a.METADATA || "");
            });

            const attendeeParams = {
                TableName: "Events",
                FilterExpression: "begins_with(METADATA, :attendeesPrefix) AND userId = :studentKey",
                ExpressionAttributeValues: {
                    ":attendeesPrefix": "Attendees::",
                     ":studentKey": studentId,
                },
                ProjectionExpression: "ID"
            };

            const attendeesCommand = new ScanCommand(attendeeParams);
            const attendeesResult = await ddbDocClient.send(attendeesCommand);
            
            const eventIds = attendeesResult.Items?.map(item => item.ID as string).filter(Boolean) ?? [];

            const eventDetailsParams = {
                TableName: "Events",
                FilterExpression: "METADATA = :details",
                ExpressionAttributeValues: {
                    ":details": "Details",
                }
            };

            const eventDetailsResult = await ddbDocClient.send(new ScanCommand(eventDetailsParams));
            
            const filteredEventDetails = (eventDetailsResult.Items ?? []).filter(event =>
                eventIds.includes(event.ID)
            );

            const upcomingEvents = filteredEventDetails
            .filter(e => Number(e.startDate ?? 0) > currentTime)
            .sort((a, b) => Number(a.startDate ?? 0) - Number(b.startDate ?? 0))
            .map(e => ({
                title: e.title,
                calendarDate: new Date(Number(e.startDate) * 1000).toISOString(),
                date: new Date(Number(e.startDate) * 1000).toLocaleDateString('en-AU', {
                    day: '2-digit',
                    month: 'short',
                    timeZone: 'Australia/Melbourne',
                }),
            }));

            res.status(200).send({
                attendance: sortedAttendance, 
                upcomingEvents
            });
        } 
        catch (err: unknown) {
            console.error("Error fetching student dashboard data:", err);
            
            if (HttpError.isHttpError(err)) {
                 return res.status(err.status).send({ message: err.message });
            }
            if (err instanceof Error) {
                return res.status(500).send({ message: `Server Error: ${err.message}` });
            }
            return res.status(500).send({ message: "An unknown error occurred while processing the request." });
        }
    };

    // This function gets the Moodle ID of a student from DynamoDB. The ID is ideally set at the start of their login process to the website.
    getStudentMoodleId = async (req: express.Request, res: express.Response) => {
        const studentId = req.params.studentId.toString();

        // Query DynamoDB to get the Moodle ID for the student's Moodle ID
        const command = new QueryCommand({
            TableName: "Users",
            KeyConditionExpression: `ID = :id AND METADATA = :metadata`,
            ProjectionExpression: "moodleId",
            Limit: 1,
            ExpressionAttributeValues: {
                ":id": `Student::${studentId}`,
                ":metadata": "Details",
            },
        })
        
        // Send the command to DynamoDB
        const userData = await ddbDocClient.send(command);

        // Returns an error message if there is no Moodle ID in the database. This may occur due to a student not logging into Moodle yet.
        if (userData.Items === undefined || userData.Items.length === 0 || userData.Items[0].moodleId === undefined) {
            return res.status(404).send({ error: "Your child does not exist in Moodle" });            
        }

        // Sends the Moodle ID back to the requester.
        const moodleId = userData.Items[0].moodleId;
        return res.status(200).send(moodleId);
    }
}
