import { useState } from 'react';
import Sidebar from './components/Sidebar';
import MainChat from './components/MainChat';

function App() {
  const [chats, setChats] = useState([
    { id: 1, title: 'New Chat', messages: [] }
  ]);
  const [currentChatId, setCurrentChatId] = useState(1);
  
  // NEW: State for sidebar toggle
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const handleNewChat = () => {
    const newChat = { id: Date.now(), title: 'New Chat', messages: [] };
    setChats([newChat, ...chats]);
    setCurrentChatId(newChat.id);
  };

  const handleSendMessage = (text) => {
    if (!text.trim()) return;

    setChats(prevChats => prevChats.map(chat => {
      if (chat.id === currentChatId) {
        const userMessage = { role: 'user', content: text };
        const botResponseText = Array(10).fill(text).join(' ');
        const botMessage = { role: 'bot', content: botResponseText };
        const newTitle = chat.messages.length === 0 ? text.substring(0, 20) + "..." : chat.title;

        return { 
          ...chat, 
          title: newTitle, 
          messages: [...chat.messages, userMessage, botMessage] 
        };
      }
      return chat;
    }));
  };

  const currentChat = chats.find(c => c.id === currentChatId);

  return (
    <div className="flex h-screen bg-[#212121] text-gray-100 font-sans overflow-hidden">
      <Sidebar 
        chats={chats} 
        currentChatId={currentChatId} 
        onSelectChat={setCurrentChatId} 
        onNewChat={handleNewChat}
        isOpen={isSidebarOpen} 
        toggleSidebar={toggleSidebar} 
      />
      <MainChat 
        chat={currentChat} 
        onSendMessage={handleSendMessage}
        isSidebarOpen={isSidebarOpen} 
        toggleSidebar={toggleSidebar} 
      />
    </div>
  );
}

export default App;