import express from "express";
import { CognitoJwtVerifier } from "aws-jwt-verify";
import { ddbDocClient } from "../../../utils/dynamoClient.ts";
import { QueryCommand } from "@aws-sdk/lib-dynamodb";
import HttpError from "http-errors";

const { Router } = express;

export default class StudentRouter {
  readonly routes: express.Router;

  constructor() {
    this.routes = Router();
    this.routes.get("/", this.getStudentProfile);
  }

  getStudentProfile = async (req: express.Request, res: express.Response) => {
    try {
      console.log(" GET /student received");

      // Token validation
      const authHeader = req.headers.authorization;
      if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ message: "No Bearer token provided" });
      }

      const token = authHeader.replace("Bearer ", "").trim();

      // Verify JWT
      const verifier = CognitoJwtVerifier.create({
        userPoolId: process.env.userPoolId ?? "",
        tokenUse: "id",
        clientId: process.env.userPoolClientId ?? "",
      });

      const payload = await verifier.verify(token);
      console.log(" Token verified successfully");

      // Extract Cognito details
      const username =
        payload["cognito:username"] ||
        payload["username"] ||
        payload["sub"];
      const email = payload["email"];
      const firstName = payload["given_name"];
      const lastName = payload["family_name"];
      const groups = payload["cognito:groups"] ?? [];

      // Query student details
      const detailsQuery = new QueryCommand({
        TableName: "Users",
        KeyConditionExpression: "ID = :pk AND METADATA = :sk",
        ExpressionAttributeValues: {
          ":pk": `Student::${username}`,
          ":sk": "Details",
        },
      });

      const detailsResult = await ddbDocClient.send(detailsQuery);
      if (!detailsResult.Items || detailsResult.Items.length === 0) {
        return res.status(404).json({ message: "Student not found" });
      }

      const studentData = detailsResult.Items[0];

      // Query incident records
      const incidentsQuery = new QueryCommand({
        TableName: "Users",
        KeyConditionExpression: "ID = :pk AND begins_with(METADATA, :prefix)",
        ExpressionAttributeValues: {
          ":pk": `Student::${username}`,
          ":prefix": "Incident::",
        },
      });

      const incidentsResult = await ddbDocClient.send(incidentsQuery);
      const incidents = incidentsResult.Items ?? [];

      // Return combined data
      return res.status(200).json({
        cognito: { username, email, firstName, lastName, groups },
        dynamo: studentData,
        incidents,
      });
    } catch (err: any) {
      console.error(" Error in getStudentProfile:", err);
      HttpError.isHttpError(err)
        ? res.status(err.status).json({ message: err.message })
        : res.status(500).json({
            message: err.message || "Unknown error",
            error: err.name || "ServerError",
          });
    }
  };
}
