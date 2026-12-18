import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Gamepad2,
  Play,
  RotateCcw,
  Timer,
  Video,
  XCircle,
} from 'lucide-react';
import { BookChapter, ExamAttempt, PythonProblem } from '../types';
import { getProblemChapter } from '../data/roadmapCurriculum';

interface MockExamSimulatorProps {
  problems: PythonProblem[];
  chapters: BookChapter[];
  examHistory: ExamAttempt[];
  initialChapterFilter?: number | null;
  onSaveAttempt: (attempt: ExamAttempt, bonusXp: number) => void;
  onOpenChapter: (chapterNumber: number) => void;
  onOpenProblemVideo: (problemId: string) => void;
  onOpenProblemPractice: (problemId: string) => void;
}

type ExamPhase = 'setup' | 'active' | 'review';

interface ExamSession {
  modeLabel: string;
  questions: PythonProblem[];
  totalTimeSec: number;
  timeLeftSec: number;
  currentIndex: number;
  answers: Record<string, number>;
  startedAtMs: number;
}

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function formatClock(totalSeconds: number): string {
  const s = Math.max(0, totalSeconds);
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function MockExamSimulator({
  problems,
  chapters,
  examHistory,
  initialChapterFilter,
  onSaveAttempt,
  onOpenChapter,
  onOpenProblemVideo,
  onOpenProblemPractice,
}: MockExamSimulatorProps) {
  const [phase, setPhase] = useState<ExamPhase>('setup');
  const [selectedChapter, setSelectedChapter] = useState<number>(initialChapterFilter || 1);
  const [session, setSession] = useState<ExamSession | null>(null);
  const [lastAttempt, setLastAttempt] = useState<ExamAttempt | null>(null);
  const [lastBonusXp, setLastBonusXp] = useState<number>(0);

  useEffect(() => {
    if (initialChapterFilter && initialChapterFilter >= 1 && initialChapterFilter <= 15) {
      setSelectedChapter(initialChapterFilter);
    }
  }, [initialChapterFilter]);

  const mcqProblems = useMemo(
    () =>
      problems.filter(
        (p) => p.games?.outputQuiz?.options && p.games.outputQuiz.options.length >= 2
      ),
    [problems]
  );

  // Countdown timer when active
  useEffect(() => {
    if (phase !== 'active' || !session) return;
    const timer = window.setInterval(() => {
      setSession((prev) => {
        if (!prev) return prev;
        if (prev.timeLeftSec <= 1) {
          return { ...prev, timeLeftSec: 0 };
        }
        return { ...prev, timeLeftSec: prev.timeLeftSec - 1 };
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase, session !== null]);

  // Auto-submit when timer hits 0
  useEffect(() => {
    if (phase === 'active' && session && session.timeLeftSec === 0) {
      finishExam(session);
    }
  }, [phase, session?.timeLeftSec]);

  const startExam = (mode: 'quick10' | 'full20' | 'chapter5', chapterNum?: number) => {
    let chosen: PythonProblem[] = [];
    let modeLabel = '';
    let totalTimeSec = 600;

    if (mode === 'quick10') {
      chosen = shuffle(mcqProblems).slice(0, Math.min(10, mcqProblems.length));
      modeLabel = 'Tezkor IOAI Nazorati (10 savol)';
      totalTimeSec = 12 * 60;
    } else if (mode === 'full20') {
      chosen = shuffle(mcqProblems).slice(0, Math.min(20, mcqProblems.length));
      modeLabel = 'To‘liq IOAI Saralash Imtihoni (20 savol)';
      totalTimeSec = 25 * 60;
    } else {
      const targetCh = chapterNum || selectedChapter;
      const inChapter = mcqProblems.filter((p) => getProblemChapter(p) === targetCh);
      const bookFirst = [
        ...inChapter.filter((p) => p.pdfGroup === 'book'),
        ...shuffle(inChapter.filter((p) => p.pdfGroup !== 'book')),
      ];
      if (bookFirst.length >= 5) {
        chosen = bookFirst.slice(0, 5);
      } else {
        const usedIds = new Set(bookFirst.map((p) => p.id));
        const neighbors = shuffle(mcqProblems.filter((p) => !usedIds.has(p.id)));
        chosen = [...bookFirst, ...neighbors].slice(0, 5);
      }
      modeLabel = `${targetCh}-bob bo‘yicha sinov (5 savol)`;
      totalTimeSec = 7 * 60;
    }

    if (chosen.length === 0) return;

    setSession({
      modeLabel,
      questions: chosen,
      totalTimeSec,
      timeLeftSec: totalTimeSec,
      currentIndex: 0,
      answers: {},
      startedAtMs: Date.now(),
    });
    setPhase('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const finishExam = (currentSession: ExamSession) => {
    const durationSec = Math.max(
      1,
      currentSession.totalTimeSec - currentSession.timeLeftSec
    );
    let correctCount = 0;
    const chapterTotals: Record<number, { total: number; correct: number }> = {};

    for (const q of currentSession.questions) {
      const ch = getProblemChapter(q);
      if (!chapterTotals[ch]) {
        chapterTotals[ch] = { total: 0, correct: 0 };
      }
      chapterTotals[ch].total += 1;

      const userAns = currentSession.answers[q.id];
      if (userAns === q.games.outputQuiz.correctIndex) {
        correctCount += 1;
        chapterTotals[ch].correct += 1;
      }
    }

    const weakChapters = Object.entries(chapterTotals)
      .filter(([, stat]) => stat.correct / stat.total < 0.7)
      .map(([chStr]) => Number(chStr))
      .sort((a, b) => a - b);

    const scorePct = Math.round((correctCount / currentSession.questions.length) * 100);
    const bonusXp = correctCount * 10 + (scorePct >= 80 ? 40 : 0);

    const attempt: ExamAttempt = {
      id: `exam-${Date.now()}`,
      dateIso: new Date().toISOString(),
      modeLabel: currentSession.modeLabel,
      totalQuestions: currentSession.questions.length,
      correctCount,
      durationSec,
      scorePct,
      weakChapters,
    };

    setLastAttempt(attempt);
    setLastBonusXp(bonusXp);
    onSaveAttempt(attempt, bonusXp);
    setPhase('review');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const chapterBreakdown = useMemo(() => {
    if (!session) return [];
    const map = new Map<number, { total: number; correct: number }>();
    for (const q of session.questions) {
      const ch = getProblemChapter(q);
      const entry = map.get(ch) || { total: 0, correct: 0 };
      entry.total += 1;
      if (session.answers[q.id] === q.games.outputQuiz.correctIndex) {
        entry.correct += 1;
      }
      map.set(ch, entry);
    }
    return Array.from(map.entries())
      .map(([chapterNumber, stat]) => ({
        chapterNumber,
        title:
          chapters.find((c) => c.number === chapterNumber)?.title ||
          `${chapterNumber}-bob`,
        total: stat.total,
        correct: stat.correct,
        pct: Math.round((stat.correct / stat.total) * 100),
      }))
      .sort((a, b) => a.chapterNumber - b.chapterNumber);
  }, [session, chapters]);

  return (
    <div className="space-y-8">
      {/* SETUP PHASE */}
      {phase === 'setup' && (
        <>
          <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="space-y-2 max-w-3xl">
              <div className="text-xs font-medium text-sky-700">
                Vaqtli IOAI Saralash Simulyatori · {mcqProblems.length} ta kod savoli bazasi
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Haqiqiy olimpiada sharoitida Python tezligi va aniqligingizni sinang
              </h1>
              <p className="text-sm text-slate-600 leading-relaxed">
                Imtihon yakunida qaysi boblarda xato qilganingiz avtomatik aniqlanadi va to‘g‘ridan-to‘g‘ri shu bob darsligi hamda video tushuntirishiga yo‘naltiriladi.
              </p>
            </div>

            {/* 3 Exam Mode Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Quick 10 */}
              <article className="border border-slate-200 rounded-2xl p-6 flex flex-col justify-between gap-5 bg-slate-50/50">
                <div className="space-y-2">
                  <div className="text-xs font-mono tabular-nums text-slate-500">
                    10 savol · 12:00 daqiqa
                  </div>
                  <h2 className="text-lg font-bold text-slate-900">Tezkor Nazorat</h2>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Barcha 15 bobdan tasodifiy tanlangan 10 ta kod chiqishi savoli. Kundalik qizish mashqi uchun ideal.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => startExam('quick10')}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 transition-colors cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" />
                  10 savollik sinovni boshlash
                </button>
              </article>

              {/* Full 20 */}
              <article className="border border-slate-900 rounded-2xl p-6 flex flex-col justify-between gap-5 bg-white">
                <div className="space-y-2">
                  <div className="text-xs font-mono tabular-nums text-sky-700 font-semibold">
                    20 savol · 25:00 daqiqa
                  </div>
                  <h2 className="text-lg font-bold text-slate-900">To‘liq IOAI Saralash</h2>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Asoslardan tortib closure, generator, NumPy, Pandas va ML formulalarigacha to‘liq olimpiada formati.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => startExam('full20')}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <Timer className="w-3.5 h-3.5" />
                  20 savollik imtihonni boshlash
                </button>
              </article>

              {/* Chapter 5 */}
              <article className="border border-slate-200 rounded-2xl p-6 flex flex-col justify-between gap-5 bg-slate-50/50">
                <div className="space-y-3">
                  <div className="text-xs font-mono tabular-nums text-slate-500">
                    5 savol · 07:00 daqiqa
                  </div>
                  <h2 className="text-lg font-bold text-slate-900">Bob bo‘yicha imtihon</h2>
                  <select
                    value={selectedChapter}
                    onChange={(e) => setSelectedChapter(Number(e.target.value))}
                    className="w-full px-3 py-2 text-xs font-medium bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
                  >
                    {chapters.map((ch) => (
                      <option key={ch.number} value={ch.number}>
                        {ch.number}-bob. {ch.title}
                      </option>
                    ))}
                  </select>
                </div>
                <button
                  type="button"
                  onClick={() => startExam('chapter5', selectedChapter)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-slate-900 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" />
                  {selectedChapter}-bobdan sinov boshlash
                </button>
              </article>
            </div>
          </section>

          {/* Past Attempts History */}
          <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base sm:text-lg font-bold text-slate-900">
                Imtihon natijalari tarixi
              </h2>
              <span className="text-xs font-mono tabular-nums text-slate-500">
                Jami urinishlar: {examHistory.length}
              </span>
            </div>

            {examHistory.length === 0 ? (
              <p className="text-xs sm:text-sm text-slate-500 py-4">
                Hali birorta sinov imtihoni topshirilmagan. Yuqoridagi rejimlardan birini tanlab boshlang.
              </p>
            ) : (
              <div className="overflow-x-auto border border-slate-200 rounded-xl">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-700">
                    <tr>
                      <th className="px-4 py-2.5 font-semibold">Rejim</th>
                      <th className="px-4 py-2.5 font-semibold">Natija</th>
                      <th className="px-4 py-2.5 font-semibold">Foiz</th>
                      <th className="px-4 py-2.5 font-semibold">Sarflangan vaqt</th>
                      <th className="px-4 py-2.5 font-semibold">Takrorlash kerak boblar</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {examHistory.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-50/70">
                        <td className="px-4 py-2.5 font-medium text-slate-900">
                          {item.modeLabel}
                        </td>
                        <td className="px-4 py-2.5 font-mono tabular-nums text-slate-700">
                          {item.correctCount} / {item.totalQuestions}
                        </td>
                        <td
                          className={`px-4 py-2.5 font-mono tabular-nums font-bold ${
                            item.scorePct >= 75 ? 'text-emerald-700' : 'text-amber-700'
                          }`}
                        >
                          {item.scorePct}%
                        </td>
                        <td className="px-4 py-2.5 font-mono tabular-nums text-slate-600">
                          {formatClock(item.durationSec)}
                        </td>
                        <td className="px-4 py-2.5">
                          {item.weakChapters.length === 0 ? (
                            <span className="text-xs text-emerald-700 font-medium">
                              Barcha boblar yaxshi
                            </span>
                          ) : (
                            <div className="flex flex-wrap gap-2">
                              {item.weakChapters.map((ch) => (
                                <button
                                  key={ch}
                                  type="button"
                                  onClick={() => onOpenChapter(ch)}
                                  className="text-xs font-medium text-sky-700 hover:underline cursor-pointer"
                                >
                                  {ch}-bob
                                </button>
                              ))}
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </>
      )}

      {/* ACTIVE EXAM PHASE */}
      {phase === 'active' && session && (
        (() => {
          const currentQuestion = session.questions[session.currentIndex];
          const chosen = session.answers[currentQuestion.id];
          const answeredCount = Object.keys(session.answers).length;
          const lowTime = session.timeLeftSec <= 60;

          return (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Main Question Area */}
              <section className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                  <div className="space-y-0.5">
                    <div className="text-xs text-slate-500">{session.modeLabel}</div>
                    <div className="text-sm font-bold text-slate-900 font-mono tabular-nums">
                      Savol {session.currentIndex + 1} / {session.questions.length}
                    </div>
                  </div>

                  <div
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border font-mono tabular-nums text-sm font-bold ${
                      lowTime
                        ? 'bg-rose-50 border-rose-200 text-rose-700'
                        : 'bg-slate-50 border-slate-200 text-slate-900'
                    }`}
                  >
                    <Timer className="w-4 h-4" />
                    {formatClock(session.timeLeftSec)}
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="text-xs text-slate-500">
                    {getProblemChapter(currentQuestion)}-bob · {currentQuestion.topic} ·{' '}
                    {currentQuestion.title}
                  </div>
                  <p className="text-sm sm:text-base font-medium text-slate-800">
                    {currentQuestion.games.outputQuiz.prompt}
                  </p>
                  <pre className="rounded-xl bg-slate-950 text-slate-100 p-4 font-mono text-xs sm:text-sm leading-6 overflow-x-auto">
                    {currentQuestion.games.outputQuiz.code}
                  </pre>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {currentQuestion.games.outputQuiz.options.map((opt, oIdx) => {
                    const isSelected = chosen === oIdx;
                    return (
                      <button
                        key={oIdx}
                        type="button"
                        onClick={() =>
                          setSession((prev) =>
                            prev
                              ? {
                                  ...prev,
                                  answers: {
                                    ...prev.answers,
                                    [currentQuestion.id]: oIdx,
                                  },
                                }
                              : prev
                          )
                        }
                        className={`text-left px-4 py-3.5 rounded-xl border text-xs sm:text-sm font-mono transition-colors cursor-pointer ${
                          isSelected
                            ? 'border-sky-600 bg-sky-50 text-sky-950 font-semibold'
                            : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-800'
                        }`}
                      >
                        <span className="text-slate-400 mr-2">
                          {String.fromCharCode(65 + oIdx)})
                        </span>
                        {opt}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    disabled={session.currentIndex <= 0}
                    onClick={() =>
                      setSession((prev) =>
                        prev ? { ...prev, currentIndex: prev.currentIndex - 1 } : prev
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 disabled:opacity-40 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Oldingi
                  </button>

                  <div className="flex items-center gap-2.5">
                    {session.currentIndex < session.questions.length - 1 ? (
                      <button
                        type="button"
                        onClick={() =>
                          setSession((prev) =>
                            prev ? { ...prev, currentIndex: prev.currentIndex + 1 } : prev
                          )
                        }
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 cursor-pointer"
                      >
                        Keyingi savol
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => finishExam(session)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-emerald-600 rounded-lg hover:bg-emerald-700 cursor-pointer"
                      >
                        Imtihonni yakunlash
                      </button>
                    )}
                  </div>
                </div>
              </section>

              {/* Navigator Sidebar */}
              <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-700">Savollar xaritasi</span>
                  <span className="font-mono tabular-nums text-slate-500">
                    Belgilandi: {answeredCount} / {session.questions.length}
                  </span>
                </div>

                <div className="grid grid-cols-5 gap-2">
                  {session.questions.map((q, idx) => {
                    const isAnswered = session.answers[q.id] !== undefined;
                    const isCurrent = idx === session.currentIndex;
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() =>
                          setSession((prev) => (prev ? { ...prev, currentIndex: idx } : prev))
                        }
                        className={`py-2 text-xs font-mono tabular-nums rounded-lg border transition-colors cursor-pointer ${
                          isCurrent
                            ? 'border-sky-600 bg-sky-600 text-white font-bold'
                            : isAnswered
                            ? 'border-emerald-200 bg-emerald-50 text-emerald-800 font-semibold'
                            : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => finishExam(session)}
                  className="w-full py-2.5 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  Imtihonni muddatidan oldin yakunlash
                </button>
              </aside>
            </div>
          );
        })()
      )}

      {/* REVIEW PHASE */}
      {phase === 'review' && session && lastAttempt && (
        <div className="space-y-8">
          {/* Score Summary */}
          <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700">
                  <Award className="w-4 h-4" />
                  <span>{lastAttempt.modeLabel} yakunlandi</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-mono tabular-nums">
                  Natija: {lastAttempt.correctCount} / {lastAttempt.totalQuestions} (
                  {lastAttempt.scorePct}%)
                </h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  Sarflangan vaqt:{' '}
                  <span className="font-mono tabular-nums font-semibold">
                    {formatClock(lastAttempt.durationSec)}
                  </span>{' '}
                  · Qo‘shilgan tajriba:{' '}
                  <span className="font-mono tabular-nums font-semibold text-sky-700">
                    +{lastBonusXp} XP
                  </span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setPhase('setup')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Yangi imtihon topshirish
                </button>
              </div>
            </div>

            {/* Per-Chapter Breakdown Diagnostics */}
            <div className="space-y-3 pt-4 border-t border-slate-100">
              <h3 className="text-sm font-bold text-slate-900">
                Boblar bo‘yicha natija tahlili
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {chapterBreakdown.map((ch) => {
                  const weak = ch.pct < 70;
                  return (
                    <div
                      key={ch.chapterNumber}
                      className={`border rounded-xl p-4 flex flex-col justify-between gap-3 ${
                        weak
                          ? 'bg-amber-50 border-amber-200'
                          : 'bg-emerald-50/70 border-emerald-200'
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-xs font-mono tabular-nums">
                          <span className="font-bold text-slate-900">
                            {ch.chapterNumber}-bob
                          </span>
                          <span
                            className={`font-bold ${
                              weak ? 'text-amber-800' : 'text-emerald-800'
                            }`}
                          >
                            {ch.correct}/{ch.total} ({ch.pct}%)
                          </span>
                        </div>
                        <div className="text-xs font-medium text-slate-700 truncate">
                          {ch.title}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onOpenChapter(ch.chapterNumber)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:underline cursor-pointer w-fit"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        {weak ? 'Bobni qayta o‘qish' : 'Bobni ko‘rish'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Question-by-Question Review */}
          <section className="space-y-4">
            <h3 className="text-lg font-bold text-slate-900">
              Har bir savolning batafsil tahlili
            </h3>
            {session.questions.map((q, idx) => {
              const userChoice = session.answers[q.id];
              const correctIdx = q.games.outputQuiz.correctIndex;
              const isCorrect = userChoice === correctIdx;
              const chNum = getProblemChapter(q);

              return (
                <article
                  key={q.id}
                  className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-medium">
                      {isCorrect ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <XCircle className="w-4 h-4 text-rose-600" />
                      )}
                      <span className="font-mono tabular-nums font-bold text-slate-900">
                        #{idx + 1}
                      </span>
                      <span className="text-slate-500">
                        {chNum}-bob · {q.title}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenProblemVideo(q.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-sky-700 bg-sky-50 rounded-md hover:bg-sky-100 cursor-pointer"
                      >
                        <Video className="w-3.5 h-3.5" />
                        Video dars
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenProblemPractice(q.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-slate-700 bg-slate-100 rounded-md hover:bg-slate-200 cursor-pointer"
                      >
                        <Gamepad2 className="w-3.5 h-3.5 text-emerald-600" />
                        Mashq qilish
                      </button>
                    </div>
                  </div>

                  <pre className="rounded-xl bg-slate-950 text-slate-100 p-4 font-mono text-xs leading-6 overflow-x-auto">
                    {q.games.outputQuiz.code}
                  </pre>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div
                      className={`p-3 rounded-lg border ${
                        isCorrect
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                          : 'bg-rose-50 border-rose-200 text-rose-900'
                      }`}
                    >
                      <span className="font-semibold">Sizning javobingiz: </span>
                      <code className="font-mono">
                        {userChoice !== undefined
                          ? q.games.outputQuiz.options[userChoice]
                          : 'Tanlanmagan'}
                      </code>
                    </div>
                    <div className="p-3 rounded-lg border bg-emerald-50 border-emerald-200 text-emerald-900">
                      <span className="font-semibold">To‘g‘ri javob: </span>
                      <code className="font-mono">
                        {q.games.outputQuiz.options[correctIdx]}
                      </code>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-slate-50 border border-slate-200/80 rounded-xl p-3.5">
                    {q.games.outputQuiz.explanation}
                  </p>
                </article>
              );
            })}
          </section>
        </div>
      )}
    </div>
  );
}
