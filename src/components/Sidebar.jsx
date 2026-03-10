import { FiGrid, FiUsers, FiLogOut } from 'react-icons/fi'

function Sidebar({ activeTab, onTabChange, onLogout }) {
  return (
    <aside className="sidebar">
      <div className="logo">
        <span className="logo-icon">🎓</span>
        <h1>CampusFlow</h1>
        <p>Management System</p>
      </div>
      <nav className="nav-links">
        <button
          className={`nav-link ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => onTabChange('dashboard')}
        >
          <FiGrid size={18} />
          Dashboard
        </button>
        <button
          className={`nav-link ${activeTab === 'students' ? 'active' : ''}`}
          onClick={() => onTabChange('students')}
        >
          <FiUsers size={18} />
          Students
        </button>
      </nav>
      <button className="btn-logout" onClick={onLogout}>
        <FiLogOut size={18} />
        Logout
      </button>
    </aside>
  )
}

export default Sidebar
