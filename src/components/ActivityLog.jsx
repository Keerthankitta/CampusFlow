import { FiUserPlus, FiEdit2, FiTrash2 } from 'react-icons/fi'

const ICONS = {
  added: FiUserPlus,
  updated: FiEdit2,
  deleted: FiTrash2,
}

const COLORS = {
  added: 'activity-added',
  updated: 'activity-updated',
  deleted: 'activity-deleted',
}

function ActivityLog({ activities }) {
  if (!activities?.length) {
    return (
      <div className="activity-log empty">
        <p>No activity yet</p>
      </div>
    )
  }

  return (
    <div className="activity-log">
      <div className="activity-timeline">
        {activities.slice(0, 10).map((item, i) => {
          const Icon = ICONS[item.type] || FiUserPlus
          return (
            <div key={i} className={`activity-item ${COLORS[item.type] || ''}`}>
              <div className="activity-icon">
                <Icon size={14} />
              </div>
              <div className="activity-content">
                <span className="activity-text">{item.text}</span>
                <span className="activity-time">{item.time}</span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default ActivityLog
