import HttpError from "http-errors";
import express from "express";
import { ddbDocClient } from "../../../utils/dynamoClient.ts";
import { ScanCommand, QueryCommand } from "@aws-sdk/lib-dynamodb";
import { CognitoJwtVerifier } from "aws-jwt-verify";
import cookieParser from "cookie-parser";

const { Router } = express;

export default class TeacherTimetableRouter {
    readonly routes: express.Router;

    constructor() {
        this.routes = Router();
        
        this.routes.get("/timetable", this.getTimetable);
    }

    // Get list of session from the timetable Table
    getTimetable = async (req: express.Request, res: express.Response) => {
        try {
            // This command gets all records in the timetable
            const command = new ScanCommand({
                TableName: "Timetable",
            })
            
            // The scan command is sent to the database client to return the result from DynamoDB
            const result = await ddbDocClient.send(command);
            
            // If the api call is successful, the api is able to send the result from the database client. 
            res.status(200).send(result.Items ?? []);
        } 
        
        catch (err) {	
            HttpError.isHttpError(err)
                ? res.status(err.status).send({ message: err.message })
                : res.status(500).send({ message: "Unknown error" });
        }
    };
}
