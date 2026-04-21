import { useState } from 'react'
import { mockChatResponses } from '../services/mockData'

export const useChat = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: 'Hello! I\'m your period tracking assistant. How can I help you today?',
      sender: 'ai',
      timestamp: new Date()
    }
  ])

  const sendMessage = (text) => {
    const userMessage = {
      id: Date.now(),
      text,
      sender: 'user',
      timestamp: new Date()
    }
    
    setMessages(prev => [...prev, userMessage])

    setTimeout(() => {
      const aiResponse = generateResponse(text)
      const aiMessage = {
        id: Date.now() + 1,
        text: aiResponse,
        sender: 'ai',
        timestamp: new Date()
      }
      setMessages(prev => [...prev, aiMessage])
    }, 1000)
  }

  const generateResponse = (userText) => {
    const lowerText = userText.toLowerCase()
    
    if (lowerText.includes('late') || lowerText.includes('delay')) {
      return mockChatResponses.late
    } else if (lowerText.includes('cramp') || lowerText.includes('pain')) {
      return mockChatResponses.cramps
    } else if (lowerText.includes('pregnant') || lowerText.includes('pregnancy')) {
      return mockChatResponses.pregnant
    } else if (lowerText.includes('irregular')) {
      return mockChatResponses.irregular
    } else {
      return mockChatResponses.default
    }
  }

  return { messages, sendMessage }
}
