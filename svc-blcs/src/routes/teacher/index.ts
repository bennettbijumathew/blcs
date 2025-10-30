import TeacherEventRouter from '../teacher/events/route.ts';
import TeacherClassRouter from './class/route.ts';
import TeacherZoomRouter from '../teacher/zoom/route.ts';
import TeacherClassAnnouncementRouter from './classes/announcements/route.ts';
import TeacherClassStudentsRouter from './classes/students/route.ts';

const teacherEventRouter = new TeacherEventRouter().routes
const teacherClassRouter = new TeacherClassRouter().routes
const teacherClassAnnouncementRouter = new TeacherClassAnnouncementRouter().routes
const teacherClassStudentsRouter = new TeacherClassStudentsRouter().routes
const teacherZoomRouter = new TeacherZoomRouter().routes

export {
    teacherEventRouter,
    teacherClassRouter,
    teacherClassAnnouncementRouter,
    teacherClassStudentsRouter,
    teacherZoomRouter,
}
