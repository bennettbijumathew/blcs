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
  guardianEventRouter
} from "./routes/guardian/index.ts"

// Teacher routes
import { 
  teacherClassAnnouncementRouter,
  teacherClassStudentsRouter,
  teacherClassRouter,
  teacherEventRouter,
  teacherZoomRouter,
  teacherAttendanceRouter
} from "./routes/teacher/index.ts"

// Student routes
import {
  studentClassRouter,
  studentEventRouter,
  studentDetailRouter,
  studentClassAnnouncementRouter,
  studentZoomRouter
} from "./routes/student/index.ts"

// Admin routes
import {
    studentCreateRouter,
    guardianCreateRouter,
    teacherCreateRouter,
    adminFeedbackRouter,
    adminEventRouter,
    adminStudentsRouter,
    adminTeachersRouter,
    adminGuardiansRouter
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

// Resources routes
import resourcesRouter from "./routes/resources.ts"

// Backlog routes
import backlogRouter from "./routes/admin/backlog.ts"

// Admin stats routes
import adminStatsRouter from "./routes/admin/admin-stats.ts"

// Teacher events routes
import teacherEventsRouter from "./routes/teacher-events.ts"

// Event consents routes
import eventConsentsRouter from "./routes/event-consents.ts"

// Zoom sessions routes
import zoomSessionsRouter from "./routes/zoom-sessions.ts"

// Teacher schoolactions routes
import teacherSchoolActionsRouter from "./routes/teacher-schoolactions.ts"

// Admin timetable routes
import adminTimetableRouter from "./routes/admin-timetable.ts"

const app = express();

app.use(cors({
  origin: [
    "http://localhost:3001",
    "https://vnncacowuakelx5vehzumlfhki0jrelc.lambda-url.ap-southeast-2.on.aws"
  ],
  credentials: true,
}));

app
  .use(express.json())
  .use(express.text())
  .use(express.urlencoded({ extended: false }))

  // Guardian routes
  .use("/guardian/", guardianFeedbackRouter)
  .use("/guardian/", guardianChangeChildRouter)
  .use("/guardian/", guardianCommunicationRouter)
  .use("/guardian/", guardianAttendanceRouter)
  .use("/guardian/", guardianBehaviourRouter)
  .use("/guardian/", guardianDashboardRouter)
  .use("/guardian/", guardianEventRouter)
  .use("/teacher/", teacherClassAnnouncementRouter)
  .use("/teacher/", teacherZoomRouter)
  .use("/teacher/", teacherAttendanceRouter)

  // Student routes
  .use("/student/", studentEventRouter)
  .use("/student/", studentClassRouter)
  .use("/student/", studentDetailRouter)
  .use("/student/", studentClassAnnouncementRouter)
  .use("/student/", studentZoomRouter)

  // Teacher routes
  .use("/teacher/", teacherEventRouter)
  .use("/teacher/", teacherClassStudentsRouter)
  .use("/teacher/", teacherClassRouter)
  .use("/teacher/", teacherClassAnnouncementRouter)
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

  // Class routes
  .use("/class/", classAboutRouter)
  .use("/class/", classScheduleRouter)
  .use("/class/", classResultRouter)
  .use("/class/", classDetailsRouter)
  .use("/class/", classSyncRouter)

  // Session routes
  .use("/session/", sessionRouter)

  // Resources routes
  .use("/api/resources", resourcesRouter)

  // Backlog routes
  .use("/api/backlog", backlogRouter)

  // Admin stats routes
  .use("/api/admin", adminStatsRouter)

  // Teacher events routes
  .use("/teacher/events", teacherEventsRouter)

  // Event consents routes
  .use("/teacher/events", eventConsentsRouter)

  // Zoom sessions routes
  .use("/teacher/zoom", zoomSessionsRouter)

  // Teacher schoolactions routes
  .use("/teacher/schoolactions", teacherSchoolActionsRouter)

  // Admin timetable routes
  .use("/admin/timetable", adminTimetableRouter)

export default app;
