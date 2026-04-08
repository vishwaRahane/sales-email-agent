import { useState } from "react";
import { EmailForm } from "../components/EmailForm.tsx";
import { ResultCard } from "../components/ResultCard.tsx";
import { UsageStats } from "../components/UsageStats.tsx";

interface Versions {
  formal: string;
  consultative: string;
  urgent: string;
}

interface Usage {
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
}

interface Cost {
  inputCost: number;
  outputCost: number;
  totalCost: number;
}

interface ImprovementResult {
  versions: Versions;
  usage: Usage;
  cost: Cost;
}

const Home = () => {
  const [results, setResults] = useState<ImprovementResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleImproveEmail = async (email: string) => {
    setIsLoading(true);
    setError(null);
    setResults(null);

    try {
      const response = await fetch("http://localhost:5000/improve-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong. Please try again.");
      }

      setResults(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[900px] mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
            AI Sales Email <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">Improver</span>
          </h1>
          <p className="text-xl text-slate-600 font-medium">
            Generate better sales emails instantly using AI
          </p>
        </header>

        <EmailForm onSubmit={handleImproveEmail} isLoading={isLoading} />

        {error && (
          <div className="mt-8 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl flex items-center justify-center animate-in fade-in zoom-in duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <span className="font-semibold">{error}</span>
          </div>
        )}

        {results && (
          <div className="mt-16 space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <ResultCard title="Formal" content={results.versions.formal} />
              <ResultCard title="Consultative" content={results.versions.consultative} />
              <ResultCard title="Urgent" content={results.versions.urgent} />
            </div>
            
            <UsageStats usage={results.usage} cost={results.cost} />
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
