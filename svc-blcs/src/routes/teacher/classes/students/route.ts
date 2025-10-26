import HttpError from "http-errors";
import express from "express";
import { moodleAPILink } from "../../../../utils/moodle.ts";
import { PutCommand, QueryCommand } from '@aws-sdk/lib-dynamodb';
import { ddbDocClient } from "../../../../utils/dynamoClient.ts";
import { ListUsersCommand } from "@aws-sdk/client-cognito-identity-provider";
import { cognitoClient } from "../../../../utils/cognitoClient.ts";
import 'dotenv/config'
import { CognitoJwtVerifier } from "aws-jwt-verify";

const { Router } = express;

export default class TeacherClassStudentsRouter {
    readonly routes: express.Router;

    constructor() {
        this.routes = Router();

        this.routes.get("/classes/:studentId/details", this.getStudentDetails);
        this.routes.post("/classes/postBehaviour", this.postStudentIncident);
    }

    // This function gets the students behaviour stored from DynamoDB
    getStudentDetails = async (req: express.Request, res: express.Response) => {    
        try {
            // Given the user's sub ID, it will try to find the user's username
            const studentSubID = req.params.studentId;

            const getUsernameCommand = new ListUsersCommand({
                UserPoolId: process.env.userPoolId,
                Filter: `sub = "${studentSubID}"`,
                Limit: 1,
            })

            // Sends a command to see if the user's sub ID exists in Cognito. 
            const cognitoResult = await cognitoClient.send(getUsernameCommand);

            // Returns an error for no users found
            if (cognitoResult.Users == undefined || cognitoResult.Users.length <= 0) {
                return res.status(400).send({ error: "This user does not exist" });
            }

            const username = cognitoResult.Users[0].Username ?? "";
            
            // Gets all records for the user with the sort key beginning with the "Incident::" string 
            const getBehaviourCommand = new QueryCommand({
                TableName: "Users",
                KeyConditionExpression: "ID = :pkValue",
                ExpressionAttributeValues: {
                    ":pkValue": `Student::${username}`,
                }
            })

            const dbResult = await ddbDocClient.send(getBehaviourCommand)

            if (dbResult.Items === undefined || dbResult == undefined) {
                return res.status(400).send({ error: "Could not find any incidents of the given user" });
            }
            
            res.status(200).send(dbResult.Items);
        }
        catch (err) {
            HttpError.isHttpError(err)
                ? res.status(err.status).send({ error: err.message })
                : res.status(500).send({ error: "Unknown error" });
        }
    }

    // This functions adds a new incident related to the student
    postStudentIncident = async (req: express.Request, res: express.Response) => {
        // try {
            const incidentID = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15) + Date.now().toString(36)
            const { id, date, message, type } = JSON.parse(req.body)
            const authHeader = req.headers.authorization;

            // Returns an error for empty title or contents in the request body
            if (id.trim() == "" || message.trim() == "" || type.trim() == "" || !id.includes("Student::")) {
                return res.status(401).json({ error: "Correct content is not provided" });
            }

            // Returns error message for when no token is provided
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
            
            // Create a command to create new annonucement to the database with the acquired details
            const command = new PutCommand({
                TableName: "Users",
                Item: {
                    ID: id,
                    METADATA: `Incident::${incidentID}`,
                    incidentDate: date, 
                    incidentMessage: message,
                    incidentType: type,
                    reporter: `Teacher::${payload["cognito:username"]}`,
                    reporterName: `${payload["given_name"]} ${payload["family_name"]}`,
                }
            })

            // Sends the new command into the client so that the database can be updated
            await ddbDocClient.send(command)

            // Sends a sucessful status for the new announcement addition
            res.status(201).send({ message: "Announcents created successfully" });
        // }
        // catch (err) {
        //     HttpError.isHttpError(err)
        //         ? res.status(err.status).send({ error: err.message })
        //         : res.status(500).send({ error: "Unknown error" });
        // }
    }
}