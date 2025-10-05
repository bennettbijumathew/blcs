import express from "express";
import { ddbDocClient } from "../../../../utils/dynamoClient.ts";
import { PutCommand } from "@aws-sdk/lib-dynamodb";
import HttpError from "http-errors";
import { CognitoIdentityProviderClient, AdminCreateUserCommand, AdminAddUserToGroupCommand } from "@aws-sdk/client-cognito-identity-provider";
import 'dotenv/config'

const { Router } = express;

interface Guardian {
    guardianId: string;
    firstName: string;
    lastName: string;
    tempPassword: string;
    dateOfBirth: string;
    address: string;
    phoneNumber: string;
    children?: Children[]
}


interface Children {
    studentId: string;
}

interface FormBody extends Student {
    conditionName?: string | string[];
    conditionPlan?: string | string[];
}

export default class GuardianCreateRouter {
    readonly routes: express.Router;
    private cognitoClient: CognitoIdentityProviderClient;

    constructor() {
        this.routes = Router();
        this.routes.post("/guardians/create", this.postStudent);

        this.cognitoClient = new CognitoIdentityProviderClient({
            region: process.env.AWS_REGION ?? "",
        });
    }

    postStudent = async (req: express.Request, res: express.Response) => {
        try {
            const rawBody = req.body as FormBody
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

            await this.cognitoClient.send(new AdminCreateUserCommand({
                UserPoolId: process.env.userPoolId ?? "",
                Username: studentId,
                TemporaryPassword: tempPassword,
                MessageAction: "SUPPRESS"
            }))

            await this.cognitoClient.send(new AdminAddUserToGroupCommand({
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
                    birthDate: dateOfBirth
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

            res.redirect(302, 'http://localhost:3001/admin/students/');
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
