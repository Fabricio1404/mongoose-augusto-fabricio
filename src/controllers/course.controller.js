import { Course } from '../models/course.model.js';
import { Enrollment } from '../models/enrollment.model.js';

export async function createCourse(req, res) {
  try {
    const { name, description, schedule } = req.body;
    const course = await Course.create({
      name,
      description,
      schedule
    });
    return res.status(201).json(course);
  } catch (error) {
    return res
      .status(500)
      .json({ error: 'Error creando curso', detail: error.message });
  }
}

export async function listCourses(req, res) {
  try {
    const { includeDeleted } = req.query;
    const filter = {};
    if (!includeDeleted) {
      filter.deletedAt = null;
    }
    const courses = await Course.find(filter).lean();
    return res.status(200).json(courses);
  } catch (error) {
    return res
      .status(500)
      .json({ error: 'Error listando cursos', detail: error.message });
  }
}

export async function getCourseById(req, res) {
  try {
    const { id } = req.params;
    const course = await Course.findById(id).lean();
    if (!course) {
      return res.status(404).json({ error: 'Curso no encontrado' });
    }
    return res.status(200).json(course);
  } catch (error) {
    return res
      .status(500)
      .json({ error: 'Error obteniendo curso', detail: error.message });
  }
}

export async function updateCourse(req, res) {
  try {
    const { id } = req.params;
    const { name, description, schedule } = req.body;
    const course = await Course.findByIdAndUpdate(
      id,
      {
        $set: {
          ...(name !== undefined && { name }),
          ...(description !== undefined && { description }),
          ...(schedule !== undefined && { schedule })
        }
      },
      { new: true }
    ).lean();
    if (!course) {
      return res.status(404).json({ error: 'Curso no encontrado' });
    }
    return res.status(200).json(course);
  } catch (error) {
    return res
      .status(500)
      .json({ error: 'Error actualizando curso', detail: error.message });
  }
}

export async function softDeleteCourse(req, res) {
  try {
    const { id } = req.params;
    const course = await Course.findByIdAndUpdate(
      id,
      { $set: { deletedAt: new Date() } },
      { new: true }
    ).lean();
    if (!course) {
      return res.status(404).json({ error: 'Curso no encontrado' });
    }
    return res
      .status(200)
      .json({ message: 'Curso eliminado logicamente', course });
  } catch (error) {
    return res.status(500).json({
      error: 'Error en soft delete de curso',
      detail: error.message
    });
  }
}

export async function deleteCourse(req, res) {
  try {
    const { id } = req.params;
    const course = await Course.findByIdAndDelete(id);
    if (!course) {
      return res.status(404).json({ error: 'Curso no encontrado' });
    }
    await Enrollment.deleteMany({ course: id });
    return res.status(200).json({
      message: 'Curso eliminado y sus inscripciones en cascada'
    });
  } catch (error) {
    return res
      .status(500)
      .json({ error: 'Error eliminando curso', detail: error.message });
  }
}
