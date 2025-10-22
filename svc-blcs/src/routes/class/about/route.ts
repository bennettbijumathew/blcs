import HttpError from "http-errors";
import express from "express";
import { ddbDocClient } from "../../../utils/dynamoClient.ts";
import { QueryCommand, UpdateCommand } from "@aws-sdk/lib-dynamodb";
import { CognitoJwtVerifier } from "aws-jwt-verify";

const { Router } = express;

export default class ClassAboutRouter {
    readonly routes: express.Router;

    constructor() {
        this.routes = Router();

        // With the :id, it takes a parameter such as the string 's4'
        this.routes.get("/:classId/about", this.getClassAbout);

        // This route edits a class's about info using form data and token to validate.
        this.routes.put("/:classId/updateAbout", this.editClassAbout);
    }

    getClassAbout = async (req: express.Request, res: express.Response) => {
        try {
            const classId = req.params.classId;

            // This command fetches the class' details from the classes table which matches the id parameter, 
            const command = new QueryCommand({
                TableName: "Classes",
                KeyConditionExpression: "ID = :pkValue AND METADATA = :sortKey",
                ExpressionAttributeValues: {
                    ":pkValue": `Class::${classId}`,
                    ":sortKey": "Details",
                }
            });

            // Sends the query command to the database client. 
            const result = await ddbDocClient.send(command);

            // If the api call is successful, the api is able to send the result from the database. 
            res.status(200).send(result.Items);

        }

        catch (err) {
            HttpError.isHttpError(err)
                ? res.status(err.status).send({ message: err.message })
                : res.status(500).send({ message: "Unknown error" });
        }
    }

    editClassAbout = async (req: express.Request, res: express.Response) => {
        try {
            const classId = req.params.classId
            const { aboutInfo } = JSON.parse(req.body)
            const authHeader = req.headers.authorization;

            // Returns an error for empty title or contents in the request body
            if (aboutInfo.trim() == "") {
                return res.status(401).json({ message: "About Info is not provided" });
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

            if (payload["cognito:groups"]?.includes("teacher") == false) {
                return res.status(401).json({ message: "Incorrect Permissions" });
            }

            // Divides the about info string into an array of strings, causing each line to be its own string.
            const formmattedAboutInfo = aboutInfo.split('\r\n').map((paragraph: string) => paragraph.trim())
            console.log(formmattedAboutInfo)

            // Updates the class to have the new about info
            const command = new UpdateCommand({
                TableName: "Classes",
                Key: {
                    ID: `Class::${classId}`,
                    METADATA: `Details`,
                },
                UpdateExpression: "set aboutInfo = :aboutInfo",
                ExpressionAttributeValues: {
                    ":aboutInfo": formmattedAboutInfo,
                }
            })

            // Sends the new command into the client so that the database can be updated
            await ddbDocClient.send(command)

            // Sends a sucessful status for the edit of the about info
            res.status(201).send({ message: "Class about info updated successfully" });
        }
        catch (err) {
            HttpError.isHttpError(err)
                ? res.status(err.status).send({ message: err.message })
                : res.status(500).send({ message: "Unknown error" });
        }
    }
}