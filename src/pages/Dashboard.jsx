import { useCycle } from '../context/CycleContext'
import { useSymptoms } from '../context/SymptomsContext'
import CycleStatusCard from '../components/CycleStatusCard'
import NextPeriodCard from '../components/NextPeriodCard'
import CycleProgress from '../components/CycleProgress'
import RecentSymptoms from '../components/RecentSymptoms'

const Dashboard = () => {
  const { currentCycleDay, nextPeriod, cycleData } = useCycle()
  const { symptoms } = useSymptoms()

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <CycleStatusCard 
          currentDay={currentCycleDay} 
          cycleLength={cycleData.averageCycleLength} 
        />
        <NextPeriodCard nextPeriod={nextPeriod} />
        <div className="md:col-span-2 lg:col-span-1">
          <CycleProgress 
            currentDay={currentCycleDay} 
            cycleLength={cycleData.averageCycleLength} 
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentSymptoms symptoms={symptoms} />
        
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-700 mb-4">Quick Stats</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 bg-pink-50 rounded-lg">
              <span className="text-gray-700">Average Cycle Length</span>
              <span className="font-bold text-primary">{cycleData.averageCycleLength} days</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
              <span className="text-gray-700">Period Length</span>
              <span className="font-bold text-secondary">{cycleData.periodLength} days</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
              <span className="text-gray-700">Symptoms Logged</span>
              <span className="font-bold text-blue-600">{symptoms.length}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
