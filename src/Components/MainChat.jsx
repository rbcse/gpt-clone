import ChatInput from './ChatInput';
import MessageList from './MessageList';
import { Share, PanelLeftOpen } from 'lucide-react'; 
export default function MainChat({ chat, onSendMessage, isSidebarOpen, toggleSidebar }) {
  return (
    <div className="flex-1 flex flex-col h-full relative bg-[#212121]">
      
      <div className="h-14 flex justify-between items-center px-4 text-sm font-medium text-gray-300">
        <div className="flex items-center gap-2">
          {!isSidebarOpen && (
            <button 
              onClick={toggleSidebar} 
              className="p-2 hover:bg-[#2f2f2f] rounded-lg text-gray-400 hover:text-white transition-colors"
            >
              <PanelLeftOpen className="w-5 h-5" />
            </button>
          )}

          <div className="flex items-center hover:bg-[#2f2f2f] px-3 py-2 rounded-xl cursor-pointer">
            <span className="text-lg font-semibold text-white">ChatGPT</span>
            <span className="text-gray-400 ml-2">v</span>
          </div>
        </div>

      </div>

      <div className="flex-1 overflow-y-auto">
        {!chat || chat.messages.length === 0 ? (
          <div className="h-full flex items-center justify-center text-3xl font-semibold text-gray-300">
            How can I help you today?
          </div>
        ) : (
          <MessageList messages={chat.messages} />
        )}
      </div>

      <div className="w-full max-w-3xl mx-auto p-4 pb-6 bg-transparent">
        <ChatInput onSendMessage={onSendMessage} />
        <div className="text-center text-xs text-gray-500 mt-3">
          ChatGPT can make mistakes. Consider verifying important information.
        </div>
      </div>
    </div>
  );
}