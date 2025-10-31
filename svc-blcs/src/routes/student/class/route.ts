import HttpError from "http-errors";
import express from "express";
import { moodleAPILink } from "../../../utils/moodle.ts";

const { Router } = express;

export default class StudentClassRouter {
    readonly routes: express.Router;

    constructor() {
        this.routes = Router();

        // With the :id, it takes a parameter such as the string 's4'
        this.routes.get("/:studentId/classes", this.getStudentClasses);
    }

    // Grabs the student's classes from Moodle
    getStudentClasses = async (req: express.Request, res: express.Response) => {
        try {
            const studentID = req.params.studentId.toString();
            const moodleURL = `${moodleAPILink}&wsfunction=core_enrol_get_users_courses&userid=${studentID}`;

            const response = await fetch(moodleURL);
            
            const result = await response.json()

            if (result.message !== undefined) {
                res.status(400).send({ error: "Couldn't find classes related to the given user" });
            }

            if (result.length < 0) {
                res.status(400).send({ error: "The user has no classes in Moodle" });
            }

            res.status(200).send(result);
        } 
        
        catch (err) {
            HttpError.isHttpError(err)
                ? res.status(err.status).send({ error: err.message })
                : res.status(500).send({ error: "Unknown error" });
        }
    };
}
