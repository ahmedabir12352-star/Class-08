import React from 'react';
import { FileText, Award } from 'lucide-react';
import DownloadButton from './DownloadButton';

export default function ExamSheetCard({ examTitle, questionCount, timeMinutes, examContent, onPreview }) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-all border border-slate-200/80 flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between mb-3">
          <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600">
            <FileText className="w-5 h-5" />
          </div>
          <span className="text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">
            সময় {timeMinutes} মি.
          </span>
        </div>
        <h4 className="text-lg font-bold text-slate-900 mb-1">{examTitle}</h4>
        <p className="text-sm text-slate-500 font-mono mb-4">{questionCount}টি প্রশ্ন</p>
      </div>

      <div className="flex items-center justify-between pt-3 border-t">
        <button
          onClick={() => onPreview({ title: examTitle, content: examContent })}
          className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 cursor-pointer"
        >
          <Award className="w-3.5 h-3.5" />
          প্রশ্ন দেখুন
        </button>
        <DownloadButton
          title={examTitle}
          content={examContent}
          format="txt"
          label="ডাউনলোড ফাইল"
        />
      </div>
    </div>
  );
}
