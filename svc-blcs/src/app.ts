 
 
 

import express from 'express';
import { 
  guardianFeedbackRouter 
} from "./routes/guardian/index.ts"

const app = express();
app
  .use(express.json())
  .use(express.text())
  .use(express.urlencoded({ extended: false }))

  // Routes that are used by the guardian pages
  .use("/guardian/", guardianFeedbackRouter)

export default app;