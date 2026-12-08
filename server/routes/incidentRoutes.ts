import { Router } from "express"
import { getIncidentsController, getIncidentByIdController } from "../controllers/incidentController"
import { validateIncidentId, validateIncidentQuery } from "../validators/incidentValidator"
import { verifyToken } from "../middleware/authMiddleware"

const router = Router()

router.get("/", verifyToken, validateIncidentQuery, getIncidentsController)
router.get("/:id", verifyToken, validateIncidentId, getIncidentByIdController)

export = router