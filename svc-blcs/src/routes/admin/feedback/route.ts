import HttpError from "http-errors";
import express from "express";
import { ddbDocClient } from "../../../utils/dynamoClient.ts";
import { ScanCommand, QueryCommand } from "@aws-sdk/lib-dynamodb";

const { Router } = express;

export default class AdminFeedbackRouter {
	readonly routes: express.Router;

	constructor() {
		this.routes = Router();
		
		// Get all feedback for admin view
		this.routes.get("/feedback", this.getAllFeedback);
		
		// Get specific feedback by ID (optional for future use?)
		this.routes.get("/feedback/:feedbackId", this.getSpecificFeedback);
	}

	// Get all feedback
	getAllFeedback = async (req: express.Request, res: express.Response) => {
		try {
			const command = new ScanCommand({
				TableName: "Feedback", 
			});

			const result = await ddbDocClient.send(command);
			
			if (!result.Items || result.Items.length === 0) {
				return res.status(200).send([]);
			}

			res.status(200).send(result.Items);
		} 
		catch (err) {
			HttpError.isHttpError(err)
				? res.status(err.status).send({ message: err.message })
				: res.status(500).send({ message: "Unknown error" });
		}
	};

	// Get a specific feedback entry
	getSpecificFeedback = async (req: express.Request, res: express.Response) => {
		try {
			const feedbackId = req.params.feedbackId;
			const command = new QueryCommand({
				TableName: "Feedback",
				KeyConditionExpression: "ID = :id",
				ExpressionAttributeValues: {
					":id": feedbackId,
				}
			});

			const result = await ddbDocClient.send(command);
			
			if (!result.Items || result.Items.length === 0) {
				return res.status(404).send({ message: "Feedback not found" });
			}

			res.status(200).send(result.Items[0]);
		} 
		catch (err) {
			HttpError.isHttpError(err)
				? res.status(err.status).send({ message: err.message })
				: res.status(500).send({ message: "Unknown error" });
		}
	};
}