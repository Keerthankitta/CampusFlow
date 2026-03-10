import { useState, useEffect, useCallback } from 'react'
import AdminLogin from './components/AdminLogin'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Dashboard from './components/Dashboard'
import StudentTable from './components/StudentTable'
import StudentForm from './components/StudentForm'
import SearchBar from './components/SearchBar'
import Loading from './components/Loading'
import Modal from './components/Modal'
import ConfirmModal from './components/ConfirmModal'
import StudentDetailsModal from './components/StudentDetailsModal'
import ExportDropdown from './components/ExportDropdown'
import Toast from './components/Toast'

const STORAGE_KEY = 'students_data'
const AUTH_KEY = 'admin_authenticated'
const DARK_KEY = 'dark_mode'
const DEPARTMENTS = ['Computer Science', 'Engineering', 'Business', 'Arts', 'Science', 'Medicine', 'Law', 'Other']

const migrateStudent = (s) => ({
  ...s,
  phone: s.phone ?? '',
  department: s.department ?? '',
  gender: s.gender ?? '',
  address: s.address ?? '',
})

const loadStudentsFromStorage = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      const parsed = JSON.parse(stored)
      return Array.isArray(parsed) ? parsed.map(migrateStudent) : []
    }
  } catch (e) {
    console.error('Failed to load students:', e)
  }
  return [
    { id: 1, name: 'John Doe', email: 'john@example.com', age: 22, phone: '+1 555 123 4567', department: 'Computer Science', gender: 'Male', address: '123 Tech Ave, San Francisco' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', age: 21, phone: '+1 555 987 6543', department: 'Engineering', gender: 'Female', address: '456 Innovation Blvd, Austin' },
  ]
}

const saveStudentsToStorage = (students) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(students))
}

const formatTime = () => {
  const d = new Date()
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(() => localStorage.getItem(AUTH_KEY) === 'true')
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem(DARK_KEY) === 'true')
  const [activeTab, setActiveTab] = useState('dashboard')
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [departmentFilter, setDepartmentFilter] = useState('')
  const [editingStudent, setEditingStudent] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [detailsStudent, setDetailsStudent] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [toast, setToast] = useState(null)
  const [activities, setActivities] = useState([])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
    localStorage.setItem(DARK_KEY, darkMode ? 'true' : '')
  }, [darkMode])

  useEffect(() => {
    const timer = setTimeout(() => {
      setStudents(loadStudentsFromStorage())
      setLoading(false)
    }, 1500)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    saveStudentsToStorage(students)
  }, [students])

  const addActivity = useCallback((type, text) => {
    setActivities((prev) => [{ type, text, time: formatTime() }, ...prev].slice(0, 20))
  }, [])

  const filteredStudents = students.filter((s) => {
    const matchSearch = !searchTerm.trim() || [s.name, s.email, s.phone, s.department, s.address]
      .filter(Boolean)
      .some((v) => v.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchDept = !departmentFilter || (s.department || '') === departmentFilter
    return matchSearch && matchDept
  })

  const showToast = (text, type = 'success') => {
    setToast({ text, type })
  }

  const handleAddStudent = (studentData) => {
    const newId = students.length > 0 ? Math.max(...students.map((s) => s.id)) + 1 : 1
    const newStudent = { id: newId, ...studentData }
    setStudents((prev) => [...prev, newStudent])
    setShowForm(false)
    addActivity('added', `Added student: ${newStudent.name}`)
    showToast('Student added successfully!')
  }

  const handleEditStudent = (studentData) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === editingStudent.id ? { ...s, ...studentData } : s))
    )
    setEditingStudent(null)
    setShowForm(false)
    addActivity('updated', `Updated student: ${studentData.name}`)
    showToast('Student updated successfully!')
  }

  const handleDeleteStudent = (id) => {
    const s = students.find((x) => x.id === id)
    setStudents((prev) => prev.filter((x) => x.id !== id))
    setDeleteTarget(null)
    if (s) addActivity('deleted', `Deleted student: ${s.name}`)
    showToast('Student deleted successfully!')
  }

  const handleEditClick = (student) => {
    setEditingStudent(student)
    setDetailsStudent(null)
    setShowForm(true)
  }

  const handleAddClick = () => {
    setEditingStudent(null)
    setShowForm(true)
  }

  const handleFormCancel = () => {
    setEditingStudent(null)
    setShowForm(false)
  }

  if (!isLoggedIn) {
    return <AdminLogin onLogin={() => { localStorage.setItem(AUTH_KEY, 'true'); setIsLoggedIn(true) }} />
  }

  return (
    <div className="app">
      <Sidebar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onLogout={() => { localStorage.removeItem(AUTH_KEY); setIsLoggedIn(false) }}
      />

      <div className="content">
        <Header
          title={activeTab === 'dashboard' ? 'Dashboard' : 'Students'}
          subtitle={activeTab === 'dashboard' ? 'Overview of your student records' : 'Manage your student records'}
          darkMode={darkMode}
          onToggleDark={() => setDarkMode((d) => !d)}
        />

        {toast && (
          <Toast
            message={toast.text}
            type={toast.type}
            onClose={() => setToast(null)}
          />
        )}

        {loading ? (
          <Loading />
        ) : (
          <main className="main">
            {activeTab === 'dashboard' && (
              <Dashboard
                students={students}
                activities={activities}
                onViewStudent={(s) => setDetailsStudent(s)}
              />
            )}

            {activeTab === 'students' && (
              <>
                <div className="controls-bar">
                  <SearchBar
                    value={searchTerm}
                    onChange={setSearchTerm}
                    placeholder="Search by name, email, phone, department..."
                  />
                  <select
                    className="dept-filter"
                    value={departmentFilter}
                    onChange={(e) => setDepartmentFilter(e.target.value)}
                  >
                    <option value="">All Departments</option>
                    {DEPARTMENTS.map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                  <div className="buttons">
                    <button className="btn btn-primary" onClick={handleAddClick}>
                      + Add Student
                    </button>
                    <ExportDropdown students={filteredStudents} />
                  </div>
                </div>

                {showForm && (
                  <StudentForm
                    student={editingStudent}
                    onSubmit={editingStudent ? handleEditStudent : handleAddStudent}
                    onCancel={handleFormCancel}
                  />
                )}

                <StudentTable
                  students={filteredStudents}
                  onEdit={handleEditClick}
                  onDelete={(id) => setDeleteTarget(id)}
                  onRowClick={(s) => setDetailsStudent(s)}
                />
              </>
            )}
          </main>
        )}
      </div>

      <StudentDetailsModal
        student={detailsStudent}
        isOpen={!!detailsStudent}
        onClose={() => setDetailsStudent(null)}
        onEdit={handleEditClick}
      />

      <ConfirmModal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => handleDeleteStudent(deleteTarget)}
        title="Delete Student"
        message="Are you sure you want to delete this student? This action cannot be undone."
        confirmText="Delete"
        variant="danger"
      />
    </div>
  )
}

export default App
