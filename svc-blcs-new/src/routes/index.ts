/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import HelloRouter from './hello.ts';
import StudentsRouter from './students.ts';
import TeacherRouter from './teachers.ts';

const helloRoutes = new HelloRouter().routes;
const studentsRoutes = new StudentsRouter().routes;
const teacherRoutes = new TeacherRouter().routes;
export { helloRoutes, studentsRoutes, teacherRoutes }
