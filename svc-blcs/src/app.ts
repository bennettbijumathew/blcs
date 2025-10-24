import express from 'express';
import cors from "cors";

// Guardian routes
import { 
  guardianFeedbackRouter,
  guardianChangeChildRouter,
  guardianCommunicationRouter,
  guardianAttendanceRouter,
  guardianBehaviourRouter,
  guardianDashboardRouter
} from "./routes/guardian/index.ts"

// Teacher routes
import { 
  teacherClassAnnouncementRouter,
  teacherClassRouter,
  teacherEventRouter,
  teacherZoomRouter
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

const app = express();

app.use(cors({
  origin: "http://localhost:3001",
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

  // Teacher routes
  .use("/teacher/", teacherEventRouter)
  .use("/teacher/", teacherClassRouter)

  // Student routes
  .use("/student/", studentEventRouter)
  .use("/student/", studentClassRouter)
  .use("/student/", studentDetailRouter)
  .use("/student/", studentClassAnnouncementRouter)
  .use("/student/", studentZoomRouter)

  // Teacher routes
  .use("/teacher/", teacherEventRouter)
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

export default app;
