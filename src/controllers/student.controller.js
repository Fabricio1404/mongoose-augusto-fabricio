import { Student } from '../models/student.model.js';
import { Enrollment } from '../models/enrollment.model.js';
import { StudentProfile } from '../models/studentProfile.model.js';

export async function createStudent(req, res) {
  try {
    const { name, email, address } = req.body;
    const student = await Student.create({
      name,
      email,
      address
    });
    return res.status(201).json(student);
  } catch (error) {
    return res
      .status(500)
      .json({ error: 'Error creando estudiante', detail: error.message });
  }
}

export async function listStudents(req, res) {
  try {
    const { includeDeleted } = req.query;
    const filter = {};
    if (!includeDeleted) {
      filter.deletedAt = null;
    }
    const students = await Student.find(filter).lean();
    return res.status(200).json(students);
  } catch (error) {
    return res
      .status(500)
      .json({ error: 'Error listando estudiantes', detail: error.message });
  }
}

export async function getStudentById(req, res) {
  try {
    const { id } = req.params;
    const student = await Student.findById(id).populate('profile').lean();
    if (!student) {
      return res.status(404).json({ error: 'Estudiante no encontrado' });
    }
    return res.status(200).json(student);
  } catch (error) {
    return res
      .status(500)
      .json({ error: 'Error obteniendo estudiante', detail: error.message });
  }
}

export async function updateStudent(req, res) {
  try {
    const { id } = req.params;
    const { name, email, address } = req.body;
    const student = await Student.findByIdAndUpdate(
      id,
      {
        $set: {
          ...(name !== undefined && { name }),
          ...(email !== undefined && { email }),
          ...(address !== undefined && { address })
        }
      },
      { new: true }
    ).lean();
    if (!student) {
      return res.status(404).json({ error: 'Estudiante no encontrado' });
    }
    return res.status(200).json(student);
  } catch (error) {
    return res
      .status(500)
      .json({ error: 'Error actualizando estudiante', detail: error.message });
  }
}

export async function softDeleteStudent(req, res) {
  try {
    const { id } = req.params;
    const student = await Student.findByIdAndUpdate(
      id,
      { $set: { deletedAt: new Date() } },
      { new: true }
    ).lean();
    if (!student) {
      return res.status(404).json({ error: 'Estudiante no encontrado' });
    }
    return res
      .status(200)
      .json({ message: 'Estudiante eliminado logicamente', student });
  } catch (error) {
    return res.status(500).json({
      error: 'Error en soft delete de estudiante',
      detail: error.message
    });
  }
}

export async function deleteStudent(req, res) {
  try {
    const { id } = req.params;
    const student = await Student.findByIdAndDelete(id);
    if (!student) {
      return res.status(404).json({ error: 'Estudiante no encontrado' });
    }
    await Promise.all([
      Enrollment.deleteMany({ student: id }),
      StudentProfile.deleteOne({ student: id })
    ]);
    return res.status(200).json({
      message:
        'Estudiante eliminado definitivamente y relaciones en cascada removidas'
    });
  } catch (error) {
    return res
      .status(500)
      .json({ error: 'Error eliminando estudiante', detail: error.message });
  }
}
