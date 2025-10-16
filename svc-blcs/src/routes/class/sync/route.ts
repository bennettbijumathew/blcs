import HttpError from "http-errors";
import express from "express";
import { moodleAPILink } from "../../../utils/moodle.ts";
import { PutCommand, ScanCommand, UpdateCommand } from "@aws-sdk/lib-dynamodb";
import { ddbDocClient } from "../../../utils/dynamoClient.ts";

const { Router } = express;

export default class ClassSyncRouter {
    readonly routes: express.Router;

    constructor() {
        this.routes = Router();
        this.routes.get("/sync", this.syncMoodleClassToDB);
    }

    // This path is called to sync the current set of classes from Moodle to DynamoDB. 
    syncMoodleClassToDB = async (req: express.Request, res: express.Response) => {
        try {
            let moodleClasses = [];
            let missingClasses = [];
            let incorrectClasses = [];

            // Fetches a list of courses in Moodle using core_course_get_courses from the Web Service API
            const moodleURL = `${moodleAPILink}&wsfunction=core_course_get_courses`;
            const response = await fetch(moodleURL);
            const result = await response.json();

            // Filters a class's unused details that was received from Moodle API
            for (const currentClass of result) {
                moodleClasses.push({
                    title: currentClass.fullname,
                    ID: `Class::${currentClass.id}`
                });
            }   

            // Fetches the current class list that is stored in Moodle
            const dynamoDBCommand = new ScanCommand({
                TableName: "Classes",
                ProjectionExpression: "ID, title",
                FilterExpression: "METADATA = :sortKey",
                ExpressionAttributeValues: {
                    ":sortKey": "Details"
                }
            });
 
            // Fetches the class list from DynamoDB and creates map of class Id and titles to create easier lookup. 
            const dynamoDBClasses = (await ddbDocClient.send(dynamoDBCommand)).Items ?? [];
            const dbClassMap = Object.fromEntries(dynamoDBClasses.map((item: any) => [item.ID, item.title]));

            // Loops through all of the Moodle classes
            for (const currentClass of moodleClasses) {
                // If the current course does not exist in DynamoDB, add that class as a missing class list.
                if (dbClassMap[currentClass.ID] === undefined) {
                    missingClasses.push(currentClass);
                }   

                // If the current course exists in DynamoDB but has a different title, the class is added into incorrect classes list.
                else if (dbClassMap[currentClass.ID] !== currentClass.title) {
                    incorrectClasses.push(currentClass);
                }
            }

            // This part corrects the titles of the classes that have differing names in Moodle and DynamoDB.
            if (incorrectClasses.length > 0) {
                this.correctClassTitles(incorrectClasses);
            }

            // This part adds the missing classes from Moodle.
            if (missingClasses.length > 0) {
                this.addMissingClasses(missingClasses);
            }

            res.status(200).send({ message: "Sync completed" });
        }

        catch (err) {
            HttpError.isHttpError(err)
                ? console.error(`Error ${err.status}: ${err.message}`)
                : console.error("Unknown error");
        }
    }

    // A function that used to correct class title in DynamoDB to match the Moodle's class title.
    correctClassTitles = (classes: any) => {
        // Through looping through a list of incorrect classes, the title of each class is updated to match Moodle's class title.
        for (const currentClass of classes) {
            const updateClassTitle = new UpdateCommand({
                TableName: "Classes",
                Key: {
                    ID: currentClass.ID,
                    METADATA: "Details"
                },
                UpdateExpression: "set title = :title",
                ExpressionAttributeValues:{
                    ":title": currentClass.title,
                },
    
            })
    
            ddbDocClient.send(updateClassTitle);
        }    
    }

    addMissingClasses = (classes: any) => {
        // Through looping through a list of missing classes in DynamoDB, the table is updated with the missing class.
        for (let i = 0; i < classes.length; i++) {
            const createMissingClass = new PutCommand({
                TableName: "Classes",
                Item: {
                    ID: classes[i].ID,
                    METADATA: "Details",
                    title: classes[i].title,
                    aboutInfo: [
                        {"S": `Welcome to ${classes[i].title}`}, 
                        {"S": "This is the description for the class."}
                    ]
                }
            })
    
            ddbDocClient.send(createMissingClass);
        }
    }
}