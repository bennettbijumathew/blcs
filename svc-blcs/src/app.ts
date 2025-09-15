 
 
 

import express from 'express';
import { studentsRoutes } from './routes/index.ts';

const app = express();
app
  .use(express.json())
  .use(express.text())
  .use(express.urlencoded({ extended: false }))
  .use(studentsRoutes);

export default app;