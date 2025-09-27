
import express from "express";
import 'dotenv/config'
import cors from "cors";

const { Router } = express;
let lastToken: string | null = null;

export default class SessionRouter {
    readonly routes: express.Router;

    constructor() {
        this.routes = Router();

        this.routes.use(cors({
            origin: "http://localhost:3001",
            credentials: true,
            methods: ["GET", "POST", "OPTIONS"],
            allowedHeaders: ["Content-Type", "Authorization"]
        }));

        this.routes.get("/getToken", this.getToken);
        this.routes.post("/getToken", this.saveToken);
    }

    saveToken = (req: express.Request, res: express.Response) => {
        try {
            const header = req.headers.authorization;
            if (!header) return res.status(400).json({ message: "No token provided" });

            const token = header.replace("Bearer ", "");
            lastToken = token;
            console.log("Token saved:", lastToken);

            return res.json({ ok: true });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ message: "Internal server error" });
        }
    };

    getToken = (req: express.Request, res: express.Response) => {
        if (!lastToken) return res.status(404).json({ message: "No token available" });
        return res.json({ token: lastToken });
    };
}
