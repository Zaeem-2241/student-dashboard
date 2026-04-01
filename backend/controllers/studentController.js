import Student from "../models/studentModel.js";

export const getStudents = async (req, res) => {
  try {
    const students = await Student.find({});
    if(!students) { return res.status(400).json({ message : "Students not exist"})}
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(400).json({ message: "Student not found" });
    }
    res.json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const addStudent = async (req, res) => {
  const { name, email, age, grade, subject } = req.body;
  try {
    const student = await Student.create({
      name,
      email,
      age,
      grade,
      subject,
    });
    res.status(201).json(student);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
       returnDocument : "after"
    });
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.json(student);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteStudent = async (req, res) => {
  // const student = req.params.id;
  try {
    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    };

    res.json({message : "Student deleted Successfully"})

  } catch (error) {
    res.status(500).json({message : error.message});
  }
};
