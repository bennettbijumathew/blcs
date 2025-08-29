/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unused-expressions */
import { Router, Request, Response } from "express";
import HttpError from "http-errors";

export default class HelloRouter {
	readonly routes: Router;

	constructor() {
		this.routes = Router();
		this.routes.get("/hello", this.getTemplates);
	}

	getTemplates =  (req: Request, res: Response) => {

		try {
            console.log('Request', req)

			res.status(200).send({ message: "Hello from the server!" });
		} catch (err) {

			HttpError.isHttpError(err)
				? res.status(err.status).send({ message: err.message })
				: res.status(500).send({ message: "Unknown error" });
		}
	};
}
