import HttpError from "http-errors";
import express from "express";
import { moodleAPILink } from "../../../utils/moodle.ts";

const { Router } = express;

export default class TeacherClassRouter {
    readonly routes: express.Router;

    constructor() {
        this.routes = Router();

        // With the :id, it takes a parameter such as the string 's4'
        this.routes.get("/:userId/classes", this.getClasses);
        this.routes.get("/class/:classId/schedule", this.getClassSchedule);
    }

    // Grabs the student's classes from Moodle
    getClasses = async (req: express.Request, res: express.Response) => {
        try {
            const studentID = req.params.userId.toString();
            const moodleURL = `${moodleAPILink}&wsfunction=core_enrol_get_users_courses&userid=${studentID}`;

            const response = await fetch(moodleURL);
            
            const result = await response.json()

            res.status(200).send(result);
        } 
        
        catch (err) {
            HttpError.isHttpError(err)
                ? res.status(err.status).send({ message: err.message })
                : res.status(500).send({ message: "Unknown error" });
        }
    };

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