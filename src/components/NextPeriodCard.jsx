import Card from './Card'

const NextPeriodCard = ({ nextPeriod }) => {
  const daysUntil = Math.ceil((nextPeriod - new Date()) / (1000 * 60 * 60 * 24))
  
  return (
    <Card>
      <h3 className="text-lg font-semibold text-gray-700 mb-4">Next Period</h3>
      <div className="text-center">
        <div className="text-4xl font-bold text-primary mb-2">{daysUntil} days</div>
        <div className="text-gray-600">Expected on</div>
        <div className="text-lg font-medium text-gray-800 mt-1">
          {nextPeriod.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
        </div>
      </div>
    </Card>
  )
}

export default NextPeriodCard
