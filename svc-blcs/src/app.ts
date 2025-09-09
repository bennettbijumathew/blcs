 
 
 

import express from 'express';
import { helloRoutes, studentsRoutes} from './routes/index.js';

const app = express();
app
  .use(express.json())
  .use(express.text())
  .use(express.urlencoded({ extended: false }))
  .use(helloRoutes)
  .use(studentsRoutes);

export default app;