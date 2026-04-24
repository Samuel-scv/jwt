import { Router } from "express";
import { login, registerUser, listUsers } from "../controllers/user.controller.js";
import { authMiddleware } from '../middlewares/alth.middleware.js'
import { requereAdminMiddleware } from "../middlewares/authAdimin.middlewares.js";


const router = Router()
router.post("/register", registerUser)
router.post("/login", login)
router.get("/", authMiddleware,requereAdminMiddleware, listUsers)

export default router
