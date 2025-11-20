// import { PutCommand, QueryCommand } from '@aws-sdk/lib-dynamodb';
// import { ddbDocClient } from "../../../../utils/dynamoClient.ts";
// import { CognitoJwtVerifier } from "aws-jwt-verify";
// import HttpError from "http-errors";
// import express from "express";
// import 'dotenv/config'
// import { GetUserCommand, ListUsersCommand } from '@aws-sdk/client-cognito-identity-provider';
// import { cognitoClient } from '../../../../utils/cognitoClient.ts';

// const { Router } = express;

// export default class TeacherClassStudentsRouter {
//     readonly routes: express.Router;

//     constructor() {
//         this.routes = Router();

//         this.routes.get("/classes/:studentUsername/details", this.getStudentDetails);
//         this.routes.get("/classes/:studentUsername/incidents", this.getStudentIncidents);
//         this.routes.post("/classes/postBehaviour", this.postStudentIncident);
//     }

//     // This function gets the students name and behaviour stored from DynamoDB
//     getStudentDetails = async (req: express.Request, res: express.Response) => {
//         try {
//             let userDetails = null
//             let userIncidents = []
//             let userConditions = []
//             let userGuardians = []

//             // This references the cognito username
//             const studentSubId = req.params.studentUsername;

//             // This gets the username through the sub id
//             const getUserInfo = new ListUsersCommand({
//                 UserPoolId: process.env.userPoolId,
//                 Filter: `sub = "${studentSubId}"`,
//                 Limit: 1
//             })

//             const userInfoResult = await cognitoClient.send(getUserInfo)

//             if (userInfoResult.Users === undefined || userInfoResult == undefined) {
//                 return res.status(400).send({ error: "Could not find the user" });
//             }

//             const studentUsername = userInfoResult.Users[0].Username

//             // Gets all records for the user with the sort key beginning with the "Incident::" string
//             const getBehaviourCommand = new QueryCommand({
//                 TableName: "Users",
//                 KeyConditionExpression: "ID = :pkValue",
//                 ExpressionAttributeValues: {
//                     ":pkValue": `Student::${studentUsername}`,
//                 }
//             })

//             const dbResult = await ddbDocClient.send(getBehaviourCommand)

//             if (dbResult.Items === undefined || dbResult == undefined) {
//                 return res.status(400).send({ error: "Could not find any incidents of the given user" });
//             }

//             // Loops through every row that is received from the database fetch.
//             for (const row of dbResult.Items) {
//                 // Sets the user details to a variable.
//                 if (row.METADATA == "Details") {
//                     userDetails = {
//                         username: row.ID.replace("Student::", ""),
//                         firstName: row.firstName,
//                         lastName: row.lastName,
//                         moodleId: row.moodleId,
//                         birthDate: row.birthDate
//                     }
//                 }

//                 // Pushes a new incident into the user's incidents array.
//                 else if (row.METADATA.includes("Incident::")) {
//                     userIncidents.push({
//                         date: row.incidentDate,
//                         message: row.incidentMessage,
//                         type: row.incidentType,
//                         reporter: row.reporterName === undefined ? "" : row.reporterName
//                     })
//                 }

//                 // Pushes a new condition into the users condition array.
//                 else if (row.METADATA.includes("Condition::")) {
//                     userConditions.push({
//                         condition: row.conditions,
//                         planOfAction: row.planOfAction
//                     })
//                 }

//                 // Pushes a new guardian into the user's guardian array through the getGuardian function.
//                 else if (row.METADATA.includes("Guardian::")) {
//                     const guardian = await this.getGuardian(row.METADATA)

//                     if (guardian != null) {
//                         userGuardians.push(guardian)
//                     }
//                 }
//             }

//             // If the user details are not filled in, that means that the rest of the data is not properly avaliable.
//             if (userDetails == null) {
//                 return res.status(400).send({ error: "Could not find any details of the given user" });
//             }

