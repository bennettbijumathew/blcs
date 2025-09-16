import HttpError from "http-errors";
import express from "express";
import { ddbDocClient } from "../../../utils/dynamoClient.ts";
import { QueryCommand } from "@aws-sdk/lib-dynamodb";

const { Router } = express;

export default class StudentDetailRouter {
    readonly routes: express.Router;

    constructor() {
        this.routes = Router();

        // With the :id, it takes a parameter such as the string 's4'
        this.routes.get("/:id/details", this.getStudentDetails);
    }

    // Grabs the student's details section from the database records
    getStudentDetails = async (req: express.Request, res: express.Response) => {
		try {
			const studentID = parseInt(req.params.id);

			// In the table, userID is the partition key, while the metadata is the sort key.
			// For this query command, the user's id is referenced, and the details row is refereneced.
			const command = new QueryCommand({
				TableName: "Users",
				KeyConditionExpression: "userId = :pkValue AND metadata = :sortKey",
				ExpressionAttributeValues: {
					":pkValue": `Student#${studentID}`,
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
	};
}