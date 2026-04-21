import { useState } from 'react'
import { useSymptoms } from '../context/SymptomsContext'
import { symptomsList } from '../services/mockData'

const Symptoms = () => {
  const { symptoms, addSymptom, getTodaySymptoms } = useSymptoms()
  const [selectedSymptoms, setSelectedSymptoms] = useState([])
  const [notes, setNotes] = useState('')
  const todaySymptoms = getTodaySymptoms()

  const handleSymptomToggle = (symptom) => {
    if (selectedSymptoms.includes(symptom)) {
      setSelectedSymptoms(selectedSymptoms.filter(s => s !== symptom))
    } else {
      setSelectedSymptoms([...selectedSymptoms, symptom])
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (selectedSymptoms.length > 0) {
      addSymptom({
        date: new Date().toISOString().split('T')[0],
        symptoms: selectedSymptoms,
        notes
      })
      setSelectedSymptoms([])
      setNotes('')
      alert('Symptoms saved successfully!')
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Log Today's Symptoms</h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-700 mb-4">Select Symptoms</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {symptomsList.map(symptom => (
                <label
                  key={symptom}
                  className={`flex items-center p-3 border-2 rounded-lg cursor-pointer transition-colors ${
                    selectedSymptoms.includes(symptom)
                      ? 'border-primary bg-pink-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={selectedSymptoms.includes(symptom)}
                    onChange={() => handleSymptomToggle(symptom)}
                    className="mr-3 w-5 h-5 text-primary"
                  />
                  <span className="text-gray-700">{symptom}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="notes" className="block text-lg font-semibold text-gray-700 mb-2">
              Additional Notes
            </label>
            <textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows="4"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Any additional details about how you're feeling..."
            />
          </div>

          <button
            type="submit"
            className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-pink-600 transition-colors"
          >
            Save Symptoms
          </button>
        </form>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Symptom History</h2>
        
        {symptoms.length > 0 ? (
          <div className="space-y-4">
            {symptoms.map(symptom => (
              <div key={symptom.id} className="border-l-4 border-primary pl-4 py-3 bg-gray-50 rounded">
                <div className="flex justify-between items-start mb-2">
                  <span className="font-semibold text-gray-800">
                    {new Date(symptom.date).toLocaleDateString('en-US', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2 mb-2">
                  {symptom.symptoms.map((s, idx) => (
                    <span key={idx} className="px-3 py-1 bg-primary text-white rounded-full text-sm">
                      {s}
                    </span>
                  ))}
                </div>
                {symptom.notes && (
                  <p className="text-gray-600 text-sm mt-2">{symptom.notes}</p>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center py-8">No symptoms logged yet</p>
        )}
      </div>
    </div>
  )
}

export default Symptoms
