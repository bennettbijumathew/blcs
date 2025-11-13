import StudentEventRouter from '../student/events/route.ts';
import StudentDetailRouter from '../student/details/route.ts';
import StudentClassRouter from './class/route.ts';
import StudentClassAnnouncementRouter from '../student/classes/announcements/route.ts';
import StudentZoomRouter from '../student/zoom/route.ts';
import StudentProfileRouter from '../student/profile/route.ts';
import StudentTimetableRouter from './timetable/route.ts';

const studentClassRouter = new StudentClassRouter().routes
const studentEventRouter = new StudentEventRouter().routes
const studentDetailRouter = new StudentDetailRouter().routes
const studentClassAnnouncementRouter = new StudentClassAnnouncementRouter().routes
const studentZoomRouter = new StudentZoomRouter().routes
const studentProfileRouter = new StudentProfileRouter().routes
const studentTimetableRouter = new StudentTimetableRouter().routes

export {
    studentClassRouter,
    studentEventRouter,
    studentDetailRouter,
    studentClassAnnouncementRouter,
    studentZoomRouter,
    studentProfileRouter,
    studentTimetableRouter
}