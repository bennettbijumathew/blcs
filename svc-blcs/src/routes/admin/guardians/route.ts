import HttpError from "http-errors";
import express from "express";
import { ddbDocClient } from "../../../utils/dynamoClient.ts";
import { ScanCommand } from "@aws-sdk/lib-dynamodb";

const { Router } = express;

export default class AdminGuardiansRouter {
	readonly routes: express.Router;

	constructor() {
		this.routes = Router();
		
		// Get all guardians for admin view
		this.routes.get("/guardians", this.getAllGuardians);
		
		// Get specific guardian by ID (singular route)
		this.routes.get("/guardian/:guardianId", this.getSpecificGuardian);
	}

	// Get all guardians
	getAllGuardians = async (req: express.Request, res: express.Response) => {
		try {
			const command = new ScanCommand({
				TableName: "Users", 
				FilterExpression: "begins_with(ID, :prefix)",
				ExpressionAttributeValues: {
					":prefix": "Guardian::"
				}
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

	// Get a specific guardian entry with all related data
	getSpecificGuardian = async (req: express.Request, res: express.Response) => {
		try {
			const guardianId = req.params.guardianId;
			
			// Add "Guardian::" prefix if not provided
			const fullGuardianId = guardianId.startsWith("Guardian::") 
				? guardianId 
				: `Guardian::${guardianId}`;

			// Get all items for this guardian (all METADATA entries)
			const command = new ScanCommand({
				TableName: "Users", 
				FilterExpression: "ID = :id",
				ExpressionAttributeValues: {
					":id": fullGuardianId,
				}
			});

			const result = await ddbDocClient.send(command);
			
			if (!result.Items || result.Items.length === 0) {
				return res.status(404).send({ message: "Guardian not found" });
			}

			// Organize data by METADATA type
			const guardianData: any = {
				id: fullGuardianId,
				details: null,
				students: [],
				other: []
			};

			result.Items.forEach(item => {
				const metadata = item.METADATA || "";
				
				if (metadata === "Details") {
					guardianData.details = item;
				} else if (metadata.startsWith("Student::")) {
					guardianData.students.push(item);
				} else {
					guardianData.other.push(item);
				}
			});

			res.status(200).send(guardianData);
		} 
		catch (err) {
			HttpError.isHttpError(err)
				? res.status(err.status).send({ message: err.message })
				: res.status(500).send({ message: "Unknown error" });
		}
	};
}