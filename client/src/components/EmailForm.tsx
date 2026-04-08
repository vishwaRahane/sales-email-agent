import { useState } from "react";
import { Loader } from "./Loader.tsx";

interface EmailFormProps {
  onSubmit: (content: string) => void;
  isLoading: boolean;
}

export const EmailForm: React.FC<EmailFormProps> = ({ onSubmit, isLoading }) => {
  const [content, setContent] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (content.trim()) {
      onSubmit(content);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 bg-white p-6 sm:p-8 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100">
      <div className="relative group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
        <textarea
          name="email"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Paste your sales email draft here..."
          className="relative w-full h-48 sm:h-64 rounded-xl border-0 shadow-inner p-5 ring-1 ring-inset ring-slate-200 focus:ring-2 focus:ring-inset focus:ring-blue-500 transition-all resize-none outline-none text-slate-700 bg-slate-50 placeholder-slate-400 text-lg"
          required
        />
      </div>
      
      <button
        type="submit"
        disabled={isLoading || !content.trim()}
        className="group relative self-end inline-flex items-center justify-center overflow-hidden rounded-xl p-4 px-8 font-bold text-white bg-slate-900 hover:bg-black focus:ring-4 focus:ring-slate-300 transition-all disabled:opacity-60 disabled:cursor-not-allowed min-w-[200px] shadow-lg shadow-slate-900/30"
      >
        <span className="absolute w-0 h-0 transition-all duration-500 ease-out bg-white rounded-full group-hover:w-56 group-hover:h-56 opacity-10"></span>
        <span className="relative flex items-center justify-center">
          {isLoading ? <Loader /> : "Improve Email ✨"}
        </span>
      </button>
    </form>
  );
};
