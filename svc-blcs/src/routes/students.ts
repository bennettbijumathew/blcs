import HttpError from "http-errors";
import express from "express";

const { Router } = express;

export default class StudentsRouter {
	readonly routes: express.Router;

	constructor() {
		this.routes = Router();
		this.routes.get("/students", this.getStudents);
	}

	getStudents =  (req: express.Request, res: express.Response) => {
		try {
			res.status(200).send({ message: "Returning all students" });
		} 
		
		catch (err) {
			if (HttpError.isHttpError(err)) {
				res.status(err.status).send({ message: err.message });
			}

			else {
				res.status(500).send({ message: "Unknown error" });
			}
		}
	};
}
