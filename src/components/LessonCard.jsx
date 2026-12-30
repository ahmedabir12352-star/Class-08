import React from 'react';
import { Youtube, CheckCircle2 } from 'lucide-react';
import DownloadButton from './DownloadButton';

export default function LessonCard({ subject, chapters, videoCompleted, totalVideos, notesContent }) {
  const progressRatio = totalVideos > 0 ? (videoCompleted / totalVideos) * 100 : 0;

  return (
    <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow flex flex-col justify-between border border-slate-100">
      <div>
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-2xl font-bold text-slate-900">{subject}</h3>
          <span className="inline-flex items-center gap-1 font-mono text-sm px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-semibold">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            {videoCompleted}
          </span>
        </div>
        <p className="text-sm font-medium text-slate-500 mb-4">{chapters}</p>

        <div className="w-full bg-slate-100 rounded-full h-2 mb-4 overflow-hidden">
          <div
            className="bg-emerald-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progressRatio}%` }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 pt-3 border-t">
        <a
          href="https://youtube.com"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-semibold text-sm transition-colors shadow-sm"
        >
          <Youtube className="w-4 h-4 fill-current" />
          ভিডিও প্লেলিস্ট
        </a>
        <DownloadButton
          title={subject}
          content={notesContent || 'বিষয়ভিত্তিক নোট ফাইল।'}
          format="txt"
          label="নোট ডাউনলোড"
        />
      </div>
    </div>
  );
}
