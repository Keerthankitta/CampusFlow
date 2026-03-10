import { FiAlertTriangle } from 'react-icons/fi'
import Modal from './Modal'

function ConfirmModal({ isOpen, onClose, onConfirm, title, message, confirmText = 'Delete', variant = 'danger' }) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="">
      <div className="confirm-modal">
        <div className={`confirm-icon confirm-icon-${variant}`}>
          <FiAlertTriangle size={32} />
        </div>
        <h4>{title}</h4>
        <p>{message}</p>
        <div className="confirm-actions">
          <button className="btn btn-outline" onClick={onClose}>
            Cancel
          </button>
          <button className={`btn btn-${variant}`} onClick={onConfirm}>
            {confirmText}
          </button>
        </div>
      </div>
    </Modal>
  )
}

export default ConfirmModal
