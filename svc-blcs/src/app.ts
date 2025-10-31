 
 
 

import express from 'express';
import cors from "cors";

// Guardian routes
import { 
  guardianFeedbackRouter,
  guardianChangeChildRouter,
  guardianCommunicationRouter,
  guardianAttendanceRouter,
  guardianBehaviourRouter,
  guardianDashboardRouter,
  guardianEventRouter,
} from "./routes/guardian/index.ts"

import { 
  teacherClassRouter,
  teacherEventRouter,
  teacherProfileRouter,
  teacherZoomRouter
} from "./routes/teacher/index.ts"

import {
  studentClassRouter,
  studentEventRouter,
  studentDetailRouter,
  studentClassAnnouncementRouter,
  studentZoomRouter,
  studentProfileRouter
} from "./routes/student/index.ts"

import {
    studentCreateRouter,
    guardianCreateRouter,
    teacherCreateRouter,
    adminFeedbackRouter,
    adminEventRouter,
    adminStudentsRouter,
    adminTeachersRouter,
    adminGuardiansRouter,
    adminStatsRouter,
    adminBacklogRouter
} from "./routes/admin/index.ts"

// Class routes
import {
  classAboutRouter,
  classScheduleRouter,
  classResultRouter,
  classDetailsRouter,
  classSyncRouter
} from "./routes/class/index.ts"

// Session routes
import {
  sessionRouter
} from "./routes/session/index.ts"

import adminTimetableRouter from "./routes/admin-timetable.ts"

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
  .use("/guardian/", guardianChangeChildRouter)
  .use("/guardian/", guardianCommunicationRouter)
  .use("/guardian/", guardianAttendanceRouter)
  .use("/guardian/", guardianBehaviourRouter)
  .use("/guardian/", guardianDashboardRouter)
  .use("/guardian/", guardianEventRouter)

  // Teacher routes
  .use("/teacher/", teacherEventRouter)
  .use("/teacher/", teacherProfileRouter)

  // Routes that are used by the student pages
  .use("/student/", studentEventRouter)
  .use("/student/", studentDetailRouter)
  .use("/student/", studentClassAnnouncementRouter)
  .use("/student/", studentZoomRouter)
  .use("/student/", studentProfileRouter)

  // Teacher routes
  .use("/teacher/", teacherEventRouter)
  .use("/teacher/", teacherClassRouter)
  .use("/teacher/", teacherZoomRouter)

  // Admin routes
  .use("/admin/", studentCreateRouter)
  .use("/admin/", guardianCreateRouter)
  .use("/admin/", teacherCreateRouter)
  .use("/admin/", adminFeedbackRouter)
  .use("/admin/", adminEventRouter)
  .use("/admin/", adminStudentsRouter)
  .use("/admin/", adminTeachersRouter)
  .use("/admin/", adminGuardiansRouter)
  .use("/admin/", adminStatsRouter)
  .use("/admin/backlog", adminBacklogRouter)

  // Class routes
  .use("/class/", classAboutRouter)
  .use("/class/", classScheduleRouter)
  .use("/class/", classResultRouter)
  .use("/class/", classDetailsRouter)
  .use("/class/", classSyncRouter)

  // Session routes
  .use("/session/", sessionRouter)

  // Admin timetable routes
  .use("/admin/timetable", adminTimetableRouter)

export default app;