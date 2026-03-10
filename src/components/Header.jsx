import { FiSun, FiMoon } from 'react-icons/fi'

function Header({ title, subtitle, darkMode, onToggleDark }) {
  return (
    <header className="header">
      <div className="header-left">
        <h2>{title}</h2>
        {subtitle && <p className="header-sub">{subtitle}</p>}
      </div>
      <button
        className="theme-toggle"
        onClick={onToggleDark}
        aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
      >
        {darkMode ? <FiSun size={20} /> : <FiMoon size={20} />}
      </button>
    </header>
  )
}

export default Header
