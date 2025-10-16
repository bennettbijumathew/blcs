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
  teacherEventRouter 
} from "./routes/teacher/index.ts"

// Student routes
import {
    studentEventRouter,
    studentDetailRouter,
    studentClassAnnouncementRouter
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

// Session routes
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

  // Guardian routes
  .use("/guardian/", guardianFeedbackRouter)
  .use("/guardian/", guardianChangeChildRouter)
  .use("/guardian/", guardianCommunicationRouter)
  .use("/guardian/", guardianAttendanceRouter)
  .use("/guardian/", guardianBehaviourRouter)
  .use("/guardian/", guardianDashboardRouter)

  // Teacher routes
  .use("/teacher/", teacherEventRouter)

  // Student routes
  .use("/student/", studentEventRouter)
  .use("/student/", studentDetailRouter)
  .use("/student/", studentClassAnnouncementRouter)

  // Admin routes
  .use("/admin/", studentCreateRouter)
  .use("/admin/", guardianCreateRouter)
  .use("/admin/", teacherCreateRouter)
  .use("/admin/", adminFeedbackRouter)
  .use("/admin/", adminEventRouter)
  .use("/admin/", adminStudentsRouter)
  .use("/admin/", adminTeachersRouter)
  .use("/admin/", adminGuardiansRouter)

  // Session routes
  .use("/session/", sessionRouter)

export default app;
//backup
// import express from "express"
// import { guardianFeedbackRouter, guardianEventRouter, guardianCommunicationRouter } from "./routes/guardian/index.ts"
// import GuardianAttendanceRouter from "./routes/guardian/attendance/route.ts"

// <<<<<<< HEAD
// import express from 'express';
// import cors from "cors";
// import { 
//   guardianFeedbackRouter,
//   guardianChangeChildRouter,
//   guardianCommunicationRouter,
//   guardianAttendanceRouter,
//   guardianBehaviourRouter,
//   guardianDashboardRouter
// } from "./routes/guardian/index.ts"

// import { 
//   teacherEventRouter 
// } from "./routes/teacher/index.ts"

// import {
//     studentEventRouter,
//     studentDetailRouter,
// } from "./routes/student/index.ts"

// import {
//     studentCreateRouter,
//     guardianCreateRouter,
//     teacherCreateRouter
// } from "./routes/admin/index.ts"

// import {
//     sessionRouter
// } from "./routes/session/index.ts"

// const app = express();

// app.use(cors({
//   origin: "http://localhost:3001",
//   credentials: true,
// }));

// =======
// import { studentEventRouter, studentDetailRouter, studentClassAnnouncementRouter, } from "./routes/student/index.ts"

// import { adminFeedbackRouter, adminEventRouter, adminStudentsRouter, adminTeachersRouter, adminGuardiansRouter } from "./routes/admin/index.ts"

// const app = express()

// // Initialize the attendance router
// const guardianAttendanceRouter = new GuardianAttendanceRouter()

// >>>>>>> announcements-backend
// app
//   .use(express.json())
//   .use(express.text())
//   .use(express.urlencoded({ extended: false }))

//   // Routes that are used by the guardian pages
//   .use("/guardian/", guardianFeedbackRouter)
// <<<<<<< HEAD
//   .use("/guardian/", guardianChangeChildRouter)
//   .use("/guardian/", guardianCommunicationRouter)
//   .use("/guardian/", guardianAttendanceRouter)
//   .use("/guardian/", guardianBehaviourRouter)
//   .use("/guardian/", guardianDashboardRouter)

//   // Routes that are used by the teacher pages
//   .use("/teacher/", teacherEventRouter)
// =======
//   .use("/guardian/", guardianEventRouter)
//   .use("/guardian/", guardianCommunicationRouter)
//   .use("/guardian/", guardianAttendanceRouter.routes)
// >>>>>>> announcements-backend

//   // Routes that are used by the student pages
//   .use("/student/", studentEventRouter)
//   .use("/student/", studentDetailRouter)
//   .use("/student/", studentClassAnnouncementRouter)

// <<<<<<< HEAD
//   .use("/admin/", studentCreateRouter)
//   .use("/admin/", guardianCreateRouter)
//   .use("/admin/", teacherCreateRouter)

//   .use("/session/", sessionRouter)

// export default app;
// =======
//   //Routes for Admin pages
//   .use("/admin/", adminFeedbackRouter)
//   .use("/admin/", adminEventRouter)
//   .use("/admin", adminStudentsRouter)
//   .use("/admin", adminTeachersRouter)
//   .use("/admin", adminGuardiansRouter)

// export default app
// >>>>>>> announcements-backend
