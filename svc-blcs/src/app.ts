 
 
 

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

import resourcesRouter from "./routes/resources.ts"

const app = express();
app
  .use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
    if (req.method === 'OPTIONS') {
      res.sendStatus(200);
    } else {
      next();
    }
  })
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

  // Test route
  .get('/api/test', (req, res) => {
    res.json({ message: 'Backend is working!' });
  })

  // Routes for teacher resources
  .use("/api/resources", resourcesRouter)

export default app;