import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { mockAnalyticsData } from '../services/mockData'
import Card from '../components/Card'

const Analytics = () => {
  const COLORS = ['#EC4899', '#8B5CF6', '#3B82F6', '#10B981']

  return (
    <div className="space-y-6">
      <Card>
        <h3 className="text-xl font-bold text-gray-800 mb-6">Cycle Length Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={mockAnalyticsData.cycleLengths}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis domain={[25, 32]} />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="length" stroke="#EC4899" strokeWidth={2} name="Cycle Length (days)" />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="text-xl font-bold text-gray-800 mb-6">Symptom Frequency</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={mockAnalyticsData.symptomFrequency}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="count" fill="#8B5CF6" name="Occurrences" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h3 className="text-xl font-bold text-gray-800 mb-6">Mood Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={mockAnalyticsData.moodTrends}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {mockAnalyticsData.moodTrends.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <Card>
        <h3 className="text-xl font-bold text-gray-800 mb-4">Health Insights</h3>
        <div className="space-y-4">
          <div className="p-4 bg-green-50 border-l-4 border-green-500 rounded">
            <h4 className="font-semibold text-green-800">Regular Cycle Pattern</h4>
            <p className="text-green-700 text-sm mt-1">Your cycle has been consistent over the past 6 months, averaging 28 days.</p>
          </div>
          <div className="p-4 bg-blue-50 border-l-4 border-blue-500 rounded">
            <h4 className="font-semibold text-blue-800">Most Common Symptoms</h4>
            <p className="text-blue-700 text-sm mt-1">Cramps and fatigue are your most frequent symptoms. Consider tracking triggers.</p>
          </div>
          <div className="p-4 bg-purple-50 border-l-4 border-purple-500 rounded">
            <h4 className="font-semibold text-purple-800">Mood Patterns</h4>
            <p className="text-purple-700 text-sm mt-1">You tend to feel happier during the follicular phase. Plan important activities accordingly.</p>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default Analytics
