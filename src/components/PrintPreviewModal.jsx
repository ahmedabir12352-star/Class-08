import React from 'react';
import { X, Printer } from 'lucide-react';

export default function PrintPreviewModal({ isOpen, onClose, title, content }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b pb-4">
          <h3 className="text-xl font-bold text-slate-800">{title}</h3>
          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold flex items-center gap-2 cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              প্রিন্ট করুন
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-slate-100 text-slate-500 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
        <div className="prose prose-sm max-w-none text-slate-600 whitespace-pre-wrap max-h-[60vh] overflow-y-auto">
          {content}
        </div>
      </div>
    </div>
  );
}
