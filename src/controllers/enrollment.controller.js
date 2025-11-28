import { Enrollment } from '../models/enrollment.model.js';
import { Student } from '../models/student.model.js';
import { Course } from '../models/course.model.js';

export async function createEnrollment(req, res) {
  try {
    const { studentId, courseId, status } = req.body;
    const [student, course] = await Promise.all([
      Student.findById(studentId),
      Course.findById(courseId)
    ]);
    if (!student || student.deletedAt) {
      return res
        .status(400)
        .json({ error: 'Estudiante inexistente o eliminado' });
    }
    if (!course || course.deletedAt) {
      return res.status(400).json({ error: 'Curso inexistente o eliminado' });
    }
    const enrollment = await Enrollment.create({
      student: studentId,
      course: courseId,
      status
    });
    return res.status(201).json(enrollment);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        error: 'El estudiante ya esta inscripto en este curso'
      });
    }
    return res.status(500).json({
      error: 'Error creando inscripcion',
      detail: error.message
    });
  }
}

export async function listEnrollments(req, res) {
  try {
    const enrollments = await Enrollment.find()
      .populate('student')
      .populate('course')
      .lean();
    return res.status(200).json(enrollments);
  } catch (error) {
    return res.status(500).json({
      error: 'Error listando inscripciones',
      detail: error.message
    });
  }
}

export async function getEnrollmentById(req, res) {
  try {
    const { id } = req.params;
    const enrollment = await Enrollment.findById(id)
      .populate('student')
      .populate('course')
      .lean();
    if (!enrollment) {
      return res.status(404).json({ error: 'Inscripcion no encontrada' });
    }
    return res.status(200).json(enrollment);
  } catch (error) {
    return res.status(500).json({
      error: 'Error obteniendo inscripcion',
      detail: error.message
    });
  }
}

export async function updateEnrollment(req, res) {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const enrollment = await Enrollment.findByIdAndUpdate(
      id,
      { $set: { status } },
      { new: true }
    )
      .populate('student')
      .populate('course')
      .lean();
    if (!enrollment) {
      return res.status(404).json({ error: 'Inscripcion no encontrada' });
    }
    return res.status(200).json(enrollment);
  } catch (error) {
    return res.status(500).json({
      error: 'Error actualizando inscripcion',
      detail: error.message
    });
  }
}

export async function deleteEnrollment(req, res) {
  try {
    const { id } = req.params;
    const enrollment = await Enrollment.findByIdAndDelete(id);
    if (!enrollment) {
      return res.status(404).json({ error: 'Inscripcion no encontrada' });
    }
    return res.status(200).json({ message: 'Inscripcion eliminada' });
  } catch (error) {
    return res.status(500).json({
      error: 'Error eliminando inscripcion',
      detail: error.message
    });
  }
}

export async function listCoursesByStudent(req, res) {
  try {
    const { studentId } = req.params;
    const enrollments = await Enrollment.find({ student: studentId })
      .populate('course')
      .lean();
    return res.status(200).json(enrollments);
  } catch (error) {
    return res.status(500).json({
      error: 'Error listando cursos por estudiante',
      detail: error.message
    });
  }
}
