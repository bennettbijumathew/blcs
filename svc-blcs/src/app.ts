 
 
 

import express from 'express';
import cors from "cors";
import { 
  guardianFeedbackRouter,
  guardianChangeChildRouter,
  guardianCommunicationRouter,
  guardianAttendanceRouter,
  guardianBehaviourRouter,
  guardianDashboardRouter
} from "./routes/guardian/index.ts"

import { 
  teacherEventRouter 
} from "./routes/teacher/index.ts"

import {
    studentEventRouter,
    studentDetailRouter,
} from "./routes/student/index.ts"

import {
    studentCreateRouter,
    guardianCreateRouter,
    teacherCreateRouter
} from "./routes/admin/index.ts"

import {
    sessionRouter
} from "./routes/session/index.ts"

const app = express();

app.use(cors({
  origin: "http://localhost:3001",
  credentials: true,
}));

app
  .use(express.json())
  .use(express.text())
  .use(express.urlencoded({ extended: false }))

  // Routes that are used by the guardian pages
  .use("/guardian/", guardianFeedbackRouter)
  .use("/guardian/", guardianChangeChildRouter)
  .use("/guardian/", guardianCommunicationRouter)
  .use("/guardian/", guardianAttendanceRouter)
  .use("/guardian/", guardianBehaviourRouter)
  .use("/guardian/", guardianDashboardRouter)

  // Routes that are used by the teacher pages
  .use("/teacher/", teacherEventRouter)

  // Routes that are used by the student pages
  .use("/student/", studentEventRouter)
  .use("/student/", studentDetailRouter)

  .use("/admin/", studentCreateRouter)
  .use("/admin/", guardianCreateRouter)
  .use("/admin/", teacherCreateRouter)

  .use("/session/", sessionRouter)

export default app;
