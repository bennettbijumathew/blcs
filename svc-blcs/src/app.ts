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
  teacherClassRouter,
  teacherEventRouter 
} from "./routes/teacher/index.ts"

import {
  studentEventRouter,
  studentDetailRouter,
  studentClassRouter,
} from "./routes/student/index.ts"

import {
  studentCreateRouter,
  guardianCreateRouter,
  teacherCreateRouter
} from "./routes/admin/index.ts"

import {
  classAboutRouter,
  classScheduleRouter,
  classResultRouter,
  classDetailsRouter,
  classSyncRouter
} from "./routes/class/index.ts"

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
  .use("/teacher/", teacherClassRouter)

  // Routes that are used by the student pages
  .use("/student/", studentEventRouter)
  .use("/student/", studentClassRouter)
  .use("/student/", studentDetailRouter)

  // Rotues that are used for the class pages
  .use("/class/", classAboutRouter)
  .use("/class/", classScheduleRouter)
  .use("/class/", classResultRouter)
  .use("/class/", classDetailsRouter)
  .use("/class/", classSyncRouter)

  // Routes that are used for the admin pages
  .use("/admin/", studentCreateRouter)
  .use("/admin/", guardianCreateRouter)
  .use("/admin/", teacherCreateRouter)

  .use("/session/", sessionRouter)

export default app;
