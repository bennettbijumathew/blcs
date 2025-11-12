// This is the option to use when you want to run the api server on lambda
import app from "./app.ts";
import serverless from "serverless-http"

export const handler = serverless(app)
// module.exports.handler = serverless(app);
