import { FiUsers, FiTrendingUp, FiLayers, FiActivity } from 'react-icons/fi'
import { StudentsByDepartment, AgeDistribution } from './Charts'
import ActivityLog from './ActivityLog'
import { getAvatarInitials, getAvatarColor } from '../utils/avatarGenerator'

function StatCard({ icon: Icon, label, value, gradient }) {
  return (
    <div className={`stat-card stat-card-animated ${gradient}`}>
      <div className="stat-icon-wrap">
        <Icon size={24} />
      </div>
      <div className="stat-content">
        <span className="stat-value">{value}</span>
        <span className="stat-label">{label}</span>
      </div>
    </div>
  )
}

function RecentStudents({ students, onViewStudent }) {
  const recent = [...students].reverse().slice(0, 5)
  if (!recent.length) return null

  return (
    <div className="recent-card">
      <h4>Recent Students</h4>
      <div className="recent-list">
        {recent.map((s) => (
          <button
            key={s.id}
            className="recent-item"
            onClick={() => onViewStudent(s)}
          >
            <div
              className="avatar-sm"
              style={{ backgroundColor: getAvatarColor(s.name) }}
            >
              {getAvatarInitials(s.name)}
            </div>
            <div className="recent-info">
              <span className="recent-name">{s.name}</span>
              <span className="recent-dept">{s.department || '—'}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}

function Dashboard({ students, activities, onViewStudent }) {
  const total = students.length
  const avgAge = total
    ? Math.round(students.reduce((a, s) => a + (s.age || 0), 0) / total)
    : 0
  const deptSet = new Set(students.map((s) => s.department).filter(Boolean))
  const deptCount = deptSet.size

  return (
    <div className="dashboard-grid">
      <div className="stats-row">
        <StatCard
          icon={FiUsers}
          label="Total Students"
          value={total}
          gradient="gradient-1"
        />
        <StatCard
          icon={FiTrendingUp}
          label="Average Age"
          value={avgAge}
          gradient="gradient-2"
        />
        <StatCard
          icon={FiLayers}
          label="Departments"
          value={deptCount}
          gradient="gradient-3"
        />
        <StatCard
          icon={FiActivity}
          label="Active Students"
          value={total}
          gradient="gradient-4"
        />
      </div>

      <div className="charts-row">
        <StudentsByDepartment students={students} />
        <AgeDistribution students={students} />
      </div>

      <div className="bottom-row">
        <RecentStudents students={students} onViewStudent={onViewStudent} />
        <div className="activity-card">
          <h4>Activity Log</h4>
          <ActivityLog activities={activities} />
        </div>
      </div>
    </div>
  )
}

export default Dashboard
