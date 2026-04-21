import Card from './Card'

const CycleProgress = ({ currentDay, cycleLength }) => {
  const progress = (currentDay / cycleLength) * 100

  return (
    <Card>
      <h3 className="text-lg font-semibold text-gray-700 mb-4">Cycle Progress</h3>
      <div className="relative pt-1">
        <div className="flex mb-2 items-center justify-between">
          <div>
            <span className="text-xs font-semibold inline-block text-primary">
              {Math.round(progress)}%
            </span>
          </div>
        </div>
        <div className="overflow-hidden h-4 mb-4 text-xs flex rounded-full bg-pink-100">
          <div
            style={{ width: `${progress}%` }}
            className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-gradient-to-r from-pink-400 to-primary transition-all duration-500"
          ></div>
        </div>
        <div className="flex justify-between text-xs text-gray-600">
          <span>Day 1</span>
          <span>Day {cycleLength}</span>
        </div>
      </div>
    </Card>
  )
}

export default CycleProgress
