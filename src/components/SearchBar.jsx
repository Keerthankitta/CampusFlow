import { FiSearch } from 'react-icons/fi'

function SearchBar({ value, onChange, placeholder }) {
  return (
    <div className="search-bar">
      <FiSearch className="search-icon" size={18} />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="search-input"
        aria-label="Search students"
      />
    </div>
  )
}

export default SearchBar
