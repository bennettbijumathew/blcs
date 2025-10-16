import ClassResultRouter from './results/route.ts';
import ClassScheduleRouter from './schedule/route.ts';
import ClassDetailsRouter from './details/route.ts';
import ClassSyncRouter from './sync/route.ts';
import ClassAboutRouter from './about/route.ts';

const classAboutRouter = new ClassAboutRouter().routes;
const classScheduleRouter = new ClassScheduleRouter().routes;
const classResultRouter = new ClassResultRouter().routes;
const classDetailsRouter = new ClassDetailsRouter().routes;
const classSyncRouter = new ClassSyncRouter().routes;

export {
    classAboutRouter,
    classScheduleRouter,
    classResultRouter,
    classDetailsRouter,
    classSyncRouter
};