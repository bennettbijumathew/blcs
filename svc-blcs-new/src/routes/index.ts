/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import HelloRouter from './hello.js';
import StudentsRouter from './students.js';

const helloRoutes = new HelloRouter().routes;
const studentsRoutes = new StudentsRouter().routes;
export { helloRoutes, studentsRoutes}
