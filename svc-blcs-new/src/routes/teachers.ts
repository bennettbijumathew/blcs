/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unused-expressions */
import 'dotenv/config';
import HttpError from "http-errors";
import express from "express";
import { getClassListFromMoodle } from "../services/moodle.ts";

const { Router } = express;

export default class TeachersRouter {
	readonly routes: express.Router;

	constructor() {
		this.routes = Router();
		this.routes.get("/teachers", this.getTeachers);
		this.routes.get("/teacher/:id/classes", this.getClassList);
	}

	getTeachers = (req: express.Request, res: express.Response) => {
		try {
            console.log('Request', req)
			
			res.status(200).send({ message: "Returning all teachers" });
		} catch (err) {

			HttpError.isHttpError(err)
				? res.status(err.status).send({ message: err.message })
				: res.status(500).send({ message: "Unknown error" });
		}
	};

	getClassList = async (req: express.Request, res: express.Response) => {
		try {
			let studentID = parseInt(req.params.id);
			let results = await getClassListFromMoodle(studentID); 
			
			res.status(200).send(JSON.stringify(results));
		} 
		
		catch (err) {
			HttpError.isHttpError(err)
				? res.status(err.status).send({ message: err.message })
				: res.status(500).send({ message: "Unknown error" });
		}
	}
}
