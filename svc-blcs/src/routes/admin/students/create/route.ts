import express from "express";
import { ddbDocClient } from "../../../../utils/dynamoClient.ts";
import { cognitoClient } from "../../../../utils/cognitoClient.ts";
import { PutCommand } from "@aws-sdk/lib-dynamodb";
import HttpError from "http-errors";
import { AdminCreateUserCommand, AdminAddUserToGroupCommand } from "@aws-sdk/client-cognito-identity-provider";
import 'dotenv/config'
import dayjs from "dayjs";
import multer from "multer";

const { Router } = express;
const websiteLink = process.env.WEBSITE_LINK || "";

interface Student {
    studentId: string;
    firstName: string;
    lastName: string;
    tempPassword: string;
    dateOfBirth?: string;
    conditions?: Condition[];
}

interface Condition {
    name: string;
    plan: string;
}

interface FormBody extends Student {
    conditionName?: string | string[];
    conditionPlan?: string | string[];
}

export default class StudentCreateRouter {
    readonly routes: express.Router;

    constructor() {
        this.routes = Router();
        const upload = multer();
        this.routes.post("/students/create", upload.none(), this.postStudent);
    }

    postStudent = async (req: express.Request, res: express.Response) => {
        try {
            const rawBody = req.body as Record<string, unknown> & FormBody;
            const { studentId, firstName, lastName, tempPassword, dateOfBirth } = rawBody;

            const conditionNames = Array.isArray(rawBody.conditionName) 
                ? rawBody.conditionName 
                : (rawBody.conditionName ? [rawBody.conditionName] : []);
                
            const conditionPlans = Array.isArray(rawBody.conditionPlan) 
                ? rawBody.conditionPlan 
                : (rawBody.conditionPlan ? [rawBody.conditionPlan] : []);

            const conditions: Condition[] = [];
            const count = Math.min(conditionNames.length, conditionPlans.length);

            for (let i = 0; i < count; i++) {
                const name = conditionNames[i]?.trim();
                const plan = conditionPlans[i]?.trim();

                if (name && plan) {
                    conditions.push({ name, plan });
                }
            }

            const guardians: string[] = [];

            for (const key in rawBody) {
                if (key.startsWith('guardianId_')) {
                    const guardianId = rawBody[key];
                    
                    if (typeof guardianId === 'string' && guardianId.trim().length > 0) {
                        guardians.push(guardianId.trim());
                    }
                }
            }
                        
            await cognitoClient.send(new AdminCreateUserCommand({
                UserPoolId: process.env.userPoolId ?? "",
                Username: studentId,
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
                    }
                ],
            }))

            await cognitoClient.send(new AdminAddUserToGroupCommand({
                UserPoolId: process.env.userPoolId ?? "",
                Username: studentId,
                GroupName: "student"
            }))

            const studentDetailsCommand = new PutCommand({
                TableName: "Users",
                Item: {
                    ID: `Student::${studentId}`,
                    METADATA: "Details",
                    firstName,
                    lastName,
                    birthDate: dayjs(dateOfBirth).unix(),
                }
            })
            await ddbDocClient.send(studentDetailsCommand);

            if (conditions.length > 0) {
                for (let i = 0; i < conditions.length; i++) {
                    const condition = conditions[i];

                    const studentConditionsCommand = new PutCommand({
                        TableName: "Users",
                        Item: {
                            ID: `Student::${studentId}`,
                            METADATA: `Condition::${String(i + 1)}`,
                            conditions: condition.name,
                            planOfAction: condition.plan
                        }
                    })
                    await ddbDocClient.send(studentConditionsCommand);
                }
            }

            for (const guardianId of guardians) {
                if (!guardianId) continue; 
                
                const childAddToGuardianCommand = new PutCommand({
                    TableName: "Users",
                    Item: {
                        ID: `Guardian::${guardianId}`,
                        METADATA: `Student::${studentId}`
                    }
                })
                await ddbDocClient.send(childAddToGuardianCommand);

                const guardianAddCommand = new PutCommand({
                    TableName: "Users",
                    Item: {
                        ID: `Student::${studentId}`,
                        METADATA: `Guardian::${guardianId}`
                    }
                });
                await ddbDocClient.send(guardianAddCommand);
            }

            res.status(201).json({ message: "Student created successfully" });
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
