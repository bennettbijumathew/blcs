import StudentEventRouter from '../student/events/route.ts';
import StudentDetailRouter from '../student/details/route.ts';
import StudentClassRouter from './class/route.ts';

const studentEventRouter = new StudentEventRouter().routes
const studentDetailRouter = new StudentDetailRouter().routes
const studentClassRouter = new StudentClassRouter().routes

export {
    studentEventRouter,
    studentDetailRouter,
    studentClassRouter
}