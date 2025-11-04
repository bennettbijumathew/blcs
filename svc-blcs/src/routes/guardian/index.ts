import FeedbackRouter from '../guardian/feedback/route.ts';
import GuardianChangeChildRouter from './change-child/route.ts';
import GuardianCommunicationRouter from "../guardian/communication/route.ts";
import GuardianAttendanceRouter from './attendance/route.ts';
import GuardianBehaviourRouter from './behaviour/route.ts'
import GuardianDashboardRouter from './dashboard/route.ts';
import GuardianEventRouter from '../guardian/events/route.ts';
import GuardianProfileRouter from '../guardian/profile/route.ts';

const guardianFeedbackRouter = new FeedbackRouter().routes
const guardianChangeChildRouter = new GuardianChangeChildRouter().routes
const guardianCommunicationRouter = new GuardianCommunicationRouter().routes
const guardianAttendanceRouter = new GuardianAttendanceRouter().routes
const guardianBehaviourRouter = new GuardianBehaviourRouter().routes
const guardianDashboardRouter = new GuardianDashboardRouter().routes
const guardianEventRouter = new GuardianEventRouter().routes
const guardianProfileRouter = new GuardianProfileRouter().routes

export {
    guardianFeedbackRouter,
    guardianChangeChildRouter,
    guardianCommunicationRouter,
    guardianAttendanceRouter,
    guardianBehaviourRouter,
    guardianDashboardRouter,
    guardianEventRouter,
    guardianProfileRouter
}