import StudentEventRouter from '../student/events/route.ts';
import StudentDetailRouter from '../student/details/route.ts';
import StudentClassRouter from './class/route.ts';
import StudentClassAnnouncementRouter from '../student/classes/announcements/route.ts';

const studentClassRouter = new StudentClassRouter().routes
const studentEventRouter = new StudentEventRouter().routes
const studentDetailRouter = new StudentDetailRouter().routes
const studentClassAnnouncementRouter = new StudentClassAnnouncementRouter().routes

export {
    studentClassRouter,
    studentEventRouter,
    studentDetailRouter,
    studentClassAnnouncementRouter,
}