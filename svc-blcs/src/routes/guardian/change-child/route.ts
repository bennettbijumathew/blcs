import express from "express";
import { ddbDocClient } from "../../../utils/dynamoClient.ts";
import { QueryCommand } from "@aws-sdk/lib-dynamodb";
import { CognitoJwtVerifier } from "aws-jwt-verify";
import 'dotenv/config'

const { Router } = express;

export default class GuardianChangeChildRouter {
    readonly routes: express.Router;

    constructor() {
        this.routes = Router();
        this.routes.get("/change-child", this.getGuardianChildren);
    }

    getGuardianChildren = async (req: express.Request, res: express.Response) => {
        try {
            const authHeader = req.headers.authorization;
            if (!authHeader || !authHeader.startsWith("Bearer ")) {
                return res.status(401).json({ message: "No Bearer token provided" });
            }
            const token = authHeader.replace("Bearer ", "");

            const verifier = CognitoJwtVerifier.create({
                userPoolId: process.env.userPoolId ?? "",
                tokenUse: "id",
                clientId: process.env.userPoolClientId ?? "",
            });

            const payload = await verifier.verify(token);
            const username = payload["cognito:username"];

            const command = new QueryCommand({
                TableName: "Users",
                KeyConditionExpression: "ID = :pkValue AND begins_with(METADATA, :studentPrefix)",
                ExpressionAttributeValues: {
                    ":pkValue": `Guardian::${username}`,
                    ":studentPrefix": "Student::",
                },
            });

            const result = await ddbDocClient.send(command);
            const studentIDs = result.Items?.map(item => item.METADATA) ?? [];

            const studentDetails = await Promise.all(
                studentIDs.map(id => {
                const infoCmd = new QueryCommand({
                    TableName: "Users",
                    KeyConditionExpression: "ID = :pkValue AND METADATA = :sortKey",
                    ExpressionAttributeValues: {
                    ":pkValue": id,
                    ":sortKey": "Details",
                    },
                });
                return ddbDocClient.send(infoCmd);
                })
            );

            const students = studentDetails.flatMap(r => r.Items ?? []);
            res.status(200).json(students);
            } catch (err) {
            console.error(err);
            res.status(500).json({ message: "Internal server error" });
            }
    };
}
