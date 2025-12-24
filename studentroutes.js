const express = require("express");
const db = require("../couchdb");

const router = express.Router();

/* POST - Add student */
router.post("/", async (req, res) => {
  try {
    const student = {
      _id: req.body.rollNumber.toString(),
      studentName: req.body.studentName,
      rollNumber: req.body.rollNumber,
      department: req.body.department,
      year: req.body.year
    };

    const response = await db.insert(student);
    res.status(201).json(response);

  } catch (err) {
    console.error(err);
    res.status(400).json({
      error: err.reason || err.message
    });
  }
});


/* GET - All students */
router.get("/", async (req, res) => {
  const result = await db.list({ include_docs: true });
  const students = result.rows.map(row => row.doc);
  res.json(students);
});

/* GET - Single student */
router.get("/:roll", async (req, res) => {
  try {
    const student = await db.get(req.params.roll);
    res.json(student);
  } catch (err) {
    res.status(404).json({ message: "Student not found" });
  }
});

/* PUT - Update full student */
router.put("/:roll", async (req, res) => {
  try {
    const student = await db.get(req.params.roll);

    const updatedStudent = {
      ...student,
      studentName: req.body.studentName,
      department: req.body.department,
      year: req.body.year
    };

    const response = await db.insert(updatedStudent);
    res.json(response);
  } catch (err) {
    res.status(400).json(err);
  }
});

/* PATCH - Update partial */
router.patch("/:roll", async (req, res) => {
  try {
    const student = await db.get(req.params.roll);

    const updatedStudent = {
      ...student,
      ...req.body
    };

    const response = await db.insert(updatedStudent);
    res.json(response);
  } catch (err) {
    res.status(400).json(err);
  }
});

/* DELETE - Remove student */
router.delete("/:roll", async (req, res) => {
  try {
    const student = await db.get(req.params.roll);
    await db.destroy(student._id, student._rev);
    res.json({ message: "Student deleted" });
  } catch (err) {
    res.status(400).json(err);
  }
});

module.exports = router;
