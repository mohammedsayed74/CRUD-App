import express from "express";
import mongoose from "mongoose";
import Student from "./models/student.model.js";
const app = express();
const port = 3000;

app.use(express.json());

mongoose
  .connect("mongodb://127.0.0.1:27017/Node")
  .then(() => console.log("Successfully connected to MongoDB!"))
  .catch((err) => console.error("Failed to connect to MongoDB:", err));

app.post("/student", async (req, res) => {
  try {
    const student = await Student.create(req.body);
    console.log(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.get("/students", async (req, res) => {
  try {
    const all = await Student.find({}); // {} here means all
    res.status(200).json(all);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});

app.get("/student/id/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const student = await Student.findById(id);
    if (student) {
      res.status(200).json(student);
      console.log(student);
    } else {
      res.status(404).send("student not found");
      console.log(student);
      console.log("which is not found");
    }
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});

app.get("/student/email/:email", async (req, res) => {
  try {
    const { email } = req.params;
    const student = await Student.findOne({ email });
    if (student) {
      res.status(200).json(student);
      console.log(student);
    } else {
      res.status(404).send("student not found");
      console.log(student);
      console.log("which is not found");
    }
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});
// or :-
app.get("/student", async (req, res) => {
  try {
    const email = req.query.email;
    const student = await Student.findOne({ email });
    if (student) {
      res.status(200).json(student);
      console.log(student);
    } else {
      res.status(404).send("student not found");
      console.log(student);
      console.log("which is not found");
    }
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});
// GET :  http://localhost:3000/student/?email=mostafaKaKa123@email.com

app.put("/student/id/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const student = await Student.findByIdAndUpdate(id, req.body);
    if (!student) return res.status(404).send("student not found");
    const updatedStudent = await Student.findById(id);
    res.status(200).json(updatedStudent);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});

app.delete("/student/id/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const student = await Student.findByIdAndDelete(id);
    if (!student) return res.status(404).send("student does not exist");
    res.status(200).send("student deleted successfully");
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});

app.listen(port, () => {
  console.log(`listening on port ${port}`);
});