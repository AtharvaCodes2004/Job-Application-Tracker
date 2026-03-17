import express from "express"
import upload from "../utils/fileupload.js"
import { analyseResumeController } from "../Controller/resumeController.js"

const router = express.Router()

router.post("/analyze", upload.single("resume"), analyseResumeController)

export default router