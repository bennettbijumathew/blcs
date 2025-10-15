import StudentCreateRouter from '../admin/students/create/route.ts';
import GuardianCreateRouter from './guardians/create/route.ts';
import TeacherCreateRouter from './teachers/create/route.ts';


const studentCreateRouter = new StudentCreateRouter().routes
const guardianCreateRouter = new GuardianCreateRouter().routes
const teacherCreateRouter = new TeacherCreateRouter().routes


export {
    studentCreateRouter,
    guardianCreateRouter,
    teacherCreateRouter
}
