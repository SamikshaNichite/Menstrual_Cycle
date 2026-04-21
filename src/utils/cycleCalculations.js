export const calculateCycleDay = (lastPeriodStart) => {
  const start = new Date(lastPeriodStart)
  const today = new Date()
  const diffTime = Math.abs(today - start)
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  return diffDays
}

export const calculateNextPeriod = (lastPeriodStart, cycleLength) => {
  const start = new Date(lastPeriodStart)
  const next = new Date(start)
  next.setDate(start.getDate() + cycleLength)
  return next
}

export const calculateFertilityWindow = (nextPeriod) => {
  const ovulation = new Date(nextPeriod)
  ovulation.setDate(ovulation.getDate() - 14)
  
  const start = new Date(ovulation)
  start.setDate(start.getDate() - 5)
  
  const end = new Date(ovulation)
  end.setDate(end.getDate() + 1)
  
  return { start, end, ovulation }
}

export const getDaysInMonth = (year, month) => {
  return new Date(year, month + 1, 0).getDate()
}

export const getFirstDayOfMonth = (year, month) => {
  return new Date(year, month, 1).getDay()
}

export const formatDate = (date) => {
  return date.toISOString().split('T')[0]
}

export const isDateInRange = (date, start, end) => {
  return date >= start && date <= end
}
