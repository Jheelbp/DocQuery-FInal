import React, { useState } from 'react';
import axios from 'axios';
import { Upload, CheckCircle, AlertCircle, ChevronRight } from 'lucide-react';

const FileUpload = ({ onUploadSuccess }) => {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState(''); // 'success' or 'error'

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setMessage('');
    setStatus('');
  };

  const handleUpload = async () => {
    if (!file) {
      setMessage('Please select a file first.');
      setStatus('error');
      return;
    }

    const formData = new FormData();
    formData.append('file', file);

    setUploading(true);
    setMessage('');
    
    try {
      const response = await axios.post(
        'https://jheelparikh-182-sbz3rtoq5a-uc.a.run.app/upload1',
        formData,
        { headers: { 'Content-Type': 'multipart/form-data' } }
      );
      setMessage(response.data.message || 'File uploaded successfully!');
      setStatus('success');
      setFile(null);
      if (onUploadSuccess) onUploadSuccess();
    } catch (error) {
      console.error('Upload error:', error);
      setMessage(error.response?.data?.message || 'File upload failed. Please try again.');
      setStatus('error');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-[#212327] rounded-xl p-8 border border-gray-700 shadow-lg">
        <div className="flex flex-col items-center justify-center gap-6">
          <div className="w-20 h-20 bg-[#61DAFB]/10 rounded-full flex items-center justify-center">
            <Upload className="w-10 h-10 text-[#61DAFB]" />
          </div>
          
          <h2 className="text-2xl font-bold text-center text-white">Upload your files</h2>
          <p className="text-gray-400 text-center max-w-md">
            Select files to upload to your cloud storage. You can query these files later.
          </p>
          
          <div className="w-full max-w-md">
            <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-600 rounded-lg cursor-pointer bg-[#2A2D34] hover:bg-[#2F323A] transition-colors">
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <Upload className="w-8 h-8 text-[#61DAFB] mb-2" />
                <p className="mb-2 text-sm text-gray-300">
                  <span className="font-semibold">Click to upload</span> or drag and drop
                </p>
                <p className="text-xs text-gray-500">PDF, TXT, DOCX (MAX. 10MB)</p>
              </div>
              <input 
                type="file" 
                className="hidden" 
                onChange={handleFileChange}
              />
            </label>
          </div>
          
          {file && (
            <div className="w-full max-w-md bg-[#2A2D34] rounded-lg p-3 flex items-center">
              <div className="w-10 h-10 rounded-full bg-[#212327] flex items-center justify-center mr-3">
                <FileIcon className="w-5 h-5 text-gray-300" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">
                  {file.name}
                </p>
                <p className="text-xs text-gray-400">
                  {(file.size / 1024).toFixed(1)} KB
                </p>
              </div>
            </div>
          )}
          
          <button
            onClick={handleUpload}
            disabled={uploading}
            className="bg-[#61DAFB] hover:bg-[#4FC3EB] disabled:bg-[#61DAFB]/50 disabled:cursor-not-allowed text-[#212327] px-6 py-2.5 rounded-lg font-medium flex items-center gap-2 transition-colors"
          >
            {uploading ? (
              <>
                <Spinner className="animate-spin w-5 h-5" />
                Uploading...
              </>
            ) : (
              <>
                Upload File <ChevronRight className="w-4 h-4" />
              </>
            )}
          </button>
          
          {message && (
            <div className={`w-full max-w-md px-4 py-3 rounded-lg flex items-center gap-3 ${
              status === 'success' ? 'bg-green-500/20 text-green-200' : 'bg-red-500/20 text-red-200'
            }`}>
              {status === 'success' ? (
                <CheckCircle className="w-5 h-5 flex-shrink-0" />
              ) : (
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
              )}
              <p>{message}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Helper Components
const FileIcon = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M13 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V9L13 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M13 2V9H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const Spinner = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
  </svg>
);

export default FileUpload;