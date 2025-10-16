import HttpError from "http-errors";
import express from "express";
import { ddbDocClient } from "../../../utils/dynamoClient.ts";
import { QueryCommand } from "@aws-sdk/lib-dynamodb";

const { Router } = express;

export default class ClassAboutRouter {
    readonly routes: express.Router;

    constructor() {
        this.routes = Router();

        // With the :id, it takes a parameter such as the string 's4'
        this.routes.get("/:classId/about", this.getClassAbout);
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
}