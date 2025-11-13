import TeacherEventRouter from '../teacher/events/route.ts';
import TeacherClassRouter from './class/route.ts';
import TeacherZoomRouter from '../teacher/zoom/route.ts';
import TeacherProfileRouter from '../teacher/profile/route.ts';
import TeacherClassAnnouncementRouter from './classes/announcements/route.ts';
import TeacherClassStudentsRouter from './classes/students/route.ts';
import TeacherAttendanceRouter from './attendance/route.ts';
import TeacherTimetableRouter from './timetable/route.ts';

const teacherEventRouter = new TeacherEventRouter().routes
const teacherClassRouter = new TeacherClassRouter().routes
const teacherClassAnnouncementRouter = new TeacherClassAnnouncementRouter().routes
const teacherClassStudentsRouter = new TeacherClassStudentsRouter().routes
const teacherZoomRouter = new TeacherZoomRouter().routes
const teacherProfileRouter = new TeacherProfileRouter().routes
const teacherAttendanceRouter = new TeacherAttendanceRouter().routes
const teacherTimetableRouter = new TeacherTimetableRouter().routes

export {
    teacherEventRouter,
    teacherClassRouter,
    teacherClassAnnouncementRouter,
    teacherClassStudentsRouter,
    teacherZoomRouter,
    teacherProfileRouter,
    teacherAttendanceRouter,
    teacherTimetableRouter
}
