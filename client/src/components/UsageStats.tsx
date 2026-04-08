interface Usage {
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
}

interface Cost {
  totalCost: number;
}

interface UsageStatsProps {
  usage: Usage;
  cost: Cost;
}

export const UsageStats: React.FC<UsageStatsProps> = ({ usage, cost }) => {
  if (!usage || !cost) return null;

  return (
    <div className="mt-12 bg-white/50 backdrop-blur-sm border border-slate-200/60 rounded-2xl p-8 flex flex-col items-center shadow-lg w-full max-w-2xl mx-auto transition-all animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h3 className="text-xl font-bold text-slate-800 mb-6 tracking-tight">Token Usage</h3>
      <div className="flex gap-4 sm:gap-12 mb-8 text-sm text-slate-500 text-center w-full justify-center">
        <div className="flex flex-col items-center group">
          <span className="font-extrabold text-slate-800 text-3xl mb-1 group-hover:scale-110 transition-transform">
            {usage.promptTokens}
          </span>
          <span className="uppercase tracking-wider text-xs font-semibold">Prompt</span>
        </div>
        <div className="flex flex-col items-center border-l-2 border-r-2 border-slate-100 px-4 sm:px-12 group">
          <span className="font-extrabold text-blue-600 text-3xl mb-1 group-hover:scale-110 transition-transform">
            {usage.completionTokens}
          </span>
          <span className="uppercase tracking-wider text-xs font-semibold text-blue-600/80">Completion</span>
        </div>
        <div className="flex flex-col items-center group">
          <span className="font-extrabold text-slate-800 text-3xl mb-1 group-hover:scale-110 transition-transform">
            {usage.totalTokens}
          </span>
          <span className="uppercase tracking-wider text-xs font-semibold">Total</span>
        </div>
      </div>
      <div className="bg-gradient-to-r from-slate-800 to-black text-white px-8 py-3 rounded-full font-bold shadow-xl shadow-slate-900/20 tracking-wide transform hover:scale-105 transition-all">
        Total Cost: <span className="text-emerald-400 ml-1">${cost.totalCost}</span>
      </div>
    </div>
  );
};
