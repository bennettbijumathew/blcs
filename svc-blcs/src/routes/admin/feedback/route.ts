import HttpError from "http-errors";
import express from "express";
import { ddbDocClient } from "../../../utils/dynamoClient.ts";
import { ScanCommand, GetCommand } from "@aws-sdk/lib-dynamodb";

const { Router } = express;

export default class AdminFeedbackRouter {
	readonly routes: express.Router;

	constructor() {
		this.routes = Router();
		
		// Get all feedback for admin view
		this.routes.get("/feedback", this.getAllFeedback);
		
		// Get specific feedback by ID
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
			
			// Try using GetCommand first (requires exact key match)
			const command = new GetCommand({
				TableName: "Feedback",
				Key: {
					id: feedbackId,
				}
			});

			const result = await ddbDocClient.send(command);
			
			let feedbackItem = null;
			
			if (!result.Item) {
				// If GetCommand fails fall back to Scan with filter
				const scanCommand = new ScanCommand({
					TableName: "Feedback",
					FilterExpression: "id = :id",
					ExpressionAttributeValues: {
						":id": feedbackId,
					}
				});
				
				const scanResult = await ddbDocClient.send(scanCommand);
				
				if (!scanResult.Items || scanResult.Items.length === 0) {
					return res.status(404).send({ message: "Feedback not found" });
				}
				
				feedbackItem = scanResult.Items[0];
			} else {
				feedbackItem = result.Item;
			}

			// Update status from "New" to "Reviewed" when viewed
			if (feedbackItem.status === "New" || !feedbackItem.status) {
				const { UpdateCommand } = await import("@aws-sdk/lib-dynamodb");
				
				const updateCommand = new UpdateCommand({
					TableName: "Feedback",
					Key: {
						id: feedbackId,
					},
					UpdateExpression: "SET #status = :status, #viewedAt = :viewedAt",
					ExpressionAttributeNames: {
						"#status": "status",
						"#viewedAt": "viewedAt"
					},
					ExpressionAttributeValues: {
						":status": "Reviewed",
						":viewedAt": new Date().toISOString()
					},
					ReturnValues: "ALL_NEW"
				});

				try {
					const updateResult = await ddbDocClient.send(updateCommand);
					feedbackItem = updateResult.Attributes || feedbackItem;
				} catch (updateErr) {
					console.error("Failed to update status, continuing with original item:", updateErr);
					// Continue even if update fails - return the original item
				}
			}

			res.status(200).send(feedbackItem);
		} 
		catch (err) {
			console.error("Error fetching specific feedback:", err);
			HttpError.isHttpError(err)
				? res.status(err.status).send({ message: err.message })
				: res.status(500).send({ message: "Unknown error", error: err instanceof Error ? err.message : String(err) });
		}
	};
}