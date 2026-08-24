import express from "express"
import { createStudent, deleteStudent, getAllStudents, getSingleStudent, updateStudent } from "../controllers/student.controller.js"

const router = express.Router()

router.post("/students", createStudent)
router.get("/students", getAllStudents)
router.get("/students/:id", getSingleStudent)
router.put("/students/:id", updateStudent)
router.delete("/students/:id", deleteStudent)

export default router