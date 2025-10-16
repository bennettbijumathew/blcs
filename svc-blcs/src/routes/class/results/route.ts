import HttpError from "http-errors";
import express from "express";
import { moodleAPILink } from "../../../utils/moodle.ts";

const { Router } = express;

export default class ClassResultRouter {
    readonly routes: express.Router;

    constructor() {
        this.routes = Router();

        this.routes.get("/:classId/:userId/results", this.getStudentResults);
        this.routes.get("/:classId/assignments", this.getClassAssignments);
    }

    getStudentResults = async (req: express.Request, res: express.Response) => {
        try {
            const classId = req.params.classId.toString();
            const userId = req.params.userId.toString();
            
            // This part calles the "gradereport_user_get_grade_items" from the Moodle API to get a assignments done by a student in a class     
            const moodleURL = `${moodleAPILink}&wsfunction=gradereport_user_get_grade_items&courseid=${classId}&userid=${userId}`;
            const response = await fetch(moodleURL);
            const result = await response.json()
            
            // On receiving the result from the Moodle API, it sends the user's grades from the response
            res.status(200).send(result.usergrades[0]);
        } 
        
        // This section runs where there is an issue with moodle, or a network issue
        catch (err) {
            HttpError.isHttpError(err)
                ? res.status(err.status).send({ message: err.message })
                : res.status(500).send({ message: "Unknown error" });
        }
    }

    // This function gets details from the assignments such as name, due date etc. 
    getClassAssignments = async (req: express.Request, res: express.Response) => {
        try {
            const classId = req.params.classId.toString();
            
            // This part calles the "mod_assign_get_assignments" from the Moodle API to get a list of courses and their assignments 
            const moodleURL = `${moodleAPILink}&wsfunction=mod_assign_get_assignments&courseids[0]=${classId}&includenotenrolledcourses=1`;
            const response = await fetch(moodleURL);
            const result = await response.json();

            console.log(result)
            // On receiving the result from the Moodle API, it sends the assignments from a single course
            res.status(200).send(result.courses[0].assignments);
        }

        catch (err) {
            // This section runs where there is an issue with moodle, or a network issue
            HttpError.isHttpError(err)
                ? res.status(err.status).send({ message: err.message })
                : res.status(500).send({ message: "Unknown error" });

        };
    }
}