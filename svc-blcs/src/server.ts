// This is the option to use when you want to run the server locally.
import app from "./app.ts";
import cors from "cors";

const websiteLink = process.env.WEBSITE_LINK ?? ""
const port = process.env.PORT ?? '3000';

app
  .use(cors({
    origin: websiteLink,
    allowedHeaders: ["Authorization", "Content-Type"],
    methods: ["GET", "PUT", "PATCH", "POST", "DELETE", "OPTIONS"],
    credentials: true,
  }))

app.listen(port);

console.info(`Listening to http://localhost:${port}`);
