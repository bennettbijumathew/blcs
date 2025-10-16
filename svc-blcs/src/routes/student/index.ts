import StudentEventRouter from '../student/events/route.ts';
import StudentDetailRouter from '../student/details/route.ts';
import StudentClassAnnouncementRouter from '../student/classes/announcements/route.ts';

const studentEventRouter = new StudentEventRouter().routes
const studentDetailRouter = new StudentDetailRouter().routes
const studentClassAnnouncementRouter = new StudentClassAnnouncementRouter().routes


export {
    studentEventRouter,
    studentDetailRouter,
    studentClassAnnouncementRouter,
}


