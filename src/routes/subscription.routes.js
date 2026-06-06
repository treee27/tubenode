import { Router } from "express";
import {
  toggleSubscription,
  getUserChannelSubscribers,
  getSubscribedChannels,
} from "../controllers/subscription.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = Router();
router.use(verifyJWT);

// POST to subscribe/unsubscribe, GET to list subscribers
router.route("/c/:channelId").post(toggleSubscription).get(getUserChannelSubscribers);

// GET channels a user is subscribed to
router.route("/u/:subscriberId").get(getSubscribedChannels);

export default router;
