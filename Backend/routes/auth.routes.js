import express from "express"
import { googleAuthregister, logout } from "../controllers/auth.controller.js"

export const authRouter  = express.Router()

authRouter.post("/google",googleAuthregister)
authRouter.get("/logout",logout)

