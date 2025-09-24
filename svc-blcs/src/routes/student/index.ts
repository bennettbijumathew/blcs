import StudentEventRouter from '../student/events/route.ts';
import StudentDetailRouter from '../student/details/route.ts';
import StudentAnnouncementRouter from './classes/announcements/route.ts';

const studentEventRouter = new StudentEventRouter().routes
const studentDetailRouter = new StudentDetailRouter().routes
const studentAnnouncementRouter = new StudentAnnouncementRouter().routes

export {
    studentEventRouter,
    studentDetailRouter,
    studentAnnouncementRouter,
}