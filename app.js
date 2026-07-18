const express = require("express");
const app = express();

app.use(express.json());

const students = []; //inmemory array to store student data

app.get("/students", (req, res) => {
  res.json(students);
});

app.post("/createStudent", (req, res) => {
  const { name, age, grade } = req.body;

  const newStudent = {
    id: Date.now().toString(),
    firstName,
    lastName,
    age,
    grade,
    paidSchoolFees: false,
  };
  students.push(newStudent);
  res.status(201).json(newStudent);
});

app.delete("/deleteStudent/:id", (req, res) => {
  const studentId = req.params.id;
  const index = students.findIndex((student) => student.id === studentId);

  if (index !== -1) {
    students.splice(index, 1);
    res.json({ message: "Student deleted successfully" });
  } else {
    res.status(404).json({ message: "Student not found" });
  }
});





app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
