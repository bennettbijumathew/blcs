/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */

import express from 'express';
import { helloRoutes, studentsRoutes, teacherRoutes} from './routes/index.ts';

const app = express();
app
  .use(express.json())
  .use(express.text())
  .use(express.urlencoded({ extended: false }))
  .use(helloRoutes)
  .use(teacherRoutes)
  .use(studentsRoutes);

export default app;