// src/guardian/feedback/model.ts
export interface Feedback {
	id?: string; // optional, auto-generated
	createdAt?: string; // auto-generated timestamp
	satisfaction: string; // e.g., "Very Satisfied"
	progress: string; // e.g., "Yes" or "No"
	q0: string;
	q1: string;
	q2: string;
	q3: string;
	q4: string;
	q5: string;
	q6: string;
	q7: string;
	q8: string;
	rating: number; // 1–10
	textarea0: string;
	textarea1: string;
	textarea2: string;
}
