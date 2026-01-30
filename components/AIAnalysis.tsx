
import React, { useState } from 'react';
import { getAIInsights } from '../services/geminiService';
import { Student } from '../types';

interface AIAnalysisProps {
  students: Student[];
}

const AIAnalysis: React.FC<AIAnalysisProps> = ({ students }) => {
  const [loading, setLoading] = useState(false);
  const [insights, setInsights] = useState<string | null>(null);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const result = await getAIInsights(students);
      setInsights(result);
    } catch (e) {
      setInsights("Failed to generate insights.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-white border border-indigo-100 rounded-xl p-6 shadow-sm mt-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <svg className="w-6 h-6 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            AI Performance Analytics
          </h3>
          <p className="text-slate-500 text-sm mt-1">Get automated summaries and teaching recommendations based on current scores.</p>
        </div>
        <button
          onClick={handleGenerate}
          disabled={loading || students.length === 0}
          className={`px-6 py-2.5 rounded-lg font-semibold flex items-center gap-2 transition-all ${
            loading || students.length === 0 
            ? 'bg-slate-200 text-slate-400 cursor-not-allowed' 
            : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-md active:scale-95'
          }`}
        >
          {loading ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Analyzing Class Data...
            </>
          ) : 'Generate Insights'}
        </button>
      </div>

      {insights ? (
        <div className="bg-white rounded-lg p-5 border border-indigo-50 shadow-inner prose prose-slate max-w-none">
          <div className="whitespace-pre-wrap text-slate-700 leading-relaxed text-sm">
            {insights}
          </div>
          <button 
            onClick={() => setInsights(null)}
            className="mt-4 text-xs text-indigo-500 hover:text-indigo-700 font-medium underline"
          >
            Clear Analysis
          </button>
        </div>
      ) : (
        students.length === 0 && (
          <div className="text-center py-4 text-slate-400 text-sm">
            Register students and enter their scores to enable AI analysis.
          </div>
        )
      )}
    </div>
  );
};

export default AIAnalysis;
