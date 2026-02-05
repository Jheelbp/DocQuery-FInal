import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Menu, X, Upload, FileText, Search, ChevronRight, ChevronLeft, MessageSquare } from 'lucide-react';
import FileUpload from './FileUpload';
import QueryInterface from './QueryInterface';

const Ai = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeView, setActiveView] = useState('query'); // 'upload' or 'query'
  const [selectedFile, setSelectedFile] = useState('');
  const [error, setError] = useState('');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  useEffect(() => {
    fetchFiles();
  }, []);

  const fetchFiles = async () => {
    setLoading(true);
    try {
      const response = await axios.get('https://jheelparikh-182-sbz3rtoq5a-uc.a.run.App/files');
      setFiles(response.data);
    } catch (err) {
      console.error('Error fetching files:', err);
      setError('Failed to fetch files');
    } finally {
      setLoading(false);
    }
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleFileUploadSuccess = () => {
    fetchFiles();
  };

  const toggleSidebarCollapse = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  return (

    <div className="flex h-screen bg-[#404045] text-gray-200 overflow-hidden">
      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 transform ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:relative lg:translate-x-0 z-40 transition duration-200 ease-in-out
        ${sidebarCollapsed ? 'w-16' : 'w-64'} bg-[#13131461] text-white border-r border-gray-700 flex flex-col`}
      >
        {/* Sidebar Header */}
        <div className="p-4 border-b border-gray-700 flex items-center justify-between">
          {sidebarCollapsed ? (
            <MessageSquare className="h-6 w-6 text-[#61DAFB] mx-auto" />
          ) : (
            <h2 className="text-xl font-semibold flex items-center">
              <MessageSquare className="mr-2 h-5 w-5 text-[#61DAFB]" />
              AskMyDoc
            </h2>
          )}
          <button
            onClick={toggleSidebar}
            className={`lg:hidden text-white hover:text-gray-300 ${sidebarCollapsed ? 'hidden' : ''}`}
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Collapse Toggle Button - Always visible on desktop */}
        <div className="hidden lg:flex p-2 justify-end">
          <button
            onClick={toggleSidebarCollapse}
            className="text-gray-400 hover:text-white"
          >
            {sidebarCollapsed ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
          </button>
        </div>

        {/* Sidebar Navigation */}
        <div className={`p-3 space-y-4 ${sidebarCollapsed ? 'px-2' : ''}`}>
          <button
            className={`w-full flex items-center ${sidebarCollapsed ? 'justify-center' : 'space-x-3'} p-3 rounded-lg transition ${
              activeView === 'upload' ? 'bg-[#2A2D34] text-[#61DAFB]' : 'text-gray-300 hover:bg-[#2A2D34]'
            }`}
            onClick={() => setActiveView('upload')}
            title={sidebarCollapsed ? "Upload File" : ""}
          >
            <Upload className="h-5 w-5" />
            {!sidebarCollapsed && <span>Upload File</span>}
          </button>

          <button
            className={`w-full flex items-center ${sidebarCollapsed ? 'justify-center' : 'space-x-3'} p-3 rounded-lg transition ${
              activeView === 'query' ? 'bg-[#2A2D34] text-[#61DAFB]' : 'text-gray-300 hover:bg-[#2A2D34]'
            }`}
            onClick={() => setActiveView('query')}
            title={sidebarCollapsed ? "Ask Query" : ""}
          >
            <Search className="h-5 w-5" />
            {!sidebarCollapsed && <span>Ask Query</span>}
          </button>
        </div>

        {/* File List */}
        <div className={`flex-1 overflow-y-auto ${sidebarCollapsed ? 'p-2' : 'p-4'}`}>
          {!sidebarCollapsed && (
            <h3 className="font-medium text-gray-300 mb-3 flex items-center">
              <FileText className="mr-2 h-4 w-4" /> Files
            </h3>
          )}

          {sidebarCollapsed ? (
            <div className="flex justify-center">
              <FileText className="h-5 w-5 text-gray-400" />
            </div>
          ) : loading ? (
            <p className="text-sm text-gray-400">Loading files...</p>
          ) : error ? (
            <p className="text-sm text-red-400">{error}</p>
          ) : files.length === 0 ? (
            <p className="text-sm text-gray-400">No files uploaded yet</p>
          ) : (
            <ul className="space-y-1">
              {files.map((file, index) => (
                <li key={index}>
                  <button
                    className={`w-full text-left px-2 py-1.5 rounded-md text-sm transition ${
                      selectedFile === file
                        ? 'bg-[#2A2D34] text-[#61DAFB]'
                        : 'text-gray-300 hover:bg-[#2A2D34] hover:text-white'
                    }`}
                    onClick={() => setSelectedFile(file)}
                  >
                    {file}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="h-16  flex items-center px-4 bg-[#212327] text-white">
          <button
            onClick={toggleSidebar}
            className="lg:hidden text-white hover:text-gray-300 mr-4"
          >
            <Menu className="h-6 w-6" />
          </button>
          <h1 className="text-xl font-semibold">
            {activeView === 'upload' ? 'Upload File' : 'Ask Query'}
          </h1>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-6 bg-[#212327]">
          {activeView === 'upload' ? (
            <FileUpload onUploadSuccess={handleFileUploadSuccess} />
          ) : (
            <QueryInterface selectedFile={selectedFile} />
          )}
        </main>
      </div>
    </div>
  );
}

export default Ai;