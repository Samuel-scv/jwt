import { Router } from "express";
import { CreateCategory, ListCategory } from "../controllers/category.controller.js";
import { authMiddleware } from '../middlewares/alth.middleware.js'

const router = Router()
router.post("/Criar",authMiddleware, CreateCategory)
router.get("/Lista", ListCategory)



export default router
