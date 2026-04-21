import { createContext, useContext, useState, useEffect } from 'react'
import api from '../services/api'
import { calculateNextPeriod, calculateCycleDay, calculateFertilityWindow } from '../utils/cycleCalculations'

const CycleContext = createContext()

export const useCycle = () => {
  const context = useContext(CycleContext)
  if (!context) throw new Error('useCycle must be used within CycleProvider')
  return context
}

export const CycleProvider = ({ children }) => {
  const [cycleData, setCycleData] = useState({
    lastPeriodStart: new Date().toISOString().split('T')[0],
    averageCycleLength: 28,
    periodLength: 5
  })
  const [periodDays, setPeriodDays] = useState([])

  useEffect(() => {
    if (!localStorage.getItem('token')) return
    api.get('/cycle').then(data => {
      if (!data.error) {
        const { periodDays: days, ...cycle } = data
        setCycleData(cycle)
        setPeriodDays(days || [])
      }
    })
  }, [])

  const addPeriodDay = async (date) => {
    const dateStr = date instanceof Date ? date.toISOString().split('T')[0] : date
    if (periodDays.includes(dateStr)) return
    await api.post('/cycle/period-days', { date: dateStr })
    setPeriodDays(prev => [...prev, dateStr])
  }

  const removePeriodDay = async (date) => {
    const dateStr = date instanceof Date ? date.toISOString().split('T')[0] : date
    await api.delete(`/cycle/period-days/${dateStr}`)
    setPeriodDays(prev => prev.filter(d => d !== dateStr))
  }

  const updateCycleData = async (updates) => {
    const updated = await api.put('/cycle', updates)
    if (!updated.error) setCycleData(updated)
  }

  const currentCycleDay = calculateCycleDay(cycleData.lastPeriodStart)
  const nextPeriod = calculateNextPeriod(cycleData.lastPeriodStart, cycleData.averageCycleLength)
  const fertilityWindow = calculateFertilityWindow(nextPeriod)

  return (
    <CycleContext.Provider value={{
      cycleData, periodDays,
      addPeriodDay, removePeriodDay, updateCycleData,
      currentCycleDay, nextPeriod, fertilityWindow
    }}>
      {children}
    </CycleContext.Provider>
  )
}
