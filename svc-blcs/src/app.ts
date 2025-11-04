 
 
 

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
import teacherSchoolActionsRouter from "./routes/teacher-schoolactions.ts"
import teacherResourcesRouter from "./routes/resources.ts"

const app = express();
const websiteLink = process.env.WEBSITE_LINK

app
  .use(cors({
    origin: websiteLink,
    credentials: true,
  }))
    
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
  .use("/guardian/", guardianProfileRouter)

  // Routes that are used by the student pages
  .use("/student/", studentClassRouter)
  .use("/student/", studentEventRouter)
  .use("/student/", studentDetailRouter)
  .use("/student/", studentClassAnnouncementRouter)
  .use("/student/", studentZoomRouter)
  .use("/student/", studentProfileRouter)

  // Teacher routes
  .use("/teacher/", teacherProfileRouter)
  .use("/teacher/", teacherEventRouter)
  .use("/teacher/", teacherClassRouter)
  .use("/teacher/", teacherClassAnnouncementRouter)
  .use("/teacher/", teacherZoomRouter)
  .use("/teacher/", teacherClassStudentsRouter)
  .use("/teacher/", teacherAttendanceRouter)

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

  // Teacher school actions routes
  .use("/teacher/schoolactions", teacherSchoolActionsRouter)

  // Teacher resources routes
  .use("/teacher/resources", teacherResourcesRouter)

export default app;