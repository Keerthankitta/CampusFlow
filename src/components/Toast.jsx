import { useEffect } from 'react'
import { FiCheckCircle, FiXCircle } from 'react-icons/fi'

function Toast({ message, type = 'success', onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3000)
    return () => clearTimeout(t)
  }, [onClose])

  const Icon = type === 'success' ? FiCheckCircle : FiXCircle

  return (
    <div className={`toast toast-${type}`}>
      <Icon size={20} />
      <span>{message}</span>
    </div>
  )
}

export default Toast