//             // Sends the data in a formatted manner.
//             res.status(200).send({
//                 details: userDetails,
//                 incidents: userIncidents,
//                 conditions: userConditions,
//                 guardians: userGuardians
//             });
//         }
//         catch (err) {
//             HttpError.isHttpError(err)
//                 ? res.status(err.status).send({ error: err.message })
//                 : res.status(500).send({ error: "Unknown error" });
//         }
//     }

//     // This function gets all of the student's incidents and name
//     getStudentIncidents = async (req: express.Request, res: express.Response) => {
//         try {
//             let userDetails = null;
//             let userIncidents = [];

//             // This references the cognito username
//             const studentSubId = req.params.studentUsername;

//             // This gets the username through the sub id
//             const getUserInfo = new ListUsersCommand({
//                 UserPoolId: process.env.userPoolId,
//                 Filter: `sub = "${studentSubId}"`,
//                 Limit: 1
//             })

//             const userInfoResult = await cognitoClient.send(getUserInfo)

//             if (userInfoResult.Users === undefined || userInfoResult == undefined) {
//                 return res.status(400).send({ error: "Could not find the user" });
//             }

//             const studentUsername = userInfoResult.Users[0].Username

//             // Gets all records that related to the given users' name and behaviours
//             const getBehaviourCommand = new QueryCommand({
//                 TableName: "Users",
//                 ProjectionExpression: "incidentMessage, incidentDate, incidentType, firstName, lastName, reporter, reporterName",
//                 KeyConditionExpression: "ID = :pkValue",
//                 ExpressionAttributeValues: {
//                     ":pkValue": `Student::${studentUsername}`,
//                 }
//             })

//             const dbResult = await ddbDocClient.send(getBehaviourCommand)

//             // If there are no items from DynamoDB, return an error message
//             if (dbResult.Items === undefined || dbResult == undefined) {
//                 return res.status(400).send({ error: "Could not find any incidents of the given user" });
//             }

//             // Loops through each row that is received from DynamoDB
//             for (const row of dbResult.Items) {
//                 // If firstname and lastname exist, set user details as those names
//                 if (row.firstName != undefined && row.lastName != undefined) {
//                     userDetails = {
//                         username: `Student::${studentUsername}`,
//                         firstName: row.firstName,
//                         lastName: row.lastName,
//                     }
//                 }

//                 // Adds a new incident if the incident fields exist.
//                 else if (row.incidentMessage != undefined && row.incidentType != undefined && row.incidentType != undefined && row.reporter != undefined) {
//                     userIncidents.push({
//                         date: row.incidentDate,
//                         message: row.incidentMessage,
//                         type: row.incidentType,
//                         reporter: row.reporterName === undefined ? "" : row.reporterName
//                     })
//                 }
//             }

//             // If the user details are not filled in, that means that the rest of the data is not properly avaliable.
//             if (userDetails == null) {
//                 return res.status(400).send({ error: "Could not find any details of the given user" });
//             }

//             // Sends an object of details and incidents to the website.
//             res.status(200).send({
//                 details: userDetails,
//                 incidents: userIncidents
//             })
//         }
//         catch (err) {
//             HttpError.isHttpError(err)
//                 ? res.status(err.status).send({ error: err.message })
//                 : res.status(500).send({ error: "Unknown error" });
//         }
//     }

//     // This functions adds a new incident related to the student
//     postStudentIncident = async (req: express.Request, res: express.Response) => {
//         try {
//             const incidentID = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15) + Date.now().toString(36)
//             const { id, date, message, type } = req.body
//             const authHeader = req.headers.authorization;

//             // Returns an error for empty title or contents in the request body
//             if (id.trim() == "" || message.trim() == "" || type.trim() == "") {
//                 return res.status(401).json({ error: "Correct content is not provided" });
//             }

//             // Returns error message for when no token is provided
//             if (!authHeader || !authHeader.startsWith("Bearer ")) {
//                 return res.status(401).json({ error: "User details are not provided, log out and retry." });
//             }

//             // Verifys the given token and is then used to fetch the current user's name and id.
//             const token = authHeader.replace("Bearer ", "");

//             const verifier = CognitoJwtVerifier.create({
//                 userPoolId: process.env.userPoolId ?? "",
//                 tokenUse: "id",
//                 clientId: process.env.userPoolClientId ?? "",
//             });

//             const payload = await verifier.verify(token);

//             // This gets the username through the sub id
//             const getUserInfo = new ListUsersCommand({
//                 UserPoolId: process.env.userPoolId,
//                 Filter: `sub = "${id}"`,
//                 Limit: 1
//             })

//             const userInfoResult = await cognitoClient.send(getUserInfo)

//             if (userInfoResult.Users === undefined || userInfoResult == undefined) {
//                 return res.status(400).send({ error: "Could not find the user" });
//             }

//             const studentUsername = userInfoResult.Users[0].Username

//             // Create a command to create new annonucement to the database with the acquired details
//             const command = new PutCommand({
//                 TableName: "Users",
//                 Item: {
//                     ID: `Student::${studentUsername}`,
//                     METADATA: `Incident::${incidentID}`,
//                     incidentDate: date,
//                     incidentMessage: message,
//                     incidentType: type,
//                     reporter: `Teacher::${payload["cognito:username"]}`,
//                     reporterName: `${payload["given_name"]} ${payload["family_name"]}`,
//                 }
//             })

//             // Sends the new command into the client so that the database can be updated
//             await ddbDocClient.send(command)

//             // Sends a sucessful status for the new announcement addition
//             res.status(201).send({ message: "Announcents created successfully" });
//         }
//         catch (err) {
//             HttpError.isHttpError(err)
//             ? res.status(err.status).send({ error: err.message })
//             : res.status(500).send({ error: "Unknown error" });
//         }
//     }

//     // This function is not for a route.
//     // It helps other routes in getting records relating to a guardian from DynamoDB
//     getGuardian = async (guardianUsername: string) => {
//         const getBehaviourCommand = new QueryCommand({
//             TableName: "Users",
//             KeyConditionExpression: "ID = :pkValue AND METADATA = :skValue",
//             ExpressionAttributeValues: {
//                 ":pkValue": guardianUsername,
//                 ":skValue": `Details`
//             },
//             ProjectionExpression: "phoneNumber, lastName, firstName, email"
//         })

//         const dbResult = await ddbDocClient.send(getBehaviourCommand)

//         if (dbResult.Items === undefined || dbResult == undefined) {
//             return null
//         }

//         return dbResult.Items[0];
//     }
// }

import { PutCommand, QueryCommand } from "@aws-sdk/lib-dynamodb";
import { ddbDocClient } from "../../../../utils/dynamoClient.ts";
import { CognitoJwtVerifier } from "aws-jwt-verify";
import HttpError from "http-errors";
import express from "express";
import "dotenv/config";
import {
	GetUserCommand,
	ListUsersCommand,
	AdminListGroupsForUserCommand,
} from "@aws-sdk/client-cognito-identity-provider";
import { cognitoClient } from "../../../../utils/cognitoClient.ts";

const { Router } = express;

export default class TeacherClassStudentsRouter {
	readonly routes: express.Router;

	constructor() {
		this.routes = Router();

		this.routes.get(
			"/classes/:studentUsername/details",
			this.getStudentDetails,
		);
		this.routes.get(
			"/classes/:studentUsername/incidents",
			this.getStudentIncidents,
		);
		this.routes.post("/classes/postBehaviour", this.postStudentIncident);
	}

	// ------------------------------
	// GET STUDENT DETAILS
	// ------------------------------
	getStudentDetails = async (req: express.Request, res: express.Response) => {
		try {
			let userDetails = null;
			let userIncidents = [];
			let userConditions = [];
			let userGuardians = [];

			const studentSubId = req.params.studentUsername;

			const getUserInfo = new ListUsersCommand({
				UserPoolId: process.env.userPoolId,
				Filter: `sub = "${studentSubId}"`,
				Limit: 1,
			});

			const userInfoResult = await cognitoClient.send(getUserInfo);

			if (!userInfoResult.Users || !userInfoResult.Users[0]) {
				return res.status(400).send({ error: "Could not find the user" });
			}

			const studentUsername = userInfoResult.Users[0].Username;

			// --------------------------
			// ENSURE USER IS A STUDENT
			// --------------------------
			const groups = await cognitoClient.send(
				new AdminListGroupsForUserCommand({
					UserPoolId: process.env.userPoolId,
					Username: studentUsername,
				}),
			);

			const isStudent = groups.Groups?.some((g) => g.GroupName === "Students");
			if (!isStudent) {
				return res.status(400).send({ error: "User is not a student" });
			}
			// --------------------------

			// Query all records for this student
			const getBehaviourCommand = new QueryCommand({
				TableName: "Users",
				KeyConditionExpression: "ID = :pkValue",
				ExpressionAttributeValues: {
					":pkValue": `Student::${studentUsername}`,
				},
			});

			const dbResult = await ddbDocClient.send(getBehaviourCommand);

			if (!dbResult.Items) {
				return res
					.status(400)
					.send({ error: "Could not find any incidents of the given user" });
			}

			for (const row of dbResult.Items) {
				if (row.METADATA == "Details") {
					userDetails = {
						username: row.ID.replace("Student::", ""),
						firstName: row.firstName,
						lastName: row.lastName,
						moodleId: row.moodleId,
						birthDate: row.birthDate,
					};
				} else if (row.METADATA.includes("Incident::")) {
					userIncidents.push({
						date: row.incidentDate,
						message: row.incidentMessage,
						type: row.incidentType,
						reporter: row.reporterName ?? "",
					});
				} else if (row.METADATA.includes("Condition::")) {
					userConditions.push({
						condition: row.conditions,
						planOfAction: row.planOfAction,
					});
				} else if (row.METADATA.includes("Guardian::")) {
					const guardian = await this.getGuardian(row.METADATA);
					if (guardian) userGuardians.push(guardian);
				}
			}

			if (!userDetails) {
				return res
					.status(400)
					.send({ error: "Could not find any details of the given user" });
			}

			res.status(200).send({
				details: userDetails,
				incidents: userIncidents,
				conditions: userConditions,
				guardians: userGuardians,
			});
		} catch (err) {
			HttpError.isHttpError(err)
				? res.status(err.status).send({ error: err.message })
				: res.status(500).send({ error: "Unknown error" });
		}
	};

	// ------------------------------
	// GET STUDENT INCIDENTS
	// ------------------------------
	getStudentIncidents = async (req: express.Request, res: express.Response) => {
		try {
			let userDetails = null;
			let userIncidents = [];

			const studentSubId = req.params.studentUsername;

			const getUserInfo = new ListUsersCommand({
				UserPoolId: process.env.userPoolId,
				Filter: `sub = "${studentSubId}"`,
				Limit: 1,
			});

			const userInfoResult = await cognitoClient.send(getUserInfo);

			if (!userInfoResult.Users || !userInfoResult.Users[0]) {
				return res.status(400).send({ error: "Could not find the user" });
			}

			const studentUsername = userInfoResult.Users[0].Username;

			// --------------------------
			// ENSURE USER IS A STUDENT
			// --------------------------
			const groups = await cognitoClient.send(
				new AdminListGroupsForUserCommand({
					UserPoolId: process.env.userPoolId,
					Username: studentUsername,
				}),
			);

			const isStudent = groups.Groups?.some((g) => g.GroupName === "Students");
			if (!isStudent) {
				return res.status(400).send({ error: "User is not a student" });
			}
			// --------------------------

			const getBehaviourCommand = new QueryCommand({
				TableName: "Users",
				ProjectionExpression:
					"incidentMessage, incidentDate, incidentType, firstName, lastName, reporter, reporterName",
				KeyConditionExpression: "ID = :pkValue",
				ExpressionAttributeValues: {
					":pkValue": `Student::${studentUsername}`,
				},
			});

			const dbResult = await ddbDocClient.send(getBehaviourCommand);

			if (!dbResult.Items) {
				return res
					.status(400)
					.send({ error: "Could not find any incidents of the given user" });
			}

			for (const row of dbResult.Items) {
				if (row.firstName && row.lastName) {
					userDetails = {
						username: `Student::${studentUsername}`,
						firstName: row.firstName,
						lastName: row.lastName,
					};
				} else if (
					row.incidentMessage &&
					row.incidentType &&
					row.incidentDate
				) {
					userIncidents.push({
						date: row.incidentDate,
						message: row.incidentMessage,
						type: row.incidentType,
						reporter: row.reporterName ?? "",
					});
				}
			}

			if (!userDetails) {
				return res
					.status(400)
					.send({ error: "Could not find any details of the given user" });
			}

			res.status(200).send({
				details: userDetails,
				incidents: userIncidents,
			});
		} catch (err) {
			HttpError.isHttpError(err)
				? res.status(err.status).send({ error: err.message })
				: res.status(500).send({ error: "Unknown error" });
		}
	};

