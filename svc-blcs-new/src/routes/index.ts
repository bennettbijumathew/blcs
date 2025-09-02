/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import HelloRouter from './hello.ts';
import StudentsRouter from './students.ts';

const helloRoutes = new HelloRouter().routes;
const studentsRoutes = new StudentsRouter().routes;
export { helloRoutes, studentsRoutes}
