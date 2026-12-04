import {Router} from "express"
import {verVinos, verVino, agregarVino, modificarVino, eliminarVino} from "../controllers/vinosControllers.js"
import {authMiddleware} from "../middleware/authMiddleware.js"

const vinosRouter = Router()

vinosRouter.get("/", verVinos)
vinosRouter.get("/:id", verVino)
vinosRouter.post("/", authMiddleware, agregarVino)
vinosRouter.patch("/:id", authMiddleware, modificarVino)
vinosRouter.delete("/:id" , authMiddleware, eliminarVino)

export {vinosRouter}