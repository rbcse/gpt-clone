export default function MessageList({ messages }) {
  return (
    <div className="flex flex-col max-w-3xl mx-auto w-full pt-8 pb-4 space-y-6">
      {messages.map((msg, idx) => (
        <div 
          key={idx} 
          className={`flex px-4 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
        >
          <div className={`p-4 rounded-2xl max-w-[85%] ${
              msg.role === 'user' 
                ? 'bg-[#2f2f2f] text-gray-100 rounded-br-sm' 
                : 'bg-transparent text-gray-200'
            }`}
          >
            <div className="whitespace-pre-wrap leading-relaxed">
               {msg.content}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}