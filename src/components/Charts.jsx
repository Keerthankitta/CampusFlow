import { BarChart, Bar, XAxis, YAxis, PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'

const CHART_COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f97316', '#22c55e', '#14b8a6', '#eab308', '#ef4444']

export function StudentsByDepartment({ students }) {
  const deptCount = {}
  students.forEach((s) => {
    const d = s.department || 'Other'
    deptCount[d] = (deptCount[d] || 0) + 1
  })
  const data = Object.entries(deptCount).map(([name, count]) => ({ name, count }))
  if (!data.length) return null

  return (
    <div className="chart-card">
      <h4>Students by Department</h4>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data} margin={{ top: 5, right: 5, left: 0, bottom: 5 }}>
          <XAxis dataKey="name" tick={{ fontSize: 11 }} />
          <YAxis allowDecimals={false} />
          <Tooltip />
          <Bar dataKey="count" fill="#6366f1" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export function AgeDistribution({ students }) {
  const buckets = { '18-22': 0, '23-27': 0, '28-32': 0, '33+': 0 }
  students.forEach((s) => {
    const a = s.age || 0
    if (a <= 22) buckets['18-22']++
    else if (a <= 27) buckets['23-27']++
    else if (a <= 32) buckets['28-32']++
    else buckets['33+']++
  })
  const data = Object.entries(buckets).map(([name, value]) => ({ name, value }))

  return (
    <div className="chart-card">
      <h4>Age Distribution</h4>
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={50}
            outerRadius={80}
            paddingAngle={2}
            label={(e) => `${e.name}: ${e.value}`}
          >
            {data.map((_, i) => (
              <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}
