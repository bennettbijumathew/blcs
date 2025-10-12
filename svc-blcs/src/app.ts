import express from "express"
import { guardianFeedbackRouter, guardianEventRouter, guardianCommunicationRouter } from "./routes/guardian/index.ts"
import GuardianAttendanceRouter from "./routes/guardian/attendance/route.ts"

import { studentEventRouter, studentDetailRouter, studentClassAnnouncementRouter, } from "./routes/student/index.ts"

import { adminFeedbackRouter, adminEventRouter, adminStudentsRouter, adminTeachersRouter, adminGuardiansRouter } from "./routes/admin/index.ts"

const app = express()

// Initialize the attendance router
const guardianAttendanceRouter = new GuardianAttendanceRouter()

app
  .use(express.json())
  .use(express.text())
  .use(express.urlencoded({ extended: false }))

  // Routes that are used by the guardian pages
  .use("/guardian/", guardianFeedbackRouter)
  .use("/guardian/", guardianEventRouter)
  .use("/guardian/", guardianCommunicationRouter)
  .use("/guardian/", guardianAttendanceRouter.routes)

  // Routes that are used by the student pages
  .use("/student/", studentEventRouter)
  .use("/student/", studentDetailRouter)
  .use("/student/", studentClassAnnouncementRouter)

  //Routes for Admin pages
  .use("/admin/", adminFeedbackRouter)
  .use("/admin/", adminEventRouter)
  .use("/admin", adminStudentsRouter)
  .use("/admin", adminTeachersRouter)
  .use("/admin", adminGuardiansRouter)

export default app