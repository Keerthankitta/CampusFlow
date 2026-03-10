import { useState, useEffect } from 'react'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_REGEX = /^[\d\s\-\+\(\)]{7,18}$/
const DEPARTMENTS = ['Computer Science', 'Engineering', 'Business', 'Arts', 'Science', 'Medicine', 'Law', 'Other']

function StudentForm({ student, onSubmit, onCancel }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [age, setAge] = useState('')
  const [phone, setPhone] = useState('')
  const [department, setDepartment] = useState('')
  const [gender, setGender] = useState('')
  const [address, setAddress] = useState('')
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (student) {
      setName(student.name || '')
      setEmail(student.email || '')
      setAge(String(student.age ?? ''))
      setPhone(student.phone || '')
      setDepartment(student.department || '')
      setGender(student.gender || '')
      setAddress(student.address || '')
    } else {
      setName('')
      setEmail('')
      setAge('')
      setPhone('')
      setDepartment('')
      setGender('')
      setAddress('')
    }
    setErrors({})
  }, [student])

  const validate = () => {
    const newErrors = {}
    if (!name.trim()) newErrors.name = 'Name is required.'
    if (!email.trim()) newErrors.email = 'Email is required.'
    else if (!EMAIL_REGEX.test(email)) newErrors.email = 'Invalid email format.'
    if (!age.trim()) newErrors.age = 'Age is required.'
    else {
      const num = parseInt(age, 10)
      if (isNaN(num) || num < 1 || num > 150) {
        newErrors.age = 'Age must be between 1 and 150.'
      }
    }
    if (phone.trim() && !PHONE_REGEX.test(phone)) {
      newErrors.phone = 'Invalid phone format.'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    onSubmit({
      name: name.trim(),
      email: email.trim(),
      age: parseInt(age, 10),
      phone: phone.trim() || '',
      department: department || '',
      gender: gender || '',
      address: address.trim() || '',
    })
  }

  return (
    <div className="form-container">
      <h2>{student ? 'Edit Student' : 'Add Student'}</h2>
      <form onSubmit={handleSubmit} className="student-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="name">Full Name *</label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. John Doe"
              className={errors.name ? 'error' : ''}
            />
            {errors.name && <span className="error-text">{errors.name}</span>}
          </div>
          <div className="form-group">
            <label htmlFor="email">Email *</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. john@example.com"
              className={errors.email ? 'error' : ''}
            />
            {errors.email && <span className="error-text">{errors.email}</span>}
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="age">Age *</label>
            <input
              id="age"
              type="number"
              min="1"
              max="150"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="e.g. 22"
              className={errors.age ? 'error' : ''}
            />
            {errors.age && <span className="error-text">{errors.age}</span>}
          </div>
          <div className="form-group">
            <label htmlFor="phone">Phone</label>
            <input
              id="phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g. +1 234 567 8900"
              className={errors.phone ? 'error' : ''}
            />
            {errors.phone && <span className="error-text">{errors.phone}</span>}
          </div>
          <div className="form-group">
            <label htmlFor="gender">Gender</label>
            <select
              id="gender"
              value={gender}
              onChange={(e) => setGender(e.target.value)}
            >
              <option value="">Select</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="department">Department</label>
            <select
              id="department"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
            >
              <option value="">Select</option>
              {DEPARTMENTS.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="form-group form-group-full">
          <label htmlFor="address">Address</label>
          <input
            id="address"
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="e.g. 123 Main St, City, Country"
            className={errors.address ? 'error' : ''}
          />
          {errors.address && <span className="error-text">{errors.address}</span>}
        </div>
        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {student ? 'Update Student' : 'Add Student'}
          </button>
          <button type="button" className="btn btn-outline" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}

export default StudentForm
