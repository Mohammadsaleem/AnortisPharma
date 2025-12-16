import StudentModel from "../models/student.js";


// const getallStudentDocs = async (req, res) => {
//   try {
//     const result = await StudentModel.find(); 
//     console.log(result);
//     res.send(result);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };
const getallStudentDocs = async (req, res) => {
  console.log("GET /api/student called"); // 🔥 log here
  try {
    const result = await StudentModel.find(); 
    console.log("Data fetched:", result); // 🔥 log here
    res.send(result);
  } catch (error) {
    console.error("Error fetching students:", error.message); // 🔥 log error
    res.status(500).json({ message: error.message });
  }
};
export default {
  getallStudentDocs
};
