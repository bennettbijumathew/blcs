import AdminFeedbackRouter from '../admin/feedback/route.ts';
import AdminEventRouter from '../admin/events/route.ts';
import AdminStudentsRouter from '../admin/students/route.ts';
import AdminTeachersRouter from './teacher/route.ts';
import AdminGuardiansRouter from './guardians/route.ts';


const adminFeedbackRouter = new AdminFeedbackRouter().routes
const adminEventRouter = new AdminEventRouter().routes
const adminStudentsRouter = new AdminStudentsRouter().routes
const adminTeachersRouter = new AdminTeachersRouter().routes
const adminGuardiansRouter = new AdminGuardiansRouter().routes 


export {
    adminFeedbackRouter,
    adminEventRouter,
    adminStudentsRouter,
    adminTeachersRouter,
    adminGuardiansRouter,
}