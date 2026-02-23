import { useState } from 'react';
import { ArrowUp, Plus, Mic } from 'lucide-react';

export default function ChatInput({ onSendMessage }) {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      onSendMessage(input);
      setInput('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <form 
      onSubmit={handleSubmit} 
      className="relative flex items-end w-full p-2 bg-[#2f2f2f] rounded-[24px] border border-gray-600 focus-within:bg-[#383838] transition-colors"
    >
      <button type="button" className="p-2 ml-1 text-gray-400 hover:text-white transition-colors">
        <Plus className="w-6 h-6 bg-gray-600 rounded-full p-1 text-[#2f2f2f]" />
      </button>
      
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Message ChatGPT..."
        className="w-full max-h-48 bg-transparent text-gray-100 placeholder-gray-400 resize-none outline-none px-3 py-[10px] overflow-y-auto min-h-[44px]"
        rows={1}
      />
      
      <div className="flex items-center gap-1 mb-1 mr-1">
          {input.trim() ? (
            <button
              type="submit"
              className="p-2 rounded-full bg-white text-black hover:bg-gray-200 transition-colors"
            >
              <ArrowUp className="w-5 h-5" strokeWidth={3} />
            </button>
          ) : (
             <button type="button" className="p-2 rounded-full text-gray-400 hover:text-white transition-colors">
               <Mic className="w-5 h-5" />
             </button>
          )}
      </div>
    </form>
  );
}