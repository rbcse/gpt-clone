import { Plus, MessageSquare, PanelLeftClose, Image as ImageIcon, Box, Code, FolderGit2 } from 'lucide-react';
import Feature from './Feature';

export default function Sidebar({ chats, currentChatId, onSelectChat, onNewChat, isOpen, toggleSidebar }) {
  const featureList = [
    { id: 'images', icon: ImageIcon, text: 'Images' },
    { id: 'apps', icon: Box, text: 'Apps' },
    { id: 'codex', icon: Code, text: 'Codex' },
    { id: 'projects', icon: FolderGit2, text: 'Projects' },
  ];

  return (
    <div 
      className={`bg-[#171717] h-full shrink-0 transition-all duration-300 ease-in-out overflow-hidden hidden md:block ${
        isOpen ? 'w-[260px]' : 'w-0'
      }`}
    >
      <div className="w-[260px] flex flex-col h-full">
        
        <div className="p-3 flex items-center justify-between gap-2">
          <button 
            onClick={onNewChat} 
            className="flex-1 flex items-center p-2 hover:bg-[#2f2f2f] rounded-lg transition-colors text-sm font-medium"
          >
            <div className="bg-white text-black rounded-full p-1 mr-2">
               <Plus className="w-3 h-3" strokeWidth={3} />
            </div>
            New chat
          </button>
          
          <button 
            onClick={toggleSidebar}
            className="p-2 hover:bg-[#2f2f2f] rounded-lg text-gray-400 hover:text-white transition-colors"
          >
            <PanelLeftClose className="w-5 h-5" />
          </button>
        </div>

        <div className="px-3 pb-2 space-y-1 border-b border-gray-700/50">
          {featureList.map((feature) => (
            <Feature 
              key={feature.id} 
              Icon={feature.icon} 
              text={feature.text} 
            />
          ))}
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-2">
          <div className="text-xs text-gray-500 font-medium mb-2 mt-2 px-2">Your chats</div>
          {chats.map(chat => (
            <button
              key={chat.id}
              onClick={() => onSelectChat(chat.id)}
              className={`w-full text-left p-2 flex items-center rounded-lg truncate text-sm transition-colors ${chat.id === currentChatId ? 'bg-[#2f2f2f]' : 'hover:bg-[#2f2f2f]'}`}
            >
              <MessageSquare className="w-4 h-4 mr-3 shrink-0 text-gray-400" />
              <span className="truncate">{chat.title}</span>
            </button>
          ))}
        </div>


        <div className="p-3 border-t border-gray-700/50">
          <div className="flex items-center p-2 hover:bg-[#2f2f2f] rounded-lg cursor-pointer text-sm font-medium">
            <div className="w-8 h-8 rounded-full bg-emerald-600 flex items-center justify-center mr-3 text-xs">RB</div>
            <span>Rahul Birawat</span>
          </div>
        </div>
        
      </div>
    </div>
  );
}