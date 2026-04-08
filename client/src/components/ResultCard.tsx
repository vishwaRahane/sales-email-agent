interface ResultCardProps {
  title: string;
  content: string;
}

export const ResultCard: React.FC<ResultCardProps> = ({ title, content }) => {
  const handleCopy = () => {
    navigator.clipboard.writeText(content);
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col h-full transform hover:-translate-y-1">
      <div className="flex justify-between items-center mb-4 border-b border-slate-50 pb-3">
        <h3 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-700 to-slate-900 capitalize">
          {title}
        </h3>
        <button
          onClick={handleCopy}
          className="text-xs font-semibold bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-lg text-slate-600 hover:bg-slate-100 hover:text-slate-900 hover:shadow-sm transition-all shadow-sm active:scale-95"
          title="Copy to clipboard"
        >
          Copy
        </button>
      </div>
      <p className="text-slate-700 whitespace-pre-wrap flex-grow leading-relaxed">
        {content}
      </p>
    </div>
  );
};
