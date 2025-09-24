import express from "express"
import { guardianFeedbackRouter, guardianEventRouter, guardianCommunicationRouter } from "./routes/guardian/index.ts"

import { studentEventRouter, studentDetailRouter, studentAnnouncementRouter, } from "./routes/student/index.ts"

const app = express()
app
  .use(express.json())
  .use(express.text())
  .use(express.urlencoded({ extended: false }))

  // Routes that are used by the guardian pages
  .use("/guardian/", guardianFeedbackRouter)
  .use("/guardian/", guardianEventRouter)
  .use("/guardian/", guardianCommunicationRouter)

  // Routes that are used by the student pages
  .use("/student/", studentEventRouter)
  .use("/student/", studentDetailRouter)
  .use("/student/", studentAnnouncementRouter)

export default app
