import express, { type NextFunction, type Response, type Request } from "express";
import cors from "cors";
import dotenv from "dotenv";
import { pinoHttp } from "pino-http";
import logger from "./config/logger.config.js";
import webhookRouter from "./routes/webhooks.routes.js";
import { clerkMiddleware, getAuth } from "@clerk/express";
import lawyerRouter from "./routes/lawyers.routes.js";
import caseRouter from "./routes/cases.routes.js";
import notifRouter from "./routes/notifications.routes.js";
import paymentRouter from "./routes/payment.routes.js";

//get auth is used for const { userId, orgId } = getAuth(req);

dotenv.config();

const app = express();

app.use(clerkMiddleware());

app.use(pinoHttp({ logger: logger }));
app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true
}));

app.use("/api/webhooks", webhookRouter);

app.use(express.json());

app.get("/api/health", (req, res) => {

    req.log.info("Health check");
    res.status(200).json({
        status: "Ok",
        message: "Server is running"
    });

});

app.use("/api/organization", lawyerRouter);
app.use("/api/cases", caseRouter);
app.use("/api/notifications", notifRouter);
app.use("/api/payments", paymentRouter);



export default app;