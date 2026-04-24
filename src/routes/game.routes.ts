import { Router } from "express";
import { CreateGame, DeleteGame, list } from "../controllers/game.controller.js";
import { authMiddleware } from '../middlewares/alth.middleware.js'

const router = Router()
router.post("/CriarJogo",authMiddleware, CreateGame)
router.delete("/DeletarJogo/:id",authMiddleware, DeleteGame)
router.get('/lista', list)


export default router
