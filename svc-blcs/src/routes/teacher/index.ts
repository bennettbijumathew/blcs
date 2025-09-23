import TeacherEventRouter from '../teacher/events/route.ts';

const teacherEventRouter = new TeacherEventRouter().routes

// Make sure to update the app.ts alongside this.
export {
    teacherEventRouter,
}