
import express from "express";
import 'dotenv/config'
import cors from "cors";
import cookieParser from "cookie-parser"

const { Router } = express;

export default class SessionRouter {
    readonly routes: express.Router;

    constructor() {
        this.routes = Router();

        this.routes.use(cookieParser());

        this.routes.use(cors({
            origin: "http://localhost:3001",
            credentials: true,
            methods: ["POST"],
            allowedHeaders: ["Content-Type", "Authorization"]
        }));

        this.routes.post("/getToken", this.setToken);
    }

    setToken = (req: express.Request, res: express.Response) => {
        try {
            const header = req.headers.authorization;
            if (!header) return res.status(400).json({ message: "No token provided" });

            const token = header.replace("Bearer ", "");
            res.cookie("cognitoIdToken", token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "lax",
                maxAge: 60 * 60 * 1000,
                path: "/"
            })
            console.log("Token saved in cookie");
            return res.json({ ok: true });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ message: "Internal server error" });
        }
    };
}
