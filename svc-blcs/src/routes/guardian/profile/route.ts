import express from "express";
import { CognitoJwtVerifier } from "aws-jwt-verify";
import { ddbDocClient } from "../../../utils/dynamoClient.ts";
import { QueryCommand } from "@aws-sdk/lib-dynamodb";
import HttpError from "http-errors";

const { Router } = express;

export default class GuardianProfileRouter {
  readonly routes: express.Router;

  constructor() {
    this.routes = Router();
    this.routes.get("/profile", this.getGuardianProfile);
  }

  getGuardianProfile = async (req: express.Request, res: express.Response) => {
    try {
      console.log(" GET /guardain/profile received");

      // Validate Authorization header
      const authHeader = req.headers.authorization;
      if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ message: "No Bearer token provided" });
      }

      const token = authHeader.replace("Bearer ", "").trim();

      // Verify JWT token from Cognito
      const verifier = CognitoJwtVerifier.create({
        userPoolId: process.env.userPoolId ?? "",
        tokenUse: "id",
        clientId: process.env.userPoolClientId ?? "",
      });

      const payload = await verifier.verify(token);
      console.log("Token verified successfully");

      // Extract Cognito user info
      const username =
        payload["cognito:username"] ||
        payload["username"] ||
        payload["sub"];
      const email = payload["email"];
      const firstName = payload["given_name"];
      const lastName = payload["family_name"];
      const groups = payload["cognito:groups"] ?? [];

      // Fetch guardian details from DynamoDB
      const detailsQuery = new QueryCommand({
        TableName: "Users",
        KeyConditionExpression: "ID = :pk AND METADATA = :sk",
        ExpressionAttributeValues: {
          ":pk": `Guardian::${username}`,
          ":sk": "Details",
        },
      });

      const detailsResult = await ddbDocClient.send(detailsQuery);

      if (!detailsResult.Items || detailsResult.Items.length === 0) {
        console.log("❌ Guardian not found:", `Guardian::${username}`);
        return res.status(404).json({ message: "Guardian not found" });
      }

      const guardianData = detailsResult.Items[0];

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

      //  Return profile data
      return res.status(200).json({
        cognito: { username, email, firstName, lastName, groups },
        dynamo: guardianData,
        students: students
      });
    } catch (err: any) {
      console.error("❌ Error in getGuardianProfile:", err);
      HttpError.isHttpError(err)
        ? res.status(err.status).json({ message: err.message })
        : res.status(500).json({
            message: err.message || "Unknown error",
            error: err.name || "ServerError",
          });
    }
  };
}
