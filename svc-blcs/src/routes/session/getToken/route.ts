import express from "express";
import 'dotenv/config'
import cors from "cors";
import cookieParser from "cookie-parser"
import { CognitoJwtVerifier } from "aws-jwt-verify";
import { moodleAPILink } from "../../../utils/moodle.ts";
import { ddbDocClient } from "../../../utils/dynamoClient.ts";
import { PutCommand, UpdateCommand } from "@aws-sdk/lib-dynamodb";

const { Router } = express;
const websiteLink = process.env.WEBSITE_LINK || "";

export default class SessionRouter {
    readonly routes: express.Router;

    constructor() {
        this.routes = Router();

        this.routes.use(cookieParser());

        this.routes.use(cors({
            origin: [
                "http://localhost:3001",
                "https://vnncacowuakelx5vehzumlfhki0jrelc.lambda-url.ap-southeast-2.on.aws"
            ],
            origin: websiteLink,
            credentials: true,
            methods: ["POST", "GET"],
            allowedHeaders: ["Content-Type", "Authorization"]
        }));

        this.routes.post("/getToken", this.setToken);
        this.routes.post("/getMoodleId", this.setMoodleId);
        this.routes.get("/getUserDetails", this.getUserDetails);
    }

    setToken = (req: express.Request, res: express.Response) => {
        try {
            const header = req.headers.authorization;
            if (!header) return res.status(400).json({ message: "No token provided" });

            // Clears any existing moodleId cookie.
            res.clearCookie("cognitoIdToken")

            const token = header.replace("Bearer ", "");
            res.cookie("cognitoIdToken", token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "lax",
                maxAge: 60 * 60 * 1000,
                path: "/"
            })
            console.log("Token saved in cookie");
            return res.json({ ok: true });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ message: "Internal server error" });
        }
    };

    setMoodleId = async (req: express.Request, res: express.Response) => {
        try {
            const header = req.headers.authorization;
                
            // Returns an error message for a missing token. 
            if (!header) { 
                return res.status(400).json({ message: "No token provided" });
            }

            // Clears any existing moodleId cookie.
            res.clearCookie("moodleId")

            const token = header.replace("Bearer ", "");

            // Using the working token, the token is verfied.
            const verifier = CognitoJwtVerifier.create({
                userPoolId: process.env.userPoolId ?? "",
                tokenUse: "id",
                clientId: process.env.userPoolClientId ?? "",
            });

            // On verification of the token, the user's id is grabbed from Cognito.
            const payload = await verifier.verify(token);

            // If the users' current group is guardian, the cookie is cleared and an error message is sent. 
            // Guardian's don't have access to Moodle.
            if (payload["cognito:groups"]?.includes("guardian") == true || payload["cognito:groups"]?.includes("admin") == true) {
                return res.status(400).json({ message: "Incorrect User Group" });
            }

            // Using the cognito user id, the user's moodle id is fetched using the cognito user id.
            const userId = payload["sub"];
            const moodleURL = `${moodleAPILink}&wsfunction=core_user_get_users_by_field&field=idnumber&values[0]=${userId}`
            const response = await fetch(moodleURL);
            const result = await response.json()

            if (result.length == 0) {
                return res.status(400).json({ message: "Could not get the Moodle ID of the user" });
            }

            // Grabbing the moodle id, and putting it into a cookie called "moodleId"
            res.cookie("moodleId", result[0].id, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "lax",
                maxAge: 60 * 60 * 1000,
                path: "/"
            });

            console.log("User's Moodle Id saved as cookie");

            let username = ""

            // This part saves the teacher's Moodle Id into DynamoDB for future reference.
            if (payload["cognito:groups"]?.includes("teacher") == true) {
                username = `Teacher::${payload["cognito:username"]}`
            }
            else if (payload["cognito:groups"]?.includes("student") == true) {
                username = `Student::${payload["cognito:username"]}`
            }

            try {
                const addMoodleIdCommand = new UpdateCommand({
                    TableName: "Users",
                    Key: { 
                        ID: username, 
                        METADATA: "Details" 
                    },
                    UpdateExpression: "SET moodleId = :m",
                    ConditionExpression: "attribute_not_exists(moodleId) AND ID = :username", 
                    ExpressionAttributeValues: { 
                        ":m": result[0].id, 
                        ":username": username
                    },
                });

                await ddbDocClient.send(addMoodleIdCommand);
            }
            catch (err: any) {
                if (err?.name === "ConditionalCheckFailedException") {
                    console.log("Teacher already has a moodleId — skipping update");
                } 
            }

            console.log("Teacher's Moodle Id saved to DynamoDB");

            // Returns an okay status for the response
            return res.json({ ok: true });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ message: "Internal server error" });
        }
    };

    getUserDetails = async (req: express.Request, res: express.Response) => {
        try {
            const header = req.headers.authorization;
                
            // Returns an error message for a missing token. 
            if (!header) { 
                return res.status(400).json({ message: "No token provided" });
            }

            const token = header.replace("Bearer ", "");

            // Using the working token, the token is verfied.
            const verifier = CognitoJwtVerifier.create({
                userPoolId: process.env.userPoolId ?? "",
                tokenUse: "id",
                clientId: process.env.userPoolClientId ?? "",
            });

            // On verification of the token, the user's id is grabbed from Cognito.
            const payload = await verifier.verify(token);

            return res.status(200).send({
                username: payload["cognito:username"],
                firstName: payload["given_name"],
                lastName: payload["family_name"],
            })
        }
        catch (err) {
            console.error(err);
            return res.status(500).json({ message: "Internal server error" });
        }
    }
}
