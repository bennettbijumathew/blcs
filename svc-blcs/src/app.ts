import express from 'express';
import cors from 'cors';

// Guardian routes
import { 
  guardianFeedbackRouter,
  guardianChangeChildRouter,
  guardianCommunicationRouter,
  guardianAttendanceRouter,
  guardianBehaviourRouter,
  guardianDashboardRouter,
  guardianEventRouter,
  guardianProfileRouter,
} from "./routes/guardian/index.ts"

import { 
  teacherEventRouter,
  teacherClassRouter,
  teacherClassAnnouncementRouter,
  teacherClassStudentsRouter,
  teacherZoomRouter,
  teacherProfileRouter,
  teacherAttendanceRouter,
  teacherTimetableRouter
} from "./routes/teacher/index.ts"

import {
  studentClassRouter,
  studentEventRouter,
  studentDetailRouter,
  studentClassAnnouncementRouter,
  studentZoomRouter,
  studentProfileRouter,
  studentTimetableRouter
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
import teacherSchoolActionsRouter from "./routes/teacher-schoolactions.ts"
import teacherResourcesRouter from "./routes/resources.ts"

const app = express();

// If it is a local usage, then the cors middleware is set so that the code can work.
if (process.env.NODE_ENV === "local") { 
  app.use(cors({
    origin: process.env.WEBSITE_LINK,
    allowedHeaders: ["Authorization", "Content-Type"],
    methods: ["GET", "PUT", "PATCH", "POST", "DELETE", "OPTIONS"],
    credentials: true,
  }))
}

app      
  .use(express.json())
  .use(express.text())
  .use(express.urlencoded({ extended: false }))
  
  // Routes that are used by the guardian pages
  .use("/api/guardian/", guardianFeedbackRouter)
  .use("/api/guardian/", guardianChangeChildRouter)
  .use("/api/guardian/", guardianCommunicationRouter)
  .use("/api/guardian/", guardianAttendanceRouter)
  .use("/api/guardian/", guardianBehaviourRouter)
  .use("/api/guardian/", guardianDashboardRouter)
  .use("/api/guardian/", guardianEventRouter)
  .use("/api/guardian/", guardianProfileRouter)

  // Routes that are used by the student pages
  .use("/api/student/", studentClassRouter)
  .use("/api/student/", studentEventRouter)
  .use("/api/student/", studentDetailRouter)
  .use("/api/student/", studentClassAnnouncementRouter)
  .use("/api/student/", studentZoomRouter)
  .use("/api/student/", studentProfileRouter)
  .use("/api/student/", studentTimetableRouter)

  // Teacher routes
  .use("/api/teacher/", teacherProfileRouter)
  .use("/api/teacher/", teacherEventRouter)
  .use("/api/teacher/", teacherClassRouter)
  .use("/api/teacher/", teacherClassAnnouncementRouter)
  .use("/api/teacher/", teacherZoomRouter)
  .use("/api/teacher/", teacherClassStudentsRouter)
  .use("/api/teacher/", teacherAttendanceRouter)
  .use("/api/teacher/", teacherTimetableRouter)

  // Admin routes
  .use("/api/admin/", studentCreateRouter)
  .use("/api/admin/", guardianCreateRouter)
  .use("/api/admin/", teacherCreateRouter)
  .use("/api/admin/", adminFeedbackRouter)
  .use("/api/admin/", adminEventRouter)
  .use("/api/admin/", adminStudentsRouter)
  .use("/api/admin/", adminTeachersRouter)
  .use("/api/admin/", adminGuardiansRouter)
  .use("/api/admin/", adminStatsRouter)
  .use("/api/admin/backlog", adminBacklogRouter)

  // Class routes
  .use("/api/class/", classAboutRouter)
  .use("/api/class/", classScheduleRouter)
  .use("/api/class/", classResultRouter)
  .use("/api/class/", classDetailsRouter)
  .use("/api/class/", classSyncRouter)

  // Session routes
  .use("/api/session/", sessionRouter)

  // Admin timetable routes
  .use("/api/admin/timetable", adminTimetableRouter)

  // Teacher school actions routes
  .use("/api/teacher/schoolactions", teacherSchoolActionsRouter)

  // Teacher resources routes
  .use("/api/teacher/resources", teacherResourcesRouter)

export default app;