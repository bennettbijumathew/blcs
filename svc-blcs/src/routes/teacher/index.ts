import TeacherEventRouter from '../teacher/events/route.ts';
import TeacherClassRouter from './class/route.ts';
import TeacherZoomRouter from '../teacher/zoom/route.ts';
import TeacherClassAnnouncementRouter from './classes/announcements/route.ts';

const teacherEventRouter = new TeacherEventRouter().routes
const teacherClassRouter = new TeacherClassRouter().routes
const teacherClassAnnouncementRouter = new TeacherClassAnnouncementRouter().routes
const teacherZoomRouter = new TeacherZoomRouter().routes

export {
    teacherEventRouter,
    teacherClassRouter,
    teacherClassAnnouncementRouter,
    teacherZoomRouter,
}
