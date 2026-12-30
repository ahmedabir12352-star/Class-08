import React, { useState } from 'react';
import LessonCard from './LessonCard';
import ExamSheetCard from './ExamSheetCard';
import PrintPreviewModal from './PrintPreviewModal';

const sampleSubjects = [
  { id: 'math', name: 'গণিত', chapters: 'গণিত অধ্যায়সমূহ: ১-৫', completed: 3, total: 5, notes: 'গণিতের গুরুত্বপূর্ণ সূত্রের তালিকা।' },
  { id: 'physics', name: 'পদার্থবিজ্ঞান', chapters: 'পদার্থবিজ্ঞানের মৌলিক বিষয়সমূহ', completed: 2, total: 4, notes: 'পদার্থবিজ্ঞানের নোট ১।' },
];

const sampleExams = [
  { id: '1', title: 'মডেল টেস্ট ১', questions: 30, time: 25, content: '১. ২+২ কত? \n উত্তর: ৪ \n\n ২. আলোর গতি কত? \n উত্তর: প্রায় ৩ লক্ষ কিমি/সেকেন্ড।' },
  { id: '2', title: 'সৃজনশীল প্রশ্নপত্র', questions: 4, time: 40, content: '১. সৃজনশীল প্রশ্ন ১ \n উত্তর: গাণিতিক সমীকরণ সমাধান।' },
];

export default function App() {
  const [activeModalData, setActiveModalData] = useState(null);

  const handleOpenPreview = ({ title, content }) => {
    setActiveModalData({ title, content });
  };

  const handleClosePreview = () => {
    setActiveModalData(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <header className="max-w-6xl mx-auto mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900">চরচা অনলাইন লার্নিং</h1>
        <p className="text-sm text-slate-500 mt-1">আপনার পড়ালেখার ডিজিটাল পাঠশালা</p>
      </header>

      <main className="max-w-6xl mx-auto space-y-12">
        <section>
          <h2 className="text-2xl font-bold text-slate-800 mb-6 font-semibold">লেসন সেকশন</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {sampleSubjects.map((sub) => (
              <LessonCard
                key={sub.id}
                subject={sub.name}
                chapters={sub.chapters}
                videoCompleted={sub.completed}
                totalVideos={sub.total}
                notesContent={sub.notes}
              />
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-800 mb-6 font-semibold">মক টেস্ট ও সৃজনশীল পরীক্ষার প্রশ্নপত্র</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {sampleExams.map((exam) => (
              <ExamSheetCard
                key={exam.id}
                examTitle={exam.title}
                questionCount={exam.questions}
                timeMinutes={exam.time}
                examContent={exam.content}
                onPreview={handleOpenPreview}
              />
            ))}
          </div>
        </section>
      </main>

      <PrintPreviewModal
        isOpen={!!activeModalData}
        onClose={handleClosePreview}
        title={activeModalData?.title}
        content={activeModalData?.content}
      />
    </div>
  );
}
