import HttpError from "http-errors";
import express from "express";
import { moodleAPILink } from "../../../utils/moodle.ts";
import { CognitoJwtVerifier } from "aws-jwt-verify";

const { Router } = express;

export default class StudentClassRouter {
    readonly routes: express.Router;

    constructor() {
        this.routes = Router();

        // With the :id, it takes a parameter such as the string 's4'
        this.routes.get("/classes", this.getStudentClasses);
    }

    // Grabs the student's classes from Moodle
    getStudentClasses = async (req: express.Request, res: express.Response) => {
        try {
            const authHeader = req.headers.authorization;
            if (!authHeader || !authHeader.startsWith("Bearer ")) {
                return res.status(401).json({ message: "No Bearer token provided" });
            }
            const token = authHeader.replace("Bearer ", "");

            const verifier = CognitoJwtVerifier.create({
                userPoolId: process.env.userPoolId ?? "",
                tokenUse: "id",
                clientId: process.env.userPoolClientId ?? "",
            });

            const payload = await verifier.verify(token);
            const studentID = payload["cognito:username"];
            const moodleURL = `${moodleAPILink}&wsfunction=core_enrol_get_users_courses&userid=${studentID}`;

            const response = await fetch(moodleURL);
            
            const result = await response.json()

            res.status(200).send(result);
        } 
        
        catch (err) {
            HttpError.isHttpError(err)
                ? res.status(err.status).send({ message: err.message })
                : res.status(500).send({ message: "Unknown error" });
        }
    };
}
