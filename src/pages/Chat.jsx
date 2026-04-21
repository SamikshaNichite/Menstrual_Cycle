import { useChat } from '../hooks/useChat'
import ChatContainer from '../components/ChatContainer'
import ChatInput from '../components/ChatInput'

const Chat = () => {
  const { messages, sendMessage } = useChat()

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-12rem)]">
      <div className="bg-white rounded-lg shadow-md h-full flex flex-col">
        <div className="bg-gradient-to-r from-primary to-secondary text-white p-6 rounded-t-lg">
          <h2 className="text-2xl font-bold">AI Health Assistant</h2>
          <p className="text-sm opacity-90 mt-1">Ask me anything about your menstrual health</p>
        </div>
        
        <ChatContainer messages={messages} />
        <ChatInput onSend={sendMessage} />
      </div>
    </div>
  )
}

export default Chat
