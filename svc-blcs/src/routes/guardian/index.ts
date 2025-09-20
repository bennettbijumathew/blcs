import FeedbackRouter from '../guardian/feedback/route.ts';
import GuardianEventRouter from '../guardian/events/route.ts';
import GuardianCommunicationRouter from "../guardian/communication/route.ts";

const guardianFeedbackRouter = new FeedbackRouter().routes
const guardianEventRouter = new GuardianEventRouter().routes
const guardianCommunicationRouter = new GuardianCommunicationRouter().routes

export {
    guardianFeedbackRouter,
    guardianEventRouter,
    guardianCommunicationRouter
}