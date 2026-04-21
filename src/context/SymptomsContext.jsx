import { createContext, useContext, useState, useEffect } from 'react'
import api from '../services/api'

const SymptomsContext = createContext()

export const useSymptoms = () => {
  const context = useContext(SymptomsContext)
  if (!context) throw new Error('useSymptoms must be used within SymptomsProvider')
  return context
}

export const SymptomsProvider = ({ children }) => {
  const [symptoms, setSymptoms] = useState([])

  useEffect(() => {
    if (!localStorage.getItem('token')) return
    api.get('/symptoms').then(data => {
      if (Array.isArray(data)) setSymptoms(data)
    })
  }, [])

  const addSymptom = async (symptomData) => {
    const saved = await api.post('/symptoms', symptomData)
    if (!saved.error) setSymptoms(prev => [saved, ...prev])
  }

  const deleteSymptom = async (id) => {
    await api.delete(`/symptoms/${id}`)
    setSymptoms(prev => prev.filter(s => s.id !== id))
  }

  const getTodaySymptoms = () => {
    const today = new Date().toISOString().split('T')[0]
    return symptoms.find(s => s.date === today)
  }

  return (
    <SymptomsContext.Provider value={{ symptoms, addSymptom, deleteSymptom, getTodaySymptoms }}>
      {children}
    </SymptomsContext.Provider>
  )
}
