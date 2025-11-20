import React, { useEffect, useState } from 'react';
import { AppState } from '../types';
import { analyzeReport } from '../services/geminiService';

interface Props {
  state: AppState;
  onClose: () => void;
}

export const AIAnalysisModal: React.FC<Props> = ({ state, onClose }) => {
  const [loading, setLoading] = useState(true);
  const [analysis, setAnalysis] = useState<string>("");

  useEffect(() => {
    const fetchAnalysis = async () => {
      try {
        const result = await analyzeReport(state);
        setAnalysis(result);
      } catch (e) {
        setAnalysis("Error connecting to AI service. Check your API key.");
      } finally {
        setLoading(false);
      }
    };
    fetchAnalysis();
  }, [state]);

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-2xl rounded-xl shadow-xl overflow-hidden flex flex-col max-h-[80vh]">
        <div className="bg-indigo-600 p-4 flex justify-between items-center text-white">
          <h2 className="font-bold flex items-center gap-2">
            Gemini Analysis
          </h2>
          <button onClick={onClose} className="font-bold px-2">Close</button>
        </div>

        <div className="p-6 overflow-y-auto flex-1">
          {loading ? (
            <div className="flex flex-col items-center justify-center h-40 gap-4 text-gray-500">
              <p className="font-bold">Analyzing test data...</p>
            </div>
          ) : (
            <div className="prose prose-sm max-w-none text-gray-700">
               <div className="whitespace-pre-line">{analysis}</div>
            </div>
          )}
        </div>
        
        <div className="p-4 bg-gray-50 border-t text-xs text-gray-500 flex items-center gap-2">
            AI generation can be inaccurate. Always verify safety critical data manually.
        </div>
      </div>
    </div>
  );
};