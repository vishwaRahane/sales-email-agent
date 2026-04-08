import { Router } from "express";
import { improveEmailController } from "../controllers/email.controller.js";

const router = Router();

router.post("/improve-email", improveEmailController);

export default router;
