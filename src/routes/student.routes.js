import { Router } from 'express';
import {
  createStudent,
  listStudents,
  getStudentById,
  updateStudent,
  softDeleteStudent,
  deleteStudent
} from '../controllers/student.controller.js';

const router = Router();

router.post('/', createStudent);
router.get('/', listStudents);
router.get('/:id', getStudentById);
router.put('/:id', updateStudent);
router.put('/:id/soft-delete', softDeleteStudent);
router.delete('/:id', deleteStudent);

export default router;
