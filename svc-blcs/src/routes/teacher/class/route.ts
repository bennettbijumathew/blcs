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
    }

    // Grabs the student's classes from Moodle
    getClasses = async (req: express.Request, res: express.Response) => {
        try {
            const studentID = req.params.userId.toString();
            const moodleURL = `${moodleAPILink}&wsfunction=core_enrol_get_users_courses&userid=${studentID}`;

            const classList = []

            const response = await fetch(moodleURL);
            const data = await response.json()

            for (let i = 0; i < data.length; i++) {      
                classList.push({
                    id: data[i].id, 
                    shortname: data[i].shortname, 
                    fullname: data[i].fullname, 
                    courseimage: data[i].courseimage, 
                })
            }

            res.status(200).send(classList);
        } 
        
        catch (err) {
            HttpError.isHttpError(err)
                ? res.status(err.status).send({ message: err.message })
                : res.status(500).send({ message: "Unknown error" });
        }
    };
}