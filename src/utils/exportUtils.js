import * as XLSX from 'xlsx'

const STUDENT_COLS = ['Name', 'Email', 'Phone', 'Age', 'Gender', 'Department', 'Address']

export function toExportData(students) {
  return students.map((s) => ({
    Name: s.name,
    Email: s.email,
    Phone: s.phone || '',
    Age: s.age,
    Gender: s.gender || '',
    Department: s.department || '',
    Address: s.address || '',
  }))
}

export function exportToExcel(students, filename = 'students.xlsx') {
  const data = toExportData(students)
  const ws = XLSX.utils.json_to_sheet(data)
  const wb = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(wb, ws, 'Students')
  XLSX.writeFile(wb, filename)
}

export function exportToCSV(students, filename = 'students.csv') {
  const data = toExportData(students)
  const ws = XLSX.utils.json_to_sheet(data)
  const csv = XLSX.utils.sheet_to_csv(ws)
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = filename
  link.click()
  URL.revokeObjectURL(link.href)
}
