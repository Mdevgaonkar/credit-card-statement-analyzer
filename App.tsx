
import React, { useState } from 'react';
import UploadForm from './components/UploadForm';
import ResultsDashboard from './components/ResultsDashboard';
import Loader from './components/Loader';
import { analyzePdf } from './services/pdfAnalyzer';
import type { AnalysisResult } from './types';

const App: React.FC = () => {
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [analysisMode, setAnalysisMode] = useState<'fast' | 'deep'>('fast');

  const handleAnalysis = async (file: File, password?: string) => {
    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);

    try {
      const result = await analyzePdf(file, password, analysisMode);
      setAnalysisResult(result);
      // Fix: Add curly braces to the catch block to fix syntax error.
    } catch (err: any) {
      setError(err.message || 'An unknown error occurred during analysis.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setAnalysisResult(null);
    setError(null);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900">
            Credit Card Statement Analyzer
          </h1>
          <p className="mt-2 text-lg text-gray-600">
            Securely analyze your statement to find hidden fees and insights.
          </p>
        </header>

        <main className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg border border-gray-200">
          {isLoading && <Loader />}
          
          {!isLoading && error && (
            <div className="text-center">
              <p className="text-red-600 font-semibold mb-4">{error}</p>
              <button
                onClick={handleReset}
                className="px-6 py-2 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
              >
                Try Again
              </button>
            </div>
          )}

          {!isLoading && !error && !analysisResult && (
            <UploadForm 
              onAnalyze={handleAnalysis}
              analysisMode={analysisMode}
              onModeChange={setAnalysisMode}
            />
          )}

          {!isLoading && !error && analysisResult && (
            <ResultsDashboard result={analysisResult} onReset={handleReset} />
          )}
        </main>
        
        <footer className="text-center mt-8 text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Statement Analyzer. All rights reserved.</p>
          <p className="mt-1">Your data is processed locally in your browser and is never uploaded to a server.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
