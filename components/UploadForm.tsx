
import React, { useState } from 'react';
import { DocumentIcon } from './icons/DocumentIcon';
import { LockIcon } from './icons/LockIcon';
import { InfoIcon } from './icons/InfoIcon';

interface UploadFormProps {
  onAnalyze: (file: File, password?: string) => void;
  analysisMode: 'fast' | 'deep';
  onModeChange: (mode: 'fast' | 'deep') => void;
}

const UploadForm: React.FC<UploadFormProps> = ({ onAnalyze, analysisMode, onModeChange }) => {
  const [file, setFile] = useState<File | null>(null);
  const [password, setPassword] = useState<string>('');
  const [error, setError] = useState<string>('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      if (selectedFile.type !== 'application/pdf') {
        setError('Please upload a valid PDF file.');
        setFile(null);
      } else {
        setError('');
        setFile(selectedFile);
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      setError('Please select a PDF file to analyze.');
      return;
    }
    onAnalyze(file, password);
  };

  return (
    <div>
      <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-6 rounded-r-lg">
        <div className="flex">
          <div className="py-1">
            <InfoIcon className="h-6 w-6 text-blue-500 mr-4" />
          </div>
          <div>
            <p className="font-bold">Your Privacy is Protected</p>
            <p className="text-sm">
              All processing happens locally in your browser. Your statement is never uploaded to any server.
            </p>
          </div>
        </div>
      </div>
    
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="file-upload" className="block text-sm font-medium text-gray-700 mb-2">
            Upload Credit Card Statement
          </label>
          <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
            <div className="space-y-1 text-center">
              <DocumentIcon className="mx-auto h-12 w-12 text-gray-400" />
              <div className="flex text-sm text-gray-600">
                <label
                  htmlFor="file-upload"
                  className="relative cursor-pointer bg-white rounded-md font-medium text-indigo-600 hover:text-indigo-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-indigo-500"
                >
                  <span>Upload a file</span>
                  <input id="file-upload" name="file-upload" type="file" accept=".pdf" className="sr-only" onChange={handleFileChange} />
                </label>
                <p className="pl-1">or drag and drop</p>
              </div>
              <p className="text-xs text-gray-500">PDF up to 10MB</p>
            </div>
          </div>
          {file && <p className="mt-2 text-sm text-gray-500">Selected file: {file.name}</p>}
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium text-gray-700">
            PDF Password (if any)
          </label>
          <div className="mt-1 relative rounded-md shadow-sm">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <LockIcon className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="password"
              name="password"
              id="password"
              className="focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md py-2"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </div>

        <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Analysis Mode</label>
            <div className="flex items-center justify-center p-1 bg-gray-100 rounded-lg">
                <button
                    type="button"
                    onClick={() => onModeChange('fast')}
                    className={`w-1/2 py-2 text-sm font-medium rounded-md transition-colors ${analysisMode === 'fast' ? 'bg-indigo-600 text-white shadow' : 'text-gray-600 hover:bg-gray-200'}`}
                >
                    ⚡️ Fast Analysis
                </button>
                <button
                    type="button"
                    onClick={() => onModeChange('deep')}
                    className={`w-1/2 py-2 text-sm font-medium rounded-md transition-colors ${analysisMode === 'deep' ? 'bg-indigo-600 text-white shadow' : 'text-gray-600 hover:bg-gray-200'}`}
                >
                    🧠 Deep Analysis
                </button>
            </div>
            <p className="text-xs text-gray-500 mt-2 ml-1">
                {analysisMode === 'fast' 
                    ? 'Quick results for simple statements.' 
                    : 'Slower, more thorough analysis for complex statements.'}
            </p>
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <div>
          <button
            type="submit"
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-transform transform hover:scale-105"
          >
            Analyze Statement
          </button>
        </div>
      </form>
    </div>
  );
};

export default UploadForm;