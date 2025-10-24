import HttpError from "http-errors";
import express from "express";
import { ddbDocClient } from "../../../utils/dynamoClient.ts";
import { ScanCommand, QueryCommand } from "@aws-sdk/lib-dynamodb";
import { moodleAPILink } from "../../../utils/moodle.ts";

const { Router } = express;

interface EventDetail {
    ID: string;
    title: string;
    description: string;
    startDate: number;
    location: string;
    viewers: string[];
}

export default class GuardianDashboardRouter {
    readonly routes: express.Router;

    constructor() {
        this.routes = Router();
        
        this.routes.get("/dashboard/:studentId", this.getStudentDashboard);
        this.routes.get("/dashboard/:studentId/classes", this.getStudentClasses);
        this.routes.get("/dashboard/:classId/:studentId/progress", this.getStudentClassResults);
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

    getStudentClasses = async (req: express.Request, res: express.Response) => {
        try {
            const studentID = req.params.studentId.toString();
            const moodleURL = `${moodleAPILink}&wsfunction=core_enrol_get_users_courses&userid=${studentID}`;

            const response = await fetch(moodleURL);
            
            const result = await response.json()

            res.status(200).send(result);
        } 
        
        catch (err) {
            HttpError.isHttpError(err)
                ? res.status(err.status).send({ message: err.message })
                : res.status(500).send({ message: "Unknown error" });
        }
    };
    
    getStudentClassResults = async (req: express.Request, res: express.Response) => {
        const classId = req.params.classId.toString();
        const studentId = req.params.studentId.toString();

        const moodleURL = `${moodleAPILink}&wsfunction=gradereport_user_get_grade_items&courseid=${classId}&userid=${studentId}`;
        const response = await fetch(moodleURL);
        const result = await response.json()
        
        res.status(200).send(result);
    }

    getStudentMoodleId = async (req: express.Request, res: express.Response) => {
        const studentId = req.params.studentId.toString();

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
        
        const userData = await ddbDocClient.send(command);

        if (userData.Items === undefined) {
            res.status(404).send({ message: "Moodle ID not found for the specified user." });
            return;
        }

        const moodleId = userData.Items[0].moodleId;
        res.status(200).send(moodleId);
    }
}