	// ------------------------------
	// POST STUDENT INCIDENT
	// ------------------------------
	postStudentIncident = async (req: express.Request, res: express.Response) => {
		try {
			const incidentID =
				Math.random().toString(36).substring(2, 15) +
				Math.random().toString(36).substring(2, 15) +
				Date.now().toString(36);

			const { id, date, message, type } = req.body;
			const authHeader = req.headers.authorization;

			if (!id || !message || !type) {
				return res
					.status(401)
					.json({ error: "Correct content is not provided" });
			}

			if (!authHeader || !authHeader.startsWith("Bearer ")) {
				return res
					.status(401)
					.json({ error: "User details are not provided, log out and retry." });
			}

			const token = authHeader.replace("Bearer ", "");

			const verifier = CognitoJwtVerifier.create({
				userPoolId: process.env.userPoolId ?? "",
				tokenUse: "id",
				clientId: process.env.userPoolClientId ?? "",
			});

			const payload = await verifier.verify(token);

			const getUserInfo = new ListUsersCommand({
				UserPoolId: process.env.userPoolId,
				Filter: `sub = "${id}"`,
				Limit: 1,
			});

			const userInfoResult = await cognitoClient.send(getUserInfo);

			if (!userInfoResult.Users || !userInfoResult.Users[0]) {
				return res.status(400).send({ error: "Could not find the user" });
			}

			const studentUsername = userInfoResult.Users[0].Username;

			const command = new PutCommand({
				TableName: "Users",
				Item: {
					ID: `Student::${studentUsername}`,
					METADATA: `Incident::${incidentID}`,
					incidentDate: date,
					incidentMessage: message,
					incidentType: type,
					reporter: `Teacher::${payload["cognito:username"]}`,
					reporterName: `${payload["given_name"]} ${payload["family_name"]}`,
				},
			});

			await ddbDocClient.send(command);

			res.status(201).send({ message: "Incident created successfully" });
		} catch (err) {
			HttpError.isHttpError(err)
				? res.status(err.status).send({ error: err.message })
				: res.status(500).send({ error: "Unknown error" });
		}
	};

	// ------------------------------
	// FETCH GUARDIAN DETAILS (internal)
	// ------------------------------
	getGuardian = async (guardianUsername: string) => {
		const getBehaviourCommand = new QueryCommand({
			TableName: "Users",
			KeyConditionExpression: "ID = :pkValue AND METADATA = :skValue",
			ExpressionAttributeValues: {
				":pkValue": guardianUsername,
				":skValue": `Details`,
			},
			ProjectionExpression: "phoneNumber, lastName, firstName, email",
		});

		const dbResult = await ddbDocClient.send(getBehaviourCommand);

		if (!dbResult.Items) return null;

		return dbResult.Items[0];
	};
}