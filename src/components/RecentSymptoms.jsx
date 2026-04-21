import Card from './Card'

const RecentSymptoms = ({ symptoms }) => {
  const recentSymptoms = symptoms.slice(0, 3)

  return (
    <Card>
      <h3 className="text-lg font-semibold text-gray-700 mb-4">Recent Symptoms</h3>
      <div className="space-y-3">
        {recentSymptoms.length > 0 ? (
          recentSymptoms.map(symptom => (
            <div key={symptom.id} className="border-l-4 border-primary pl-3 py-2">
              <div className="text-sm text-gray-500">{new Date(symptom.date).toLocaleDateString()}</div>
              <div className="flex flex-wrap gap-2 mt-1">
                {symptom.symptoms.map((s, idx) => (
                  <span key={idx} className="px-2 py-1 bg-pink-100 text-pink-700 rounded-full text-xs">
                    {s}
                  </span>
                ))}
              </div>
              {symptom.notes && <div className="text-sm text-gray-600 mt-1">{symptom.notes}</div>}
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-center py-4">No symptoms logged yet</p>
        )}
      </div>
    </Card>
  )
}

export default RecentSymptoms
