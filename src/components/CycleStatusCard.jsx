import Card from './Card'

const CycleStatusCard = ({ currentDay, cycleLength }) => {
  const getPhase = (day) => {
    if (day <= 5) return { name: 'Menstrual', color: 'text-red-600' }
    if (day <= 13) return { name: 'Follicular', color: 'text-blue-600' }
    if (day <= 15) return { name: 'Ovulation', color: 'text-green-600' }
    return { name: 'Luteal', color: 'text-purple-600' }
  }

  const phase = getPhase(currentDay)

  return (
    <Card>
      <h3 className="text-lg font-semibold text-gray-700 mb-4">Current Cycle Status</h3>
      <div className="text-center">
        <div className="text-5xl font-bold text-primary mb-2">Day {currentDay}</div>
        <div className={`text-xl font-medium ${phase.color}`}>{phase.name} Phase</div>
        <div className="text-gray-500 mt-2">of {cycleLength} day cycle</div>
      </div>
    </Card>
  )
}

export default CycleStatusCard
