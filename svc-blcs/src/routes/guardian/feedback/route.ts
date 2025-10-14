/* eslint-disable @typescript-eslint/no-unsafe-assignment */
// src/guardian/feedback/route.ts
import express from "express";
import { saveFeedback, getAllFeedback } from "./service.ts";
import type { Feedback } from "../../../models/guardian/feedback/model.ts";

const { Router } = express;

export default class FeedbackRouter {
	readonly routes: express.Router;

	constructor() {
		this.routes = Router();
		this.routes.post("/feedback", this.postFeedback);
		this.routes.get("/feedback", this.getFeedback);
	}

	postFeedback = async (req: express.Request, res: express.Response) => {
		try {
			const feedback: Feedback = req.body;
			const saved = await saveFeedback(feedback);
			return res.status(201).json({ message: "Feedback saved", data: saved });
		} catch (err: unknown) {
			console.error(err);
			const message =
				err instanceof Error ? err.message : "Failed to save feedback";
			return res.status(500).json({ message });
		}
	};

	getFeedback = async (req: express.Request, res: express.Response) => {
		try {
			const allFeedback = await getAllFeedback();
			return res
				.status(200)
				.json({ message: "Feedback retrieved", data: allFeedback });
		} catch (err: unknown) {
			console.error(err);
			const message =
				err instanceof Error ? err.message : "Failed to fetch feedback";
			return res.status(500).json({ message });
		}
	};
}
