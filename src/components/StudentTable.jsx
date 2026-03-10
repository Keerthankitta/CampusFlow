import { useState, useEffect } from 'react'
import { FiEdit2, FiTrash2, FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { getAvatarInitials, getAvatarColor } from '../utils/avatarGenerator'

const PER_PAGE = 10

function StudentTable({ students, onEdit, onDelete, onRowClick }) {
  const [page, setPage] = useState(1)
  const totalPages = Math.max(1, Math.ceil(students.length / PER_PAGE))
  const start = (page - 1) * PER_PAGE
  const pageData = students.slice(start, start + PER_PAGE)

  useEffect(() => {
    if (page > totalPages && page > 1) setPage(totalPages)
  }, [page, totalPages])

  if (!students.length) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📋</div>
        <p>No students found.</p>
        <span>Try adjusting your search or add a new student.</span>
      </div>
    )
  }

  return (
    <div className="table-card">
      <div className="table-header">
        <h3>Student Records</h3>
        <span className="table-count">
          {students.length} student{students.length !== 1 ? 's' : ''}
        </span>
      </div>
      <div className="table-container">
        <table className="student-table">
          <thead>
            <tr>
              <th>Student</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Age</th>
              <th>Gender</th>
              <th>Department</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {pageData.map((student) => (
              <tr
                key={student.id}
                className="clickable-row"
                onClick={() => onRowClick?.(student)}
              >
                <td>
                  <div className="cell-student">
                    <div
                      className="avatar-sm"
                      style={{ backgroundColor: getAvatarColor(student.name) }}
                    >
                      {getAvatarInitials(student.name)}
                    </div>
                    <span className="name-text">{student.name}</span>
                  </div>
                </td>
                <td>{student.email || '—'}</td>
                <td>{student.phone || '—'}</td>
                <td><span className="badge badge-age">{student.age}</span></td>
                <td>
                  {student.gender ? (
                    <span className="badge badge-gender">{student.gender}</span>
                  ) : (
                    '—'
                  )}
                </td>
                <td>
                  {student.department ? (
                    <span className="badge badge-dept">{student.department}</span>
                  ) : (
                    '—'
                  )}
                </td>
                <td onClick={(e) => e.stopPropagation()}>
                  <div className="actions">
                    <button
                      className="btn-icon btn-edit"
                      onClick={() => onEdit(student)}
                      title="Edit"
                    >
                      <FiEdit2 size={16} />
                    </button>
                    <button
                      className="btn-icon btn-delete"
                      onClick={() => onDelete(student.id)}
                      title="Delete"
                    >
                      <FiTrash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {totalPages > 1 && (
        <div className="pagination">
          <button
            className="btn-icon"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page <= 1}
          >
            <FiChevronLeft size={20} />
          </button>
          <span className="page-info">
            Page {page} of {totalPages}
          </span>
          <button
            className="btn-icon"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page >= totalPages}
          >
            <FiChevronRight size={20} />
          </button>
        </div>
      )}
    </div>
  )
}

export default StudentTable
