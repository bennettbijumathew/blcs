import express from "express";
import { ddbDocClient } from "../../../../utils/dynamoClient.ts";
import { PutCommand } from "@aws-sdk/lib-dynamodb";
import HttpError from "http-errors";
import { AdminCreateUserCommand, AdminAddUserToGroupCommand } from "@aws-sdk/client-cognito-identity-provider";
import 'dotenv/config'
import { cognitoClient } from "../../../../utils/cognitoClient.ts";
import multer from "multer";

const { Router } = express;
const websiteLink = process.env.WEBSITE_LINK || "";

interface Teacher {
    teacherId: string;
    firstName: string;
    lastName: string;
    tempPassword: string;
    dateOfBirth: string;
    address: string;
    phoneNumber: string;
    email: string;
}

export default class TeacherCreateRouter {
    readonly routes: express.Router;

    constructor() {
        this.routes = Router();
        const upload = multer();
        this.routes.post("/teachers/create", upload.none(), this.postTeacher);
    }

    postTeacher = async (req: express.Request, res: express.Response) => {
        try {
            const { teacherId, firstName, lastName, tempPassword, dateOfBirth, /*address,*/ phoneNumber, email } = req.body as Teacher;

            await cognitoClient.send(new AdminCreateUserCommand({
                UserPoolId: process.env.userPoolId ?? "",
                Username: teacherId,
                TemporaryPassword: tempPassword,
                MessageAction: "SUPPRESS",
                UserAttributes: [
                    {
                        Name: "family_name", 
                        Value: lastName,
                    },
                    {
                        Name: "given_name", 
                        Value: firstName,
                    },
                    {
                        Name: "email", 
                        Value: email,
                    }
                ],
            }));

            await cognitoClient.send(new AdminAddUserToGroupCommand({
                UserPoolId: process.env.userPoolId ?? "",
                Username: teacherId,
                GroupName: "teacher",
            }));

            const teacherDetailsCommand = new PutCommand({
                TableName: "Users",
                Item: {
                    ID: `Teacher::${teacherId}`,
                    METADATA: "Details",
                    firstName,
                    lastName,
                    birthDate: dateOfBirth,
                    phoneNumber,
                    email,
                    //address
                }
            })
            await ddbDocClient.send(teacherDetailsCommand);

            res.status(201).json({ message: "Teacher created successfully" });
            return;

        } catch (err: unknown) {
            if (HttpError.isHttpError(err)) {
                return res.status(err.status).send({ message: err.message });
            }
            if (err instanceof Error) {
                return res.status(500).send({ message: err.message });
            }
            return res.status(500).send({ message: "Unknown Error" });
        }
    };
}
