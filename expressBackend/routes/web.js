import express from 'express';
import studentController from '../controllers/studentController.js'
const router = express.Router();

router.get('/student', studentController.getallStudentDocs);

export default router;