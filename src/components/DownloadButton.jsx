import React from 'react';
import { Download } from 'lucide-react';
import { downloadDocument } from '../utils/downloadHelper';

export default function DownloadButton({ title, content, format = 'txt', label = 'ডাউনলোড' }) {
  const handleDownload = () => downloadDocument(title, content, format);
  
  return (
    <button
      onClick={handleDownload}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-orange-500 hover:bg-orange-600 text-white transition-colors cursor-pointer shadow-sm"
    >
      <Download className="w-3.5 h-3.5" />
      <span>{label}</span>
    </button>
  );
}
