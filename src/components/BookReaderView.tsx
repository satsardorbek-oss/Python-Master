import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Eye,
  Gamepad2,
  Play,
  ShieldAlert,
  Sparkles,
  Timer,
  Video,
} from 'lucide-react';
import { BookChapter, PythonProblem } from '../types';

interface BookReaderViewProps {
  chapters: BookChapter[];
  problems: PythonProblem[];
  activeChapterNumber: number;
  onSelectChapter: (num: number) => void;
  readExamples: string[];
  completedGames: Record<string, string[]>;
  watchedVideos: string[];
  onMarkExampleRead: (exampleId: string, xp?: number) => void;
  onOpenProblemVideo: (problemId: string) => void;
  onOpenProblemPractice: (problemId: string) => void;
  onOpenTraps: () => void;
  onOpenChapterExam: (chapterNumber: number) => void;
}

export function BookReaderView({
  chapters,
  problems,
  activeChapterNumber,
  onSelectChapter,
  readExamples,
  completedGames,
  watchedVideos,
  onMarkExampleRead,
  onOpenProblemVideo,
  onOpenProblemPractice,
  onOpenTraps,
  onOpenChapterExam,
}: BookReaderViewProps) {
  const [guesses, setGuesses] = useState<Record<string, string>>({});
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  const activeChapter = useMemo(
    () => chapters.find((c) => c.number === activeChapterNumber) || chapters[0],
    [chapters, activeChapterNumber]
  );

  const problemMap = useMemo(() => {
    const map = new Map<string, PythonProblem>();
    for (const p of problems) {
      map.set(p.id, p);
    }
    return map;
  }, [problems]);

  const totalBookExamples = useMemo(
    () =>
      chapters.reduce(
        (sum, ch) => sum + ch.sections.filter((s) => Boolean(s.example)).length,
        0
      ),
    [chapters]
  );

  const totalBookExercises = useMemo(
    () => chapters.reduce((sum, ch) => sum + ch.exerciseIds.length, 0),
    [chapters]
  );

  const solvedBookExercises = useMemo(() => {
    let count = 0;
    for (const ch of chapters) {
      for (const exId of ch.exerciseIds) {
        const gCount = (completedGames[exId] || []).length;
        const vid = watchedVideos.includes(exId);
        if (gCount >= 1 || vid) {
          count += 1;
        }
      }
    }
    return count;
  }, [chapters, completedGames, watchedVideos]);

  const chapterExercises = useMemo(
    () =>
      activeChapter.exerciseIds
        .map((id) => problemMap.get(id))
        .filter((p): p is PythonProblem => Boolean(p)),
    [activeChapter.exerciseIds, problemMap]
  );

  const handleRevealExample = (exampleId: string) => {
    setRevealedIds((prev) => ({ ...prev, [exampleId]: true }));
    onMarkExampleRead(exampleId, 10);
  };

  const handleSelectChapter = (num: number) => {
    onSelectChapter(num);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-8">
      {/* Top Book Banner */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-medium">
              <span>PYTHON — IOAI savollari uchun amaliy qo‘llanma</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">15 bob</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{totalBookExamples} ta kod misoli</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{totalBookExercises} ta A-ilova mashqi</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
              Kitob bo‘yicha interaktiv darslik: avval taxmin qiling, keyin haqiqiy natijani tekshiring
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              Har bir bobdagi kod misollarining natijasini avval o‘zingiz taxmin qilib ko‘ring, so‘ngra haqiqiy Python chiqishini ochib +10 XP oling. Bob yakunida 5 ta maxsus mashqni video dars va 4 bosqichli o‘yinda mustahkamlang.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenTraps}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-amber-900 bg-amber-50 border border-amber-200 rounded-lg hover:bg-amber-100 transition-colors whitespace-nowrap cursor-pointer"
            >
              <ShieldAlert className="w-4 h-4 text-amber-700" />
              B-ilova: 18 ta tuzoq
            </button>
            <a
              href="/assets/aistudio/Python_IOAI_kitob_a947d6da.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap"
            >
              <ExternalLink className="w-4 h-4 text-slate-500" />
              Asl PDF kitobni ochish
            </a>
          </div>
        </div>

        {/* 3-stat progress row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5 border-t border-slate-100">
          <div className="flex items-center justify-between bg-slate-50 border border-slate-200/80 rounded-xl px-4 py-3">
            <span className="text-xs text-slate-600">O‘rganilgan kod misollari</span>
            <span className="text-base font-bold font-mono tabular-nums text-sky-700">
              {readExamples.length} / {totalBookExamples}
            </span>
          </div>
          <div className="flex items-center justify-between bg-slate-50 border border-slate-200/80 rounded-xl px-4 py-3">
            <span className="text-xs text-slate-600">Ishlangan bob mashqlari</span>
            <span className="text-base font-bold font-mono tabular-nums text-emerald-700">
              {solvedBookExercises} / {totalBookExercises}
            </span>
          </div>
          <div className="flex items-center justify-between bg-slate-50 border border-slate-200/80 rounded-xl px-4 py-3">
            <span className="text-xs text-slate-600">Joriy faol bob</span>
            <span className="text-base font-bold font-mono tabular-nums text-slate-900">
              {activeChapter.number} / {chapters.length}
            </span>
          </div>
        </div>
      </section>

      {/* Main 2-column Reader Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Sticky Chapter Index */}
        <aside className="lg:col-span-4 lg:sticky lg:top-20 bg-white border border-slate-200 rounded-2xl p-4 space-y-3">
          <div className="flex items-center justify-between px-2 pb-2 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-sky-700" />
              <h2 className="text-sm font-bold text-slate-900">Mundarija (15 bob)</h2>
            </div>
            <span className="text-xs font-mono tabular-nums text-slate-500">4–48-bet</span>
          </div>

          <div className="space-y-1 max-h-[68vh] overflow-y-auto pr-1">
            {chapters.map((ch) => {
              const chExamples = ch.sections.filter((s) => Boolean(s.example));
              const readInChapter = chExamples.filter(
                (s) => s.example && readExamples.includes(s.example.id)
              ).length;
              const solvedEx = ch.exerciseIds.filter(
                (id) => (completedGames[id] || []).length >= 1 || watchedVideos.includes(id)
              ).length;
              const isSelected = ch.number === activeChapter.number;
              const isAllRead = chExamples.length > 0 && readInChapter === chExamples.length;

              return (
                <button
                  key={ch.number}
                  type="button"
                  onClick={() => handleSelectChapter(ch.number)}
                  className={`w-full text-left px-3 py-2.5 rounded-xl transition-colors cursor-pointer border ${
                    isSelected
                      ? 'bg-sky-50 border-sky-200 text-slate-900'
                      : 'bg-white border-transparent hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2.5 min-w-0">
                      <span
                        className={`font-mono tabular-nums text-xs font-bold mt-0.5 shrink-0 ${
                          isSelected ? 'text-sky-700' : 'text-slate-400'
                        }`}
                      >
                        {String(ch.number).padStart(2, '0')}
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs sm:text-sm font-semibold leading-snug truncate">
                          {ch.title}
                        </div>
                        <div className="flex items-center gap-2 text-[11px] text-slate-500 font-mono tabular-nums mt-0.5">
                          <span>
                            {readInChapter}/{chExamples.length} misol
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>
                            {solvedEx}/{ch.exerciseIds.length} mashq
                          </span>
                        </div>
                      </div>
                    </div>
                    {isAllRead && solvedEx === ch.exerciseIds.length && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Right Active Chapter Content */}
        <div className="lg:col-span-8 space-y-6">
          {/* Chapter Intro Card */}
          <article className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2 text-xs text-sky-700 font-semibold">
                <span className="font-mono tabular-nums">{activeChapter.number}-BOB</span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span className="text-slate-500 font-normal font-mono tabular-nums">
                  {activeChapter.pageRange}
                </span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span className="text-slate-500 font-normal font-mono tabular-nums">
                  {activeChapter.exerciseIds.length} ta mashq
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={activeChapter.number <= 1}
                  onClick={() => handleSelectChapter(activeChapter.number - 1)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  Oldingi bob
                </button>
                <button
                  type="button"
                  disabled={activeChapter.number >= chapters.length}
                  onClick={() => handleSelectChapter(activeChapter.number + 1)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
                >
                  Keyingi bob
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                {activeChapter.title}
              </h2>
              <p className="text-xs font-mono text-slate-500">{activeChapter.subtitle}</p>
            </div>

            <p className="text-sm sm:text-base text-slate-700 leading-relaxed bg-slate-50 border border-slate-200/80 rounded-xl p-4">
              {activeChapter.introUz}
            </p>
          </article>

          {/* Chapter Sections */}
          {activeChapter.sections.map((section, idx) => {
            const ex = section.example;
            const isAlreadyRead = ex ? readExamples.includes(ex.id) : false;
            const isRevealed = ex ? Boolean(revealedIds[ex.id]) || isAlreadyRead : false;

            return (
              <section
                key={section.id}
                className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5"
              >
                <div className="space-y-2">
                  <div className="text-xs font-mono tabular-nums text-slate-400">
                    {activeChapter.number}.{idx + 1}-bo‘lim
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                    {section.heading}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    {section.proseUz}
                  </p>
                </div>

                {/* Optional Clean Reference Table */}
                {section.table && (
                  <div className="space-y-2 pt-1">
                    <div className="text-xs font-semibold text-slate-700">
                      {section.table.title}
                    </div>
                    <div className="overflow-x-auto border border-slate-200 rounded-xl">
                      <table className="w-full text-left text-xs sm:text-sm">
                        <thead className="bg-slate-50 border-b border-slate-200 text-slate-700">
                          <tr>
                            {section.table.headers.map((header) => (
                              <th key={header} className="px-4 py-2.5 font-semibold whitespace-nowrap">
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {section.table.rows.map((row, rIdx) => (
                            <tr key={rIdx} className="hover:bg-slate-50/70">
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={`px-4 py-2.5 text-slate-700 ${
                                    cIdx === 0 || cIdx === row.length - 1
                                      ? 'font-mono text-xs text-slate-900'
                                      : ''
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* Optional Interactive Worked Example */}
                {ex && (
                  <div className="space-y-3 pt-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-slate-800">
                        Ishlaydigan misol: {ex.title}
                      </span>
                      {isAlreadyRead && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          O‘rganildi (+10 XP)
                        </span>
                      )}
                    </div>

                    <pre className="rounded-xl bg-slate-950 text-slate-100 p-4 font-mono text-xs sm:text-sm leading-6 overflow-x-auto">
                      {ex.code}
                    </pre>

                    {!isRevealed ? (
                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 bg-slate-50 border border-slate-200 rounded-xl p-3">
                        <input
                          type="text"
                          value={guesses[ex.id] || ''}
                          onChange={(e) =>
                            setGuesses((prev) => ({ ...prev, [ex.id]: e.target.value }))
                          }
                          placeholder="Avval natijani o‘zingiz taxmin qilib yozing (ixtiyoriy)..."
                          className="flex-1 px-3 py-2 text-xs sm:text-sm font-mono bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
                        />
                        <button
                          type="button"
                          onClick={() => handleRevealExample(ex.id)}
                          className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          Haqiqiy natijani ko‘rish (+10 XP)
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {guesses[ex.id]?.trim() && (
                          <div className="text-xs text-slate-600 px-1">
                            Sizning taxminingiz:{' '}
                            <code className="font-mono text-slate-900 bg-slate-100 px-1.5 py-0.5 rounded">
                              {guesses[ex.id]}
                            </code>
                          </div>
                        )}
                        <div className="rounded-xl bg-[#0F172A] border border-slate-800 p-4 space-y-1.5">
                          <div className="text-[11px] font-medium text-sky-400">
                            Python haqiqiy chiqishi:
                          </div>
                          <pre className="font-mono text-xs sm:text-sm text-emerald-300 leading-6 overflow-x-auto whitespace-pre-wrap">
                            {ex.actualOutput}
                          </pre>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-sky-50/70 border border-sky-200/80 rounded-xl p-3.5">
                          <strong className="text-slate-900">Tushuntirish: </strong>
                          {ex.explanationUz}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {/* Optional Remember / Trap Callout (No border-l-4) */}
                {section.callout && (
                  <div
                    className={`rounded-xl p-4 border text-xs sm:text-sm leading-relaxed ${
                      section.callout.type === 'trap'
                        ? 'bg-amber-50 border-amber-200 text-amber-950'
                        : 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    }`}
                  >
                    <div className="flex items-center gap-2 font-bold mb-1">
                      {section.callout.type === 'trap' ? (
                        <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0" />
                      ) : (
                        <Sparkles className="w-4 h-4 text-emerald-700 shrink-0" />
                      )}
                      <span>{section.callout.title}</span>
                    </div>
                    <p>{section.callout.text}</p>
                  </div>
                )}
              </section>
            );
          })}

          {/* Chapter Exercises & Chapter Exam Launcher */}
          <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
              <div className="space-y-1">
                <div className="text-xs font-medium text-sky-700">
                  A-ilova mashqlari · {activeChapter.number}-bob amaliyoti
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  {activeChapter.number}-bob bo‘yicha 5 ta tekshirish mashqi
                </h3>
                <p className="text-xs sm:text-sm text-slate-600">
                  Har bir mashqni avval o‘zingiz yechib ko‘ring, keyin qadam-baqadam video tushuntirish va 4 bosqichli o‘yinda sinab ko‘ring.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenChapterExam(activeChapter.number)}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Timer className="w-4 h-4" />
                Ushbu bobdan 5 savollik sinov
              </button>
            </div>

            {chapterExercises.length === 0 ? (
              <p className="text-sm text-slate-500">Ushbu bob mashqlari topilmadi.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {chapterExercises.map((prob, idx) => {
                  const gamesDone = (completedGames[prob.id] || []).length;
                  const watched = watchedVideos.includes(prob.id);
                  return (
                    <article
                      key={prob.id}
                      className="border border-slate-200 rounded-xl p-4 flex flex-col justify-between gap-3 hover:border-slate-300 transition-colors"
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-2 text-xs text-slate-500 font-mono tabular-nums">
                          <span>
                            Mashq {activeChapter.number}.{idx + 1} · {prob.difficulty}
                          </span>
                          <span className={gamesDone >= 2 ? 'text-emerald-700 font-semibold' : ''}>
                            {gamesDone}/4 o‘yin {watched ? '· ✓ video' : ''}
                          </span>
                        </div>
                        <h4 className="text-sm font-bold text-slate-900">{prob.title}</h4>
                        <pre className="rounded-lg bg-slate-950 text-slate-100 p-3 font-mono text-xs leading-5 overflow-x-auto max-h-28">
                          {prob.code}
                        </pre>
                      </div>

                      <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
                        <button
                          type="button"
                          onClick={() => onOpenProblemVideo(prob.id)}
                          className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 transition-colors whitespace-nowrap cursor-pointer"
                        >
                          <Video className="w-3.5 h-3.5" />
                          Video dars
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenProblemPractice(prob.id)}
                          className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors whitespace-nowrap cursor-pointer"
                        >
                          <Gamepad2 className="w-3.5 h-3.5 text-emerald-600" />
                          O‘yinli mashq
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {/* Bottom chapter pagination */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <button
                type="button"
                disabled={activeChapter.number <= 1}
                onClick={() => handleSelectChapter(activeChapter.number - 1)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                {activeChapter.number > 1 ? `${activeChapter.number - 1}-bob` : 'Boshi'}
              </button>
              <button
                type="button"
                disabled={activeChapter.number >= chapters.length}
                onClick={() => handleSelectChapter(activeChapter.number + 1)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                {activeChapter.number < chapters.length
                  ? `Keyingi: ${activeChapter.number + 1}-bob`
                  : 'Kitob yakunlandi'}
                <Play className="w-3.5 h-3.5" />
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
