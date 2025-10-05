import StudentCreateRouter from '../admin/students/create/route.ts';
import GuardianCreateRouter from './guardians/create/route.ts';


const studentCreateRouter = new StudentCreateRouter().routes
const guardianCreateRouter = new GuardianCreateRouter().routes


export {
    studentCreateRouter,
    guardianCreateRouter
}
