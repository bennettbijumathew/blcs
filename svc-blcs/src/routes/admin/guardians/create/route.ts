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
    children?: { studentId: string }[];
}

export default class GuardianCreateRouter {
    readonly routes: express.Router;
    private cognitoClient: CognitoIdentityProviderClient;

    constructor() {
        this.routes = Router();
        this.routes.post("/guardians/create", this.postGuardian);

        this.cognitoClient = new CognitoIdentityProviderClient({
            region: process.env.AWS_REGION ?? "",
        });
    }

    postGuardian = async (req: express.Request, res: express.Response) => {
        try {
            const { guardianId, firstName, lastName, tempPassword, dateOfBirth, /*address,*/ phoneNumber } = req.body as Guardian;
            let children: { studentId: string }[] = [];

            if (Array.isArray(req.body.children)) {
                children = req.body.children.map((id) => ({ studentId: id.trim() }));
            } else if (req.body.children) {
                children = [{ studentId: req.body.children.trim() }];
            }

            await this.cognitoClient.send(new AdminCreateUserCommand({
                UserPoolId: process.env.userPoolId ?? "",
                Username: guardianId,
                TemporaryPassword: tempPassword,
                MessageAction: "SUPPRESS",
            }));

            await this.cognitoClient.send(new AdminAddUserToGroupCommand({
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
                    //address
                }
            })
            await ddbDocClient.send(guardianDetailsCommand);

            if (children.length > 0) {
                for (const child of children) {
                    const childAddCommand = new PutCommand({
                        TableName: "Users",
                        Item: {
                            ID: `Guardian::${guardianId}`,
                            METADATA: child.studentId,
                        }
                    })
                    await ddbDocClient.send(childAddCommand);
                }
            }

            res.redirect(302, 'http://localhost:3001/admin/guardians/');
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
