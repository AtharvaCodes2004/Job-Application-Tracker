import express from "express"
import { createApplication, deleteApplication, getAllApplications, getApplication, updateApplication } from "../Controller/application.controller.js"
import { protect } from "../Middleware/authMiddleware.js"
const router = express.Router()

router.get("/", protect, getAllApplications)
router.get("/:id", protect, getApplication)
router.post("/", protect, createApplication)
router.put("/:id", protect, updateApplication)
router.delete("/:id", protect, deleteApplication)


export default router

/*
-> Handles API requests
-> Defines endpoints
-> Decides which controller to run
*/