/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-argument */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
// src/pages/api/feedback.ts
import type { NextApiRequest, NextApiResponse } from "next";
import { saveFeedback } from "../../guardian/feedback/feedbackService.ts";
import { v4 as uuidv4 } from "uuid";

export default async function handler(
	req: NextApiRequest,
	res: NextApiResponse,
) {
	if (req.method === "POST") {
		try {
			const feedback = { ...req.body, id: uuidv4() };
			await saveFeedback(feedback);
			res.status(201).json({ message: "Feedback saved", data: feedback });
		} catch (err) {
			console.error(err);
			const message =
				err instanceof Error ? err.message : "Failed to save feedback";
			res.status(500).json({ message });
		}
	} else {
		res.status(405).json({ message: "Method not allowed" });
	}
}
