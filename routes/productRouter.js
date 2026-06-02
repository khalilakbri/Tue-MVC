import express from "express"
import { index, create } from "../controllers/ProductController.js"

const router = express.Router()

router.get("/",index)
router.get("/store",create)

export default router