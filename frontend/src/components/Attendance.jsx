import React from 'react';

const statusLabel = (status) => {
  if (status === 'Cumplió') return 'Asistió';
  if (status === 'No cumplió') return 'Faltó';
  if (status === 'Justificado') return 'Justificado';
  return 'Pendiente';
};

const badgeClass = (status) => {
  if (status === 'Cumplió') return 'badge-success';
  if (status === 'No cumplió') return 'badge-danger';
  if (status === 'Justificado') return 'badge-warning';
  return 'badge-warning';
};

export default function Attendance({ attendanceStudents, onUpdateStudent, selectedDate }) {
  const summary = attendanceStudents.reduce(
    (acc, student) => {
      if (student.status === 'Cumplió') acc.asistio += 1;
      else if (student.status === 'No cumplió') acc.falto += 1;
      else if (student.status === 'Justificado') acc.justificado += 1;
      else acc.pendiente += 1;
      return acc;
    },
    { asistio: 0, falto: 0, justificado: 0, pendiente: 0 }
  );

  return (
    <div className="attendance-screen">
      <div className="attendance-header">
        <div>
          <h2>📋 Registro de Asistencias</h2>
          <p>Fecha: <strong>{selectedDate}</strong></p>
        </div>
        <div className="attendance-summary">
          <div><strong>{summary.asistio}</strong> Asistió</div>
          <div><strong>{summary.falto}</strong> Faltó</div>
          <div><strong>{summary.justificado}</strong> Justificado</div>
          <div><strong>{summary.pendiente}</strong> Pendiente</div>
        </div>
      </div>

      <div className="attendance-list">
        {attendanceStudents.map((student) => (
          <div key={student.id} className="attendance-card">
            <div className="attendance-card-top">
              <div>
                <span className="attendance-student-name">{student.name}</span>
                <span className={`status-badge ${badgeClass(student.status)}`}>{statusLabel(student.status)}</span>
              </div>
              {student.comment && (
                <span className="attendance-comment">{student.comment}</span>
              )}
            </div>

            <div className="attendance-actions">
              <button
                className="status-opt-btn"
                onClick={() => onUpdateStudent(student.id, { status: 'Cumplió' })}
              >
                ✅ Asistió
              </button>
              <button
                className="status-opt-btn"
                onClick={() => onUpdateStudent(student.id, { status: 'No cumplió' })}
              >
                ❌ Faltó
              </button>
              <button
                className="status-opt-btn"
                onClick={() => onUpdateStudent(student.id, { status: 'Justificado' })}
              >
                🟡 Justificado
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
