const express = require("express");
const router = express.Router();

const {
  createStudent,
  getStudents,
  getStudent
} = require("../controllers/studentController");

router.post("/", createStudent);
router.get("/", getStudents);
router.get("/:id", getStudent);

module.exports = router;