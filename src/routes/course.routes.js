import { Router } from 'express';
import {
  createCourse,
  listCourses,
  getCourseById,
  updateCourse,
  softDeleteCourse,
  deleteCourse
} from '../controllers/course.controller.js';

const router = Router();

router.post('/', createCourse);
router.get('/', listCourses);
router.get('/:id', getCourseById);
router.put('/:id', updateCourse);
router.put('/:id/soft-delete', softDeleteCourse);
router.delete('/:id', deleteCourse);

export default router;
