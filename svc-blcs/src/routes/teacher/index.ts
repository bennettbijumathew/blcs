import TeacherEventRouter from '../teacher/events/route.ts';
import TeacherClassRouter from './class/route.ts';

const teacherEventRouter = new TeacherEventRouter().routes
const teacherClassRouter = new TeacherClassRouter().routes

// Make sure to update the app.ts alongside this.
export {
    teacherEventRouter,
    teacherClassRouter
}