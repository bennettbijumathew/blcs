import FeedbackRouter from '../guardian/feedback/route.ts';
import GuardianChangeChildRouter from './change-child/route.ts';

const guardianFeedbackRouter = new FeedbackRouter().routes
const guardianChangeChildRouter = new GuardianChangeChildRouter().routes

export {
    guardianFeedbackRouter,
    guardianChangeChildRouter
}
