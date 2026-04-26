import { Router } from "express";
import * as admin from "../controllers/adminController.js";
import { requireAdmin, requireAuth } from "../middleware/auth.js";

const router = Router();
router.use(requireAuth, requireAdmin);
router.get('/', admin.page);
router.post('/delete/:id', admin.deleteUser);

export default router;
