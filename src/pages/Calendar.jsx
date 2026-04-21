import { useState } from 'react'
import { useCycle } from '../context/CycleContext'
import { getDaysInMonth, getFirstDayOfMonth, formatDate, isDateInRange } from '../utils/cycleCalculations'

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date())
  const { periodDays, addPeriodDay, removePeriodDay, nextPeriod, fertilityWindow } = useCycle()

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()
  const daysInMonth = getDaysInMonth(year, month)
  const firstDay = getFirstDayOfMonth(year, month)

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1))
  }

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1))
  }

  const handleDayClick = (day) => {
    const date = new Date(year, month, day)
    const dateStr = formatDate(date)
    
    if (periodDays.includes(dateStr)) {
      removePeriodDay(date)
    } else {
      addPeriodDay(date)
    }
  }

  const getDayClass = (day) => {
    const date = new Date(year, month, day)
    const dateStr = formatDate(date)
    
    if (periodDays.includes(dateStr)) {
      return 'bg-red-500 text-white hover:bg-red-600'
    }
    
    // Check predicted period (7 days from next period)
    const predictedStart = new Date(nextPeriod)
    const predictedEnd = new Date(nextPeriod)
    predictedEnd.setDate(predictedEnd.getDate() + 5)
    
    if (isDateInRange(date, predictedStart, predictedEnd)) {
      return 'bg-pink-300 text-white hover:bg-pink-400'
    }
    
    // Check fertility window
    if (isDateInRange(date, fertilityWindow.start, fertilityWindow.end)) {
      return 'bg-green-400 text-white hover:bg-green-500'
    }
    
    return 'bg-white hover:bg-gray-100'
  }

  const days = []
  for (let i = 0; i < firstDay; i++) {
    days.push(<div key={`empty-${i}`} className="p-2"></div>)
  }
  
  for (let day = 1; day <= daysInMonth; day++) {
    days.push(
      <button
        key={day}
        onClick={() => handleDayClick(day)}
        className={`p-2 md:p-4 rounded-lg font-medium transition-colors ${getDayClass(day)}`}
      >
        {day}
      </button>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={prevMonth}
            className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
          >
            ← Prev
          </button>
          <h2 className="text-2xl font-bold text-gray-800">
            {currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </h2>
          <button
            onClick={nextMonth}
            className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
          >
            Next →
          </button>
        </div>

        <div className="grid grid-cols-7 gap-2 mb-4">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="text-center font-semibold text-gray-600 p-2">
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-2">
          {days}
        </div>

        <div className="mt-6 flex flex-wrap gap-4 justify-center">
          <div className="flex items-center">
            <div className="w-4 h-4 bg-red-500 rounded mr-2"></div>
            <span className="text-sm text-gray-700">Period Days</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 bg-pink-300 rounded mr-2"></div>
            <span className="text-sm text-gray-700">Predicted Period</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 bg-green-400 rounded mr-2"></div>
            <span className="text-sm text-gray-700">Fertility Window</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Calendar
