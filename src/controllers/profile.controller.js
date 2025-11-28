import { StudentProfile } from '../models/studentProfile.model.js';
import { Student } from '../models/student.model.js';

export async function createProfile(req, res) {
  try {
    const { studentId, dni, birthDate } = req.body;
    const student = await Student.findById(studentId);
    if (!student) {
      return res.status(404).json({ error: 'Estudiante no encontrado' });
    }
    if (student.profile) {
      return res
        .status(400)
        .json({ error: 'El estudiante ya tiene un perfil asociado' });
    }
    const profile = await StudentProfile.create({
      student: studentId,
      dni,
      birthDate
    });
    student.profile = profile._id;
    await student.save();
    return res.status(201).json(profile);
  } catch (error) {
    return res
      .status(500)
      .json({ error: 'Error creando perfil', detail: error.message });
  }
}

export async function getProfileById(req, res) {
  try {
    const { id } = req.params;
    const profile = await StudentProfile.findById(id)
      .populate('student')
      .lean();
    if (!profile) {
      return res.status(404).json({ error: 'Perfil no encontrado' });
    }
    return res.status(200).json(profile);
  } catch (error) {
    return res
      .status(500)
      .json({ error: 'Error obteniendo perfil', detail: error.message });
  }
}

export async function updateProfile(req, res) {
  try {
    const { id } = req.params;
    const { dni, birthDate } = req.body;
    const profile = await StudentProfile.findByIdAndUpdate(
      id,
      {
        $set: {
          ...(dni !== undefined && { dni }),
          ...(birthDate !== undefined && { birthDate })
        }
      },
      { new: true }
    ).lean();
    if (!profile) {
      return res.status(404).json({ error: 'Perfil no encontrado' });
    }
    return res.status(200).json(profile);
  } catch (error) {
    return res.status(500).json({
      error: 'Error actualizando perfil',
      detail: error.message
    });
  }
}

export async function deleteProfile(req, res) {
  try {
    const { id } = req.params;
    const profile = await StudentProfile.findByIdAndDelete(id);
    if (!profile) {
      return res.status(404).json({ error: 'Perfil no encontrado' });
    }
    await Student.findByIdAndUpdate(profile.student, {
      $unset: { profile: '' }
    });
    return res.status(200).json({ message: 'Perfil eliminado' });
  } catch (error) {
    return res.status(500).json({
      error: 'Error eliminando perfil',
      detail: error.message
    });
  }
}
