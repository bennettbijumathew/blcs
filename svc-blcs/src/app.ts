 
 
 

import express from 'express';
import { 
  guardianFeedbackRouter,
  guardianChangeChildRouter
} from "./routes/guardian/index.ts"

import { 
  teacherEventRouter 
} from "./routes/teacher/index.ts"

import {
    studentEventRouter,
    studentDetailRouter,
} from "./routes/student/index.ts"

import {
    studentCreateRouter
} from "./routes/admin/index.ts"

import {
    sessionRouter
} from "./routes/session/index.ts"

const app = express();
app
  .use(express.json())
  .use(express.text())
  .use(express.urlencoded({ extended: false }))

  // Routes that are used by the guardian pages
  .use("/guardian/", guardianFeedbackRouter)
  .use("/guardian/", guardianChangeChildRouter)

  // Routes that are used by the teacher pages
  .use("/teacher/", teacherEventRouter)

  // Routes that are used by the student pages
  .use("/student/", studentEventRouter)
  .use("/student/", studentDetailRouter)

  .use("/admin/", studentCreateRouter)

  .use("/session/", sessionRouter)

export default app;
