import TeacherEventRouter from '../teacher/events/route.ts';
import TeacherZoomRouter from '../teacher/zoom/route.ts';

const teacherEventRouter = new TeacherEventRouter().routes
const teacherZoomRouter = new TeacherZoomRouter().routes
export {
    teacherEventRouter,
    teacherZoomRouter,
}


