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

interface Guardian {
    guardianId: string;
    firstName: string;
    lastName: string;
    tempPassword: string;
    dateOfBirth: string;
    address: string;
    phoneNumber: string;
    email: string;
}

type GuardianFormBody = Record<string, unknown> & Guardian;
export default class GuardianCreateRouter {
    readonly routes: express.Router;

    constructor() {
        this.routes = Router();
        const upload = multer();
        this.routes.post("/guardians/create", upload.none(), this.postGuardian);
    }

    postGuardian = async (req: express.Request, res: express.Response) => {
        try {
            const rawBody = req.body as GuardianFormBody;
            const { guardianId, firstName, lastName, tempPassword, dateOfBirth, /*address,*/ phoneNumber, email } = rawBody
            const childrenStudentIds: string[] = [];

            for (const key in rawBody) {
                if (key.startsWith('childId_')) {
                    const studentId = rawBody[key];
                    
                    if (typeof studentId === 'string' && studentId.trim().length > 0) {
                        childrenStudentIds.push(studentId.trim());
                    }
                }
            }

            await cognitoClient.send(new AdminCreateUserCommand({
                UserPoolId: process.env.userPoolId ?? "",
                Username: guardianId,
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
                Username: guardianId,
                GroupName: "guardian",
            }));

            const guardianDetailsCommand = new PutCommand({
                TableName: "Users",
                Item: {
                    ID: `Guardian::${guardianId}`,
                    METADATA: "Details",
                    firstName,
                    lastName,
                    birthDate: dateOfBirth,
                    phoneNumber,
                    email,
                    //address
                }
            })
            await ddbDocClient.send(guardianDetailsCommand);

            if (childrenStudentIds.length > 0) {
                for (const studentId of childrenStudentIds) {
                    const childAddToGuardianCommand = new PutCommand({
                        TableName: "Users",
                        Item: {
                            ID: `Guardian::${guardianId}`,
                            METADATA: `Student::${studentId}`
                        }
                    })
                    await ddbDocClient.send(childAddToGuardianCommand);

                    const guardianAddtoChildCommand = new PutCommand({
                        TableName: "Users",
                        Item: {
                            ID: `Student::${studentId}`,
                            METADATA: `Guardian::${guardianId}`
                        }
                    })
                    await ddbDocClient.send(guardianAddtoChildCommand);
                }
            }

            res.status(201).json({ message: "Guardian created successfully" });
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
