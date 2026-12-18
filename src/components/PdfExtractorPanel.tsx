import React, { useState } from 'react';
import {
  FileText,
  Upload,
  Sparkles,
  CheckCircle2,
  Filter,
  Loader2,
  Video,
  Gamepad2,
} from 'lucide-react';
import { ExtractionReport, PythonProblem } from '../types';

interface PdfExtractorPanelProps {
  reports: ExtractionReport[];
  topics: string[];
  onPdfExtracted: (newReports: ExtractionReport[], newProblems: PythonProblem[]) => void;
  onGenerateBatch: (topic: string, count: number, difficulty: string) => Promise<void>;
  isGeneratingBatch: boolean;
  onOpenProblemVideo: (problemId: string) => void;
  onOpenProblemGame: (problemId: string) => void;
  latestAddedIds: string[];
  problems: PythonProblem[];
}

function readFileAsBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || '');
      const base64 = result.includes(',') ? result.split(',')[1] : result;
      resolve(base64);
    };
    reader.onerror = () => reject(new Error('Faylni o‘qib bo‘lmadi'));
    reader.readAsDataURL(file);
  });
}

export const PdfExtractorPanel: React.FC<PdfExtractorPanelProps> = ({
  reports,
  topics,
  onPdfExtracted,
  onGenerateBatch,
  isGeneratingBatch,
  onOpenProblemVideo,
  onOpenProblemGame,
  latestAddedIds,
  problems,
}) => {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [isExtracting, setIsExtracting] = useState(false);
  const [extractError, setExtractError] = useState<string | null>(null);
  const [extractSuccess, setExtractSuccess] = useState<string | null>(null);

  const [genTopic, setGenTopic] = useState<string>(topics[0] || 'Ro‘yxatlar');
  const [genCount, setGenCount] = useState<number>(4);
  const [genDifficulty, setGenDifficulty] = useState<string>('aralash');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []).filter(
      (f) => f.type === 'application/pdf' || f.name.toLowerCase().endsWith('.pdf')
    );
    setSelectedFiles(files.slice(0, 2));
    setExtractError(null);
    setExtractSuccess(null);
  };

  const handleExtractSubmit = async () => {
    if (selectedFiles.length === 0) return;
    setIsExtracting(true);
    setExtractError(null);
    setExtractSuccess(null);

    try {
      const payloadFiles = await Promise.all(
        selectedFiles.map(async (file) => ({
          name: file.name,
          mimeType: 'application/pdf',
          base64: await readFileAsBase64(file),
        }))
      );

      const resp = await fetch('/api/extract-pdfs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ files: payloadFiles }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        setExtractError(data.error || 'PDF fayllarni tahlil qilib bo‘lmadi.');
      } else {
        const extractedProblems: PythonProblem[] = data.problems || [];
        const newReports: ExtractionReport[] = data.reports || [];
        onPdfExtracted(newReports, extractedProblems);
        setExtractSuccess(
          `${extractedProblems.length} ta Python masalasi ajratib olindi va har biriga video dars hamda o‘yinli mashqlar tayyorlandi.`
        );
        setSelectedFiles([]);
      }
    } catch {
      setExtractError('PDF yuklashda tarmoq xatoligi yuz berdi.');
    } finally {
      setIsExtracting(false);
    }
  };

  const latestAddedProblems = problems.filter((p) => latestAddedIds.includes(p.id));

  return (
    <div className="space-y-10">
      {/* Section 1: Extracted PDFs Filter Audit */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-slate-900">
            1. Ikkita PDF dan faqat Python savollari ajratib olindi
          </h2>
          <p className="text-sm text-slate-600">
            Siz bergan ikkita IOAI PDF faylidagi kombinatorika, ehtimollik, matnli va nazariy savollar avtomatik chetlatilib, faqat Python kod masalalari olindi.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reports.map((rep, idx) => (
            <div key={idx} className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-2.5 min-w-0">
                  <FileText className="w-5 h-5 text-sky-600 shrink-0" />
                  <h3 className="font-semibold text-slate-900 truncate">{rep.fileName}</h3>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-xs font-mono tabular-nums text-slate-600 border-y border-slate-100 py-3">
                <span>Jami savol: {rep.totalQuestions}</span>
                <span aria-hidden="true">·</span>
                <span className="text-emerald-700 font-semibold">
                  Python olindi: {rep.pythonCount} ta
                </span>
                <span aria-hidden="true">·</span>
                <span className="text-slate-500">
                  Chetlatildi: {rep.totalQuestions - rep.pythonCount} ta
                </span>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                  <Filter className="w-3.5 h-3.5" />
                  <span>Olib tashlangan Python bo‘lmagan bo‘limlar:</span>
                </div>
                <ul className="space-y-1.5 text-xs text-slate-600">
                  {rep.skippedSummary.map((item, sIdx) => (
                    <li key={sIdx} className="flex items-start justify-between gap-3">
                      <span>
                        <span className="font-medium text-slate-800">{item.section}</span> —{' '}
                        {item.reason}
                      </span>
                      <span className="font-mono tabular-nums text-slate-500 shrink-0">
                        {item.count} ta
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 2: Generate Many Similar Questions */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="space-y-1 max-w-2xl">
          <h2 className="text-xl font-bold text-slate-900">
            2. Shu uslubda ko‘pgina yangi Python savollari yaratish
          </h2>
          <p className="text-sm text-slate-600">
            Mavzu va qiyinlik darajasini tanlang — tizim har bir yangi savol uchun videoli tushuntirish va 4 bosqichli o‘yinli mashqlarni avtomatik yaratadi.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-slate-600">Mavzu</label>
            <select
              value={genTopic}
              onChange={(e) => setGenTopic(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
            >
              {topics.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-slate-600">Qiyinlik darajasi</label>
            <select
              value={genDifficulty}
              onChange={(e) => setGenDifficulty(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
            >
              <option value="aralash">Aralash (Oson → Qiyin)</option>
              <option value="oson">Oson</option>
              <option value="orta">O‘rta</option>
              <option value="qiyin">Qiyin (Olimpiada)</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-slate-600">Savollar soni</label>
            <select
              value={genCount}
              onChange={(e) => setGenCount(Number(e.target.value))}
              className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
            >
              <option value={3}>3 ta yangi savol</option>
              <option value={4}>4 ta yangi savol</option>
              <option value={6}>6 ta yangi savol</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => onGenerateBatch(genTopic, genCount, genDifficulty)}
            disabled={isGeneratingBatch}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 transition-colors disabled:opacity-60 cursor-pointer"
          >
            {isGeneratingBatch ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Sparkles className="w-4 h-4" />
            )}
            {isGeneratingBatch
              ? 'Yangi savollar va video darslar yaratilmoqda...'
              : `${genCount} ta yangi Python masalasi yaratish`}
          </button>
        </div>

        {latestAddedProblems.length > 0 && (
          <div className="pt-4 border-t border-slate-100 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700">
              <CheckCircle2 className="w-4 h-4" />
              <span>Yangi yaratilgan / yuklangan savollar ({latestAddedProblems.length} ta):</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {latestAddedProblems.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between gap-3 p-3.5 rounded-lg border border-slate-200 bg-slate-50"
                >
                  <div className="min-w-0">
                    <div className="text-xs text-slate-500 truncate">
                      {p.topic} · {p.difficulty}
                    </div>
                    <div className="text-sm font-semibold text-slate-900 truncate">{p.title}</div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onOpenProblemVideo(p.id)}
                      className="p-2 text-sky-700 hover:bg-sky-100 rounded-lg cursor-pointer"
                      title="Video dars"
                    >
                      <Video className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenProblemGame(p.id)}
                      className="p-2 text-emerald-700 hover:bg-emerald-100 rounded-lg cursor-pointer"
                      title="O‘yinli mashq"
                    >
                      <Gamepad2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Section 3: Upload New PDFs */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-slate-900">
            3. Boshqa PDF fayllarni yuklash (1 yoki 2 ta)
          </h2>
          <p className="text-sm text-slate-600">
            Qo‘shimcha imtihon PDF fayllaringiz bo‘lsa yuklang — faqat Python masalalari ajratib olinadi.
          </p>
        </div>

        <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-300 hover:border-sky-400 rounded-xl p-8 text-center cursor-pointer bg-slate-50/70 transition-colors">
          <Upload className="w-7 h-7 text-sky-600 mb-3" />
          <span className="text-sm font-semibold text-slate-900">
            PDF fayllarni tanlash uchun bosing (maksimum 2 ta PDF)
          </span>
          <span className="text-xs text-slate-500 mt-1">
            Faqat .pdf formatdagi fayllar qabul qilinadi
          </span>
          <input
            type="file"
            accept="application/pdf,.pdf"
            multiple
            onChange={handleFileChange}
            className="hidden"
          />
        </label>

        {selectedFiles.length > 0 && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-lg bg-slate-50 border border-slate-200">
            <div className="text-sm text-slate-700 space-y-1">
              {selectedFiles.map((f, i) => (
                <div key={i} className="font-mono text-xs">
                  {i + 1}. {f.name} ({Math.round(f.size / 1024)} KB)
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={handleExtractSubmit}
              disabled={isExtracting}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isExtracting && <Loader2 className="w-4 h-4 animate-spin" />}
              {isExtracting ? 'PDF tahlil qilinmoqda...' : 'Python savollarini ajratib olish'}
            </button>
          </div>
        )}

        {extractError && (
          <div className="rounded-lg bg-red-50 border border-red-200 p-4 text-sm text-red-800">
            {extractError}
          </div>
        )}

        {extractSuccess && (
          <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-4 text-sm text-emerald-900">
            {extractSuccess}
          </div>
        )}
      </section>
    </div>
  );
};
