import HttpError from "http-errors";
import express from "express";
import { moodleAPILink } from "../../../utils/moodle.ts";
import { PutCommand, ScanCommand, UpdateCommand, QueryCommand } from "@aws-sdk/lib-dynamodb";
import { ddbDocClient } from "../../../utils/dynamoClient.ts";

const { Router } = express;

export default class ClassSyncRouter {
    readonly routes: express.Router;

    constructor() {
        this.routes = Router();
        this.routes.post("/sync/details", this.syncMoodleClasstoDB);
    }

    syncMoodleClasstoDB = async (req: express.Request, res: express.Response) => {
        // try {     
            if (req.body.classTitle === undefined || req.body.classId === undefined) {
                res.status(400).send({ message: "Bad Request - Missing classTitle or classId in request body" });
                return;
            }

            const moodleClass = {
                title: req.body.classTitle.trim(), 
                ID: `Class::${req.body.classId}`.trim()
            }

            // Querys the database to see if there is a class with the same class details as the one requested to be synced.
            const dynamoDBCommand = new QueryCommand({
                TableName: "Classes",
                ProjectionExpression: "ID, title",
                KeyConditionExpression: "ID = :classId AND METADATA = :sortKey",
                Limit: 1,
                ExpressionAttributeValues: {
                    ":classId": `Class::${req.body.classId}`.trim(),
                    ":sortKey": "Details",
                }
            })
            
            // Fetches the class list from DynamoDB and creates map of class Id and titles to create easier lookup. 
            const result = await ddbDocClient.send(dynamoDBCommand);

            // If the result is undefined, it means there was an error fetching data from the database.
            if (result.Items === undefined) {
                console.log("Sync not completed - Error fetching class from database")
                res.status(500).send({ message: "Sync not completed - Error fetching class from database" });
                return;
            }

            // If there is no classes found with the same details, it adds the missing class to the database.
            if (result.Items.length === 0) {
                this.addMissingClasses(moodleClass);

                console.log("Sync completed - New class is added to the database")
                res.status(200).send({ message: "Sync completed - New class is added to the database" });
            }
            
            // If there is an item, but the title is different, it corrects the class title in the database.
            else if (result.Items[0].title !== moodleClass.title && result.Items[0].ID === moodleClass.ID) {
                this.correctClassTitle(moodleClass);
                
                console.log("Sync completed - Changed the title of the class in the database")
                res.status(200).send({ message: "Sync completed - Changed the title of the class in the database" });
            }

            res.status(200).send({ message: "Sync was not needed" });
        // }

        // catch (err) {
        //     HttpError.isHttpError(err)
        //         ? console.error(`Error ${err.status}: ${err.message}`)
        //         : console.error("Unknown error");
        // }
    }

    // A function that used to correct class title in DynamoDB to match the Moodle's class title.
    correctClassTitle = (incorrectClass: any) => {
        const updateClassTitle = new UpdateCommand({
            TableName: "Classes",
            Key: {
                ID: incorrectClass.ID,
                METADATA: "Details"
            },
            UpdateExpression: "set title = :title",
            ExpressionAttributeValues:{
                ":title": incorrectClass.title,
            },

        })

        ddbDocClient.send(updateClassTitle);
        console.log(`Changed incorrect title for: ${incorrectClass.title}`);
    }

    // A function that used to add the missing classes in DynamoDB to match the Moodle's class list.
    addMissingClasses = (missingClass: any) => {
        const createMissingClass = new PutCommand({
            TableName: "Classes",
            Item: {
                ID: missingClass.ID,
                METADATA: "Details",
                title: missingClass.title,
                aboutInfo: [
                    `Welcome to ${missingClass.title}`, 
                    "This is the description for the class."
                ]
            }
        })

        ddbDocClient.send(createMissingClass);
        console.log(`Added missing class: ${missingClass.title}`);
    }
}