
import StudentCreateRouter from '../admin/students/create/route.ts';
import GuardianCreateRouter from './guardians/create/route.ts';
import TeacherCreateRouter from './teachers/create/route.ts';
import AdminFeedbackRouter from '../admin/feedback/route.ts';
import AdminEventRouter from '../admin/events/route.ts';
import AdminStudentsRouter from '../admin/students/route.ts';
import AdminTeachersRouter from './teachers/route.ts';
import AdminGuardiansRouter from './guardians/route.ts';
import AdminStatsRouter from './admin-stats.ts';
import adminBacklogRouter from './backlog.ts';

const studentCreateRouter = new StudentCreateRouter().routes
const guardianCreateRouter = new GuardianCreateRouter().routes
const teacherCreateRouter = new TeacherCreateRouter().routes
const adminFeedbackRouter = new AdminFeedbackRouter().routes
const adminEventRouter = new AdminEventRouter().routes
const adminStudentsRouter = new AdminStudentsRouter().routes
const adminTeachersRouter = new AdminTeachersRouter().routes
const adminGuardiansRouter = new AdminGuardiansRouter().routes
const adminStatsRouter = new AdminStatsRouter().routes
// adminBacklogRouter is already imported as default export

export {
    studentCreateRouter,
    guardianCreateRouter,
    teacherCreateRouter,
    adminFeedbackRouter,
    adminEventRouter,
    adminStudentsRouter,
    adminTeachersRouter,
    adminGuardiansRouter,
    adminStatsRouter,
    adminBacklogRouter,
}
