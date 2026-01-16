import React, { useEffect, useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { studentService, messagingService } from '../../services/api'
import Card from '../../components/Card'
import LoadingSpinner from '../../components/LoadingSpinner'
import { formatDate } from '../../utils/helpers'

export default function Chat() {
  const { user, profile } = useAuth()
  const [conversations, setConversations] = useState([])
  const [selectedConversation, setSelectedConversation] = useState(null)
  const [messages, setMessages] = useState([])
  const [messageText, setMessageText] = useState('')
  const [loading, setLoading] = useState(true)
  const [teachers, setTeachers] = useState([])

  useEffect(() => {
    const fetchConversations = async () => {
      try {
        if (!user) return

        const student = await studentService.getStudentData(user.id)
        const conversationList = await messagingService.getConversationList(student.id, 'student')
        setConversations(conversationList)

        // For now, we'll show available teachers
        // In a real app, this would fetch teachers from assigned subjects
      } catch (error) {
        console.error('Failed to fetch conversations:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchConversations()
  }, [user])

  const handleSendMessage = async () => {
    if (!messageText.trim() || !selectedConversation) return

    try {
      const student = await studentService.getStudentData(user.id)
      await messagingService.sendMessage(
        student.id,
        selectedConversation.userId,
        'student',
        'teacher',
        messageText
      )

      // Add to local messages
      setMessages(prev => [...prev, {
        sender_id: student.id,
        message_text: messageText,
        created_at: new Date().toISOString(),
      }])

      setMessageText('')
    } catch (error) {
      console.error('Failed to send message:', error)
    }
  }

  if (loading) return <LoadingSpinner />

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold mb-6">💬 Chat with Teachers</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Conversations List */}
        <Card className="lg:col-span-1">
          <h3 className="font-bold mb-4">Messages</h3>
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {conversations.length > 0 ? (
              conversations.map(conv => (
                <button
                  key={conv.userId}
                  onClick={() => setSelectedConversation(conv)}
                  className={`w-full text-left p-3 rounded transition ${
                    selectedConversation?.userId === conv.userId
                      ? 'bg-blue-600 text-white'
                      : 'hover:bg-gray-100'
                  }`}
                >
                  <p className="font-semibold truncate">Conversation</p>
                  <p className="text-xs opacity-75 truncate">{conv.lastMessage}</p>
                  {conv.unreadCount > 0 && (
                    <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full mt-1">
                      {conv.unreadCount}
                    </span>
                  )}
                </button>
              ))
            ) : (
              <p className="text-gray-500 text-sm">No conversations yet</p>
            )}
          </div>
        </Card>

        {/* Chat Window */}
        <Card className="lg:col-span-2">
          {selectedConversation ? (
            <div className="flex flex-col h-96">
              <h3 className="font-bold mb-4 border-b pb-2">Chat</h3>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto mb-4 space-y-2">
                {messages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`p-3 rounded ${
                      msg.sender_id === selectedConversation.userId
                        ? 'bg-gray-100'
                        : 'bg-blue-100 text-right'
                    }`}
                  >
                    <p className="text-sm">{msg.message_text}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {formatDate(msg.created_at)}
                    </p>
                  </div>
                ))}
              </div>

              {/* Input */}
              <div className="flex gap-2 border-t pt-2">
                <input
                  type="text"
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Type your message..."
                  className="flex-1 px-4 py-2 border rounded focus:outline-none"
                />
                <button
                  onClick={handleSendMessage}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition"
                >
                  Send
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-gray-500">
              <p>Select a conversation to start chatting</p>
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}
