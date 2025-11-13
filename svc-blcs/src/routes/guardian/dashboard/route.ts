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

            // Getting the attendance data of the student
            const attendanceParams = {
				TableName: "Attendance",
				FilterExpression: "METADATA = :studentId",
				ExpressionAttributeValues: {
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
            

            // Getting the events for the guardians
            const getGuardianViewableEvents = new ScanCommand({
                TableName: "Events",
                FilterExpression: "METADATA = :details AND contains(viewers, :guardianViewerType) AND contains(viewers, :studentViewerType)",
                ExpressionAttributeValues: {
                    ":details": "Details",
                    ":guardianViewerType": "Guardian",
                    ":studentViewerType": "Student",
                },
            });

            // Gathers all event data relating to the guardian
            const guardianEventsResult = await ddbDocClient.send(getGuardianViewableEvents);
            const events = guardianEventsResult.Items ?? [];

            res.status(200).send({
                attendance: sortedAttendance, 
                events: events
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
