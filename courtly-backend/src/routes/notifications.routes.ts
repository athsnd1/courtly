import express from "express";
import * as NotifController from "../controllers/notifications.controller.js";
import { validateNotifStatus } from "../middleware/notif.middleware.js";
import { notifStatusSchema } from "../validators/notif.validator.js";

const router = express.Router();

router.get("/", NotifController.getNotificationsController);

router.get("/stream", NotifController.notifStreamController);

router.patch("/all", NotifController.markAllAsReadController);

router.patch("/:notifId", validateNotifStatus(notifStatusSchema), NotifController.changeNotifStatusController);

router.delete("/:notifId", NotifController.deleteNotifController);

export default router;