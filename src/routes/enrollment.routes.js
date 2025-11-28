import { Router } from 'express';
import {
  createEnrollment,
  listEnrollments,
  getEnrollmentById,
  updateEnrollment,
  deleteEnrollment,
  listCoursesByStudent
} from '../controllers/enrollment.controller.js';

const router = Router();

router.post('/', createEnrollment);
router.get('/', listEnrollments);
router.get('/:id', getEnrollmentById);
router.put('/:id', updateEnrollment);
router.delete('/:id', deleteEnrollment);
router.get('/student/:studentId/courses', listCoursesByStudent);

export default router;
