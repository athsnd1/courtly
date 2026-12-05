import express from "express";
import { validate } from "../middleware/validate.middleware.js";
import { CaseSchema } from "../validators/case.validator.js";
import * as CasesController from "../controllers/cases.controller.js";
import { validateNote } from "../middleware/note.middleware.js";
import { noteSchema } from "../validators/note.validator.js";
import { validateTask } from "../middleware/task.middleware.js";
import { taskSchema } from "../validators/task.validator.js";
import { validateHearing } from "../middleware/hearing.middleware.js";
import { hearingSchema } from "../validators/hearing.validator.js";
import { requirePro } from "../middleware/subscription.middleware.js";

const router = express.Router();

router.post("/", validate(CaseSchema), CasesController.createCaseController);

// Static GET routes first
router.get("/", CasesController.getAllCasesController);
router.get("/documents", CasesController.getAllDocsController);
router.get("/activities", requirePro, CasesController.getCaseActivitiesController);
router.get("/tasks", CasesController.getCaseTasksController);
router.get("/hearings", CasesController.getHearingsController);
router.get("/data", CasesController.getDataController);

// Static/specific routes before dynamic :id routes
router.get("/:caseId/documents/:docId/url", CasesController.getDocUrlController);

// POST
router.post("/:id/documents", CasesController.addDocumentController);
router.post(
  "/:caseId/notes",
  validateNote(noteSchema),
  CasesController.createNoteController
);
router.post(
  "/:caseId/tasks",
  validateTask(taskSchema),
  CasesController.createTaskController
);
router.post(
  "/:caseId/hearings",
  validateHearing(hearingSchema),
  CasesController.createHearingController
);

// DELETE
router.delete("/:caseId/documents/:docId", CasesController.deleteDocumentController);
router.delete("/:caseId/notes/:noteId", CasesController.deleteNoteController);
router.delete("/:caseId/tasks/:taskId", CasesController.deleteTaskController);
router.delete("/:caseId/hearings/:hearingId", CasesController.deleteHearingController);
router.delete("/:id", CasesController.deleteCaseController);

// PATCH
router.patch("/:caseId", CasesController.changeStatusController);
router.patch(
  "/:caseId/tasks/:taskId",
  CasesController.changeTaskStatusController
);

// Dynamic case route LAST
router.get("/:id", CasesController.getCaseController);

export default router;