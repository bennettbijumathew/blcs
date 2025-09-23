 
 
 

import express from 'express';
import { 
  guardianFeedbackRouter 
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
  classScheduleRouter
} from "./routes/class/index.ts"

const app = express();
app
  .use(express.json())
  .use(express.text())
  .use(express.urlencoded({ extended: false }))

  // Routes that are used by the guardian pages
  .use("/guardian/", guardianFeedbackRouter)

  // Routes that are used by the teacher pages
  .use("/teacher/", teacherEventRouter)
  .use("/teacher/", teacherClassRouter)

  // Routes that are used by the student pages
  .use("/student/", studentEventRouter)
  .use("/student/", studentDetailRouter)
  .use("/student/", studentClassRouter)

  // Rotues that are used for the class pages
  .use("/class/", classScheduleRouter)

export default app;