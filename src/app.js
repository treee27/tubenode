import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();

// ─── Core Middleware ──────────────────────────────────────────────────────────

app.use(
  cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true,
  })
);

app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(express.static("public"));
app.use(cookieParser());

// ─── Routes ──────────────────────────────────────────────────────────────────

import healthcheckRouter from "./routes/healthcheck.routes.js";
import userRouter from "./routes/user.routes.js";
import videoRouter from "./routes/video.routes.js";
import commentRouter from "./routes/comment.routes.js";
import likeRouter from "./routes/like.routes.js";
import playlistRouter from "./routes/playlist.routes.js";
import subscriptionRouter from "./routes/subscription.routes.js";
import tweetRouter from "./routes/tweet.routes.js";
import dashboardRouter from "./routes/dashboard.routes.js";

app.use("/api/v1/healthcheck", healthcheckRouter);
app.use("/api/v1/users", userRouter);
app.use("/api/v1/videos", videoRouter);
app.use("/api/v1/comments", commentRouter);
app.use("/api/v1/likes", likeRouter);
app.use("/api/v1/playlists", playlistRouter);
app.use("/api/v1/subscriptions", subscriptionRouter);
app.use("/api/v1/tweets", tweetRouter);
app.use("/api/v1/dashboard", dashboardRouter);

// Root route — friendly API info page
app.get("/", (req, res) => {
  res.json({
    message: "🎬 TubeNode API is running!",
    version: "1.0.0",
    docs: "Use /api/v1/* endpoints to interact with the API",
    endpoints: {
      healthcheck: "GET /api/v1/healthcheck",
      users: "/api/v1/users",
      videos: "/api/v1/videos",
      comments: "/api/v1/comments",
      likes: "/api/v1/likes",
      playlists: "/api/v1/playlists",
      subscriptions: "/api/v1/subscriptions",
      tweets: "/api/v1/tweets",
      dashboard: "/api/v1/dashboard",
    },
  });
});

export { app };