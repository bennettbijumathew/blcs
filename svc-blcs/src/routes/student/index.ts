import StudentEventRouter from '../student/events/route.ts';
import StudentDetailRouter from '../student/details/route.ts';
import StudentZoomRouter from '../student/zoom/route.ts';    

const studentEventRouter = new StudentEventRouter().routes
const studentDetailRouter = new StudentDetailRouter().routes
const studentZoomRouter = new StudentZoomRouter().routes

export {
    studentEventRouter,
    studentDetailRouter,
    studentZoomRouter,
}