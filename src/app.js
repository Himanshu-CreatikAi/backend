import express from "express";
import cors from "cors";
import { errorHandler } from "./middlewares/errorHandler.js";
import campaignRoutes from "./routes/route.campaign.js";
import typeRoutes from "./routes/route.type.js";
import subtypeRoutes from "./routes/route.subtype.js";

const app = express();

// CORS
app.use(cors({ origin: "*", methods: ["GET", "POST", "PUT", "DELETE"] }));

// Body parser
app.use(express.json());

// Logger (basic)
app.use((req, res, next) => {
  console.log(`${req.method} request for '${req.url}'`);
  next();
});

// Routes
app.use("/api/mas/cam", campaignRoutes);
app.use("/api/mas/type", typeRoutes);
app.use("/api/mas/sub", subtypeRoutes);

// Error handler
app.use(errorHandler);

export default app;
