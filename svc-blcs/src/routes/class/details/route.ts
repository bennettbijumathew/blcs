import HttpError from "http-errors";
import express from "express";
import { moodleAPILink } from "../../../utils/moodle.ts";
import 'dotenv/config'

const { Router } = express;

export default class ClassDetailsRouter {
    readonly routes: express.Router;

    constructor() {
        this.routes = Router();

        this.routes.get("/:classId/students", this.getClassStudents);
    }

    // This function gets the list of users within a given class
    getClassStudents = async (req: express.Request, res: express.Response) => {
        try {
            const classId = req.params.classId.toString();

            // This parts calls the core_grades_get_enrolled_users_for_selector from the Moodle API, this gets a list of users in that course. 
            const moodleURL = `${moodleAPILink}&wsfunction=core_grades_get_enrolled_users_for_selector&courseid=${classId}`;
            const response = await fetch(moodleURL);
            
            const result = await response.json()
            
            if (result.users.length === 0) {
                return [];
            }

            if (result.message !== undefined) {
                return res.status(400).send({ error: "Couldn't find students in current class" });
            }

            if (result.length < 0) {
                return res.status(400).send({ error: "There is no students in the class" });
            }

            // On getting the result, the result is sent as a sucessful response
            res.status(200).send(result.users);
        } 
        
        // This section runs where there is an issue with moodle, or a network issue
        catch (err) {
            HttpError.isHttpError(err)
                ? res.status(err.status).send({ message: err.message })
                : res.status(500).send({ message: "Unknown error" });
        }
    }
}