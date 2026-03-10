import Modal from './Modal'
import { getAvatarInitials, getAvatarColor } from '../utils/avatarGenerator'
import { FiMail, FiPhone, FiMapPin, FiEdit2 } from 'react-icons/fi'

function StudentDetailsModal({ student, isOpen, onClose, onEdit }) {
  if (!student) return null

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Student Details">
      <div className="student-details">
        <div className="details-header">
          <div
            className="avatar-lg"
            style={{ backgroundColor: getAvatarColor(student.name) }}
          >
            {getAvatarInitials(student.name)}
          </div>
          <h3>{student.name}</h3>
          <button className="btn btn-primary" onClick={() => { onEdit(student); onClose() }}>
            <FiEdit2 size={16} />
            Edit Student
          </button>
        </div>
        <div className="details-grid">
          <div className="detail-item">
            <FiMail />
            <div>
              <span className="detail-label">Email</span>
              <span>{student.email || '—'}</span>
            </div>
          </div>
          <div className="detail-item">
            <FiPhone />
            <div>
              <span className="detail-label">Phone</span>
              <span>{student.phone || '—'}</span>
            </div>
          </div>
          <div className="detail-item">
            <span className="detail-icon">Age</span>
            <div>
              <span className="detail-label">Age</span>
              <span>{student.age ?? '—'}</span>
            </div>
          </div>
          <div className="detail-item">
            <span className="detail-icon">Gender</span>
            <div>
              <span className="detail-label">Gender</span>
              <span>{student.gender || '—'}</span>
            </div>
          </div>
          <div className="detail-item full">
            <span className="detail-icon">Dept</span>
            <div>
              <span className="detail-label">Department</span>
              <span>{student.department || '—'}</span>
            </div>
          </div>
          <div className="detail-item full">
            <FiMapPin />
            <div>
              <span className="detail-label">Address</span>
              <span>{student.address || '—'}</span>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  )
}

export default StudentDetailsModal
