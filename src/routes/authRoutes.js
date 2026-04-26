import { Router } from "express";
import * as auth from "../controllers/authController.js";

const router = Router();
router.get('/login', auth.loginPage);
router.post('/login', auth.login);
router.post('/register', auth.register);
router.get('/logout', auth.logout);

export default router;