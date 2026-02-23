export default function Feature({ Icon, text }) {
  return (
    <div className="flex items-center p-2 text-sm text-gray-300 hover:bg-[#2f2f2f] rounded-lg cursor-pointer transition-colors">
      <Icon className="w-4 h-4 mr-3 shrink-0" />
      <span className="truncate">{text}</span>
    </div>
  );
}