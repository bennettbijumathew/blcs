import express from "express";
import { ddbDocClient } from "../../../../utils/dynamoClient.ts";
import { PutCommand } from "@aws-sdk/lib-dynamodb";
import HttpError from "http-errors";
import { CognitoIdentityProviderClient, AdminCreateUserCommand, AdminAddUserToGroupCommand } from "@aws-sdk/client-cognito-identity-provider";
import 'dotenv/config'

const { Router } = express;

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
    private cognitoClient: CognitoIdentityProviderClient;

    constructor() {
        this.routes = Router();
        this.routes.post("/teachers/create", this.postTeacher);

        this.cognitoClient = new CognitoIdentityProviderClient({
            region: process.env.AWS_REGION ?? "",
        });
    }

    postTeacher = async (req: express.Request, res: express.Response) => {
        try {
            const { teacherId, firstName, lastName, tempPassword, dateOfBirth, /*address,*/ phoneNumber, email } = req.body as Teacher;

            await this.cognitoClient.send(new AdminCreateUserCommand({
                UserPoolId: process.env.userPoolId ?? "",
                Username: teacherId,
                TemporaryPassword: tempPassword,
                MessageAction: "SUPPRESS",
            }));

            await this.cognitoClient.send(new AdminAddUserToGroupCommand({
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

            res.redirect(302, 'http://localhost:3001/admin/teachers/');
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
