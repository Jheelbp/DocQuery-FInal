import React, { useState } from 'react';
import axios from 'axios';
import { Search, Send, Loader, FileText, MessageSquare } from 'lucide-react';

const QueryInterface = ({ selectedFile }) => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState(null);
  const [error, setError] = useState('');

  const handleSubmitQuery = async () => {
    if (!selectedFile) {
      setError('Please select a file first');
      return;
    }

    if (!query.trim()) {
      setError('Please enter a query');
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      const response = await axios.post(
        'https://jheelparikh-182-sbz3rtoq5a-uc.a.run.app/query',
        {
          filename: selectedFile,
          query: query,
        }
      );
      setResponse(response.data);
      // Clear the input field after successful submission
      setQuery('');
    } catch (error) {
      console.error('Query error:', error);
      setError(error.response?.data?.message || 'Failed to get a response. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto">
      {/* Selected File Indicator */}
      {selectedFile && (
        <div className="mb-4 p-3 bg-[#2A2D34] rounded-lg flex items-center">
          <FileText className="text-[#61DAFB] mr-2 h-5 w-5" />
          <p className="text-sm">
            <span className="text-gray-400">Selected file:</span>{' '}
            <span className="font-medium text-white">{selectedFile}</span>
          </p>
        </div>
      )}
      
      {/* Error Display */}
      {error && (
        <div className="mb-4 p-3 bg-red-500/20 text-red-200 rounded-lg">
          {error}
        </div>
      )}

      {/* Content Area: Shows response or placeholder */}
      <div className="flex-1 mb-6 overflow-y-auto">
        {!response && !loading ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-6">
            <div className="w-16 h-16 bg-[#212327] rounded-full flex items-center justify-center mb-4">
              <Search className="w-8 h-8 text-[#61DAFB]" />
            </div>
            <h3 className="text-white text-xl font-bold mb-2">Ask about your document</h3>
            <p className="text-gray-400 max-w-md">
              Select a file from the sidebar and ask questions to get insights from your documents.
            </p>
          </div>
        ) : loading ? (
          <div className="h-full flex flex-col items-center justify-center">
            <Loader className="w-10 h-10 text-[#61DAFB] animate-spin mb-4" />
            <p className="text-gray-300">Processing your query...</p>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="p-4 bg-[#2A2D34] rounded-lg">
              <div className="flex items-start mb-2">
                <div className="w-8 h-8 rounded-full bg-[#212327] flex items-center justify-center mr-3 mt-1">
                  <MessageSquare className="w-4 h-4 text-[#61DAFB]" />
                </div>
                <div>
                  <p className="text-sm text-gray-400 mb-1">Your query:</p>
                  <p className="text-white">{response.query}</p>
                </div>
              </div>
            </div>
            
            <div className="p-4 bg-[#2A2D34] rounded-lg">
              <div className="flex items-start">
                <div className="w-8 h-8 rounded-full bg-[#212327] flex items-center justify-center mr-3 mt-1">
                  <svg className="w-4 h-4 text-[#61DAFB]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-gray-400 mb-1">Response:</p>
                  <div className="text-white whitespace-pre-wrap">
                    {response.gemini_response}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Query Input */}
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={selectedFile ? "Ask about your document..." : "Select a file first..."}
          disabled={!selectedFile || loading}
          className="w-full bg-[#212327] border border-gray-700 rounded-lg py-3 pl-4 pr-12 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#61DAFB] focus:border-transparent disabled:opacity-60 disabled:cursor-not-allowed"
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSubmitQuery();
            }
          }}
        />
        <button
          onClick={handleSubmitQuery}
          disabled={!selectedFile || loading || !query.trim()}
          className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-[#61DAFB] hover:bg-[#4FC3EB] disabled:bg-[#61DAFB]/50 p-2 rounded-md text-[#212327] disabled:cursor-not-allowed transition-colors"
        >
          {loading ? (
            <Loader className="w-5 h-5 animate-spin" />
          ) : (
            <Send className="w-5 h-5" />
          )}
        </button>
      </div>
    </div>
  );
};

export default QueryInterface;