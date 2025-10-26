import HttpError from "http-errors";
import express from "express";
import { moodleAPILink } from "../../../utils/moodle.ts";
import { QueryCommand } from '@aws-sdk/lib-dynamodb';
import { ddbDocClient } from "../../../utils/dynamoClient.ts";
import { ListUsersCommand } from "@aws-sdk/client-cognito-identity-provider";
import { cognitoClient } from "../../../utils/cognitoClient.ts";
import 'dotenv/config'

const { Router } = express;

export default class ClassDetailsRouter {
    readonly routes: express.Router;

    constructor() {
        this.routes = Router();

        this.routes.get("/:classId/students", this.getClassStudents);
        this.routes.get("/:classId/getStudent", this.getStudentDetails);
    }

    // This function gets the list of users within a given class
    getClassStudents = async (req: express.Request, res: express.Response) => {
        try {
            const classId = req.params.classId.toString();

            // This parts calls the core_grades_get_enrolled_users_for_selector from the Moodle API, this gets a list of users in that course. 
            const moodleURL = `${moodleAPILink}&wsfunction=core_grades_get_enrolled_users_for_selector&courseid=${classId}`;
            const response = await fetch(moodleURL);
            
            const result = await response.json()
            
            if (result.users.length === 0) {
                return [];
            }

            if (result.message !== undefined) {
                return res.status(400).send({ error: "Couldn't find students in current class" });
            }

            if (result.length < 0) {
                return res.status(400).send({ error: "There is no students in the class" });
            }

            // On getting the result, the result is sent as a sucessful response
            res.status(200).send(result.users);
        } 
        
        // This section runs where there is an issue with moodle, or a network issue
        catch (err) {
            HttpError.isHttpError(err)
                ? res.status(err.status).send({ message: err.message })
                : res.status(500).send({ message: "Unknown error" });
        }
    }

    // This function gets the students behaviour stored from DynamoDB
    getStudentDetails = async (req: express.Request, res: express.Response) => {
        // Given the user's sub ID, it will try to find the user's username
        const studentSubID = req.body.studentId;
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
            KeyConditionExpression: "ID = :pkValue AND begins_with(METADATA, :sortKey)",
            ExpressionAttributeValues: {
                ":pkValue": `Student::${username}`,
                ":sortKey": "Incident::",
            }
        })

        const dbResult = await ddbDocClient.send(getBehaviourCommand)

        if (dbResult.Items === undefined || dbResult == undefined) {
            return res.status(400).send({ error: "Could not find any incidents of the given user" });
        }

        res.status(200).send(dbResult.Items);
    }
}