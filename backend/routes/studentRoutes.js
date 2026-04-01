import express from "express";

import {
  getStudents,
  getStudentById,
  addStudent,
  updateStudent,
  deleteStudent,
} from "../controllers/studentController.js";

import protect from "../middlerware/authMiddleware.js";
const router = express.Router();

router.route("/").get(protect, getStudents).post(protect, addStudent);

router
    .route("/:id")
    .get(protect, getStudentById)
    .put(protect, updateStudent)
    .delete(protect, deleteStudent);




export default router;