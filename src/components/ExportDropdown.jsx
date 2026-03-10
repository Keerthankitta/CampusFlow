import { useState, useRef, useEffect } from 'react'
import { FiDownload, FiFileText, FiPrinter } from 'react-icons/fi'
import { exportToExcel, exportToCSV } from '../utils/exportUtils'

function ExportDropdown({ students }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('click', handleClick)
    return () => document.removeEventListener('click', handleClick)
  }, [])

  const handlePrint = () => {
    const printWindow = window.open('', '_blank')
    const data = students
      .map(
        (s) =>
          `${s.name}\t${s.email}\t${s.phone}\t${s.age}\t${s.gender}\t${s.department}\t${s.address || ''}`
      )
      .join('\n')
    const headers = 'Name\tEmail\tPhone\tAge\tGender\tDepartment\tAddress'
    printWindow.document.write(
      `<pre style="font-family:monospace;padding:20px;">${headers}\n${data}</pre>`
    )
    printWindow.document.close()
    printWindow.print()
    printWindow.close()
    setOpen(false)
  }

  return (
    <div className="export-dropdown" ref={ref}>
      <button
        className="btn btn-secondary"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <FiDownload size={16} />
        Export
      </button>
      {open && (
        <div className="export-menu">
          <button
            onClick={() => {
              exportToExcel(students)
              setOpen(false)
            }}
          >
            <FiFileText /> Download Excel
          </button>
          <button
            onClick={() => {
              exportToCSV(students)
              setOpen(false)
            }}
          >
            <FiFileText /> Download CSV
          </button>
          <button onClick={handlePrint}>
            <FiPrinter /> Print Table
          </button>
        </div>
      )}
    </div>
  )
}

export default ExportDropdown
