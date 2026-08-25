import express from "express"
import { createStudent, deleteStudent, getAllStudents, getSingleStudent, updateStudent } from "../controllers/student.controller.js"

import authMiddleware from "../middlewares/auth.middleware.js"

const router = express.Router()

router.use(authMiddleware)

router.post("/students", createStudent)
router.get("/students", getAllStudents)
router.get("/students/:id", getSingleStudent)
router.put("/students/:id", updateStudent)
router.delete("/students/:id", deleteStudent)

export default router