import HttpError from "http-errors";
import express from "express";
import { moodleAPILink } from "../../../utils/moodle.ts";

const { Router } = express;

export default class ClassScheduleRouter {
    readonly routes: express.Router;

    constructor() {
        this.routes = Router();

        this.routes.get("/:classId/schedule", this.getClassSchedule);
    }

    getClassSchedule = async (req: express.Request, res: express.Response) => {
        try {
            const classId = req.params.classId.toString();
            const moodleURL = `${moodleAPILink}&wsfunction=core_calendar_get_calendar_events&events[courseids][0]=${classId}`;
            const response = await fetch(moodleURL);
            
            const result = await response.json()
            console.log(result)
            res.status(200).send(result);
        } 
        
        catch (err) {
            HttpError.isHttpError(err)
                ? res.status(err.status).send({ message: err.message })
                : res.status(500).send({ message: "Unknown error" });
        }
    }
}