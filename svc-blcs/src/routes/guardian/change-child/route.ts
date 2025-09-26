import HttpError from "http-errors";
import express from "express";
import { ddbDocClient } from "../../../utils/dynamoClient.ts";
import { QueryCommand } from "@aws-sdk/lib-dynamodb";
import { CognitoJwtVerifier } from "aws-jwt-verify";
import 'dotenv/config'
import cors from "cors";

const { Router } = express;

export default class GuardianChangeChildRouter {
    readonly routes: express.Router;

    constructor() {
        this.routes = Router();

        this.routes.use(cors({
            origin: "http://localhost:3001",
            credentials: true,
            methods: ["GET", "POST", "OPTIONS"],
            allowedHeaders: ["Content-Type", "Authorization"]
        }));

        this.routes.get("/change-child", this.getGuardianChildren);

        
    }

    // Grabs the student's details section from the database records
    getGuardianChildren = async (req: express.Request, res: express.Response) => {
        try {
            
            const header = req.headers.authorization;
            if (!header) {
                return res.status(401).send({ message: "Missing authentication header"});
            }
            const token = header.replace("Bearer " ,"");

            let payload;
            try {
                const getUserId = CognitoJwtVerifier.create({
                    userPoolId: process.env.userPoolId ?? "",
                    tokenUse: "id",
                    clientId: process.env.userPoolClientId ?? ""
                });
                payload = await getUserId.verify(token);
                console.log("Cognito payload:", payload);
            } catch (verifyErr) {
                console.error("Token verification failed:", verifyErr);
                return res.status(401).send({ message: "Invalid token" });
            }

            const username = payload["cognito:username"];



            // In the table, userID is the partition key, while the metadata is the sort key.
            // For this query command, the user's id is referenced, and the details row is refereneced.
            const command = new QueryCommand({
                TableName: "Users",
                KeyConditionExpression: "ID = :pkValue AND begins_with(METADATA, :studentPrefix)",
                ExpressionAttributeValues: {
                    ":pkValue": `Guardian::${username}`,
                    ":studentPrefix": "Student::",
                }
            });

            // Sends the query command to the database client. 
            console.log("Querying DynamoDB with:", {
                TableName: "Users",
                KeyConditionExpression: "ID = :pkValue AND begins_with(METADATA, :studentPrefix)",
                ExpressionAttributeValues: {
                    ":pkValue": `Guardian::${username}`,
                    ":studentPrefix": "Student::",
                }
            });
            const result = await ddbDocClient.send(command);
            const studentID = result.Items?.map(item => item.METADATA) ?? [];

            if (studentID.length ===0) {
                return res.status(200).send([])
            }

            const studentDetails = studentID.map(studentID => {
                const information = new QueryCommand({
                    TableName: "Users",
                    KeyConditionExpression: "ID = :pkValue AND METADATA = :sortKey",
                    ExpressionAttributeValues: {
                        ":pkValue": studentID,
                        ":sortKey": "Details"
                    }
                })
                return ddbDocClient.send(information);
            })

            const studentsDetailsResult = await Promise.all(studentDetails)
            const students = studentsDetailsResult.flatMap(result => result.Items ?? []);
            
            // If the api call is successful, the api is able to send the result from the database. 
            res.status(200).send(students);
        } 
        
        catch (err) {
            if (HttpError.isHttpError(err)) {
                 res.status(err.status).send({ message: err.message })
             } else {
                 res.status(500).send({ message: "Unknown error" });
             }
        }
    };

    
}
