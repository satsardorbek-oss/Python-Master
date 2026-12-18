import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  RotateCcw,
  Search,
  ShieldAlert,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { GlossaryItem, TrapItem } from '../types';

interface TrapsAndGlossaryViewProps {
  traps: TrapItem[];
  glossary: GlossaryItem[];
  masteredTraps: string[];
  onMasterTrap: (trapId: string, xp?: number) => void;
  onOpenChapter: (chapterNumber: number) => void;
}

type AppendixTab = 'traps' | 'glossary';

interface GlossaryQuizQuestion {
  item: GlossaryItem;
  options: string[];
  correctIndex: number;
}

function buildGlossaryQuiz(glossary: GlossaryItem[]): GlossaryQuizQuestion[] {
  const pool = [...glossary];
  // Deterministic rotation mixed with slight shuffle per session trigger
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  const picked = pool.slice(0, 5);
  return picked.map((target) => {
    const distractors = glossary
      .filter((g) => g.id !== target.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
      .map((g) => g.meaningUz);
    const options = [target.meaningUz, ...distractors].sort(() => Math.random() - 0.5);
    return {
      item: target,
      options,
      correctIndex: options.indexOf(target.meaningUz),
    };
  });
}

export function TrapsAndGlossaryView({
  traps,
  glossary,
  masteredTraps,
  onMasterTrap,
  onOpenChapter,
}: TrapsAndGlossaryViewProps) {
  const [activeTab, setActiveTab] = useState<AppendixTab>('traps');

  // Traps drill state
  const [activeTrapIdx, setActiveTrapIdx] = useState<number>(0);
  const [selectedTrapOption, setSelectedTrapOption] = useState<number | null>(null);

  // Glossary filter + quiz state
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [chapterFilter, setChapterFilter] = useState<number | 'all'>('all');
  const [glossaryQuiz, setGlossaryQuiz] = useState<GlossaryQuizQuestion[] | null>(null);
  const [quizStep, setQuizStep] = useState<number>(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  const activeTrap = traps[activeTrapIdx] || traps[0];
  const isTrapAnswered = selectedTrapOption !== null;
  const isTrapCorrect = selectedTrapOption === activeTrap.correctIndex;

  const trapProgressPct = useMemo(
    () => (traps.length > 0 ? Math.round((masteredTraps.length / traps.length) * 100) : 0),
    [masteredTraps.length, traps.length]
  );

  const uniqueGlossaryChapters = useMemo(() => {
    const set = new Set<number>(glossary.map((g) => g.chapterNumber));
    return Array.from(set).sort((a, b) => a - b);
  }, [glossary]);

  const filteredGlossary = useMemo(() => {
    return glossary.filter((item) => {
      if (chapterFilter !== 'all' && item.chapterNumber !== chapterFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          item.term.toLowerCase().includes(q) ||
          item.meaningUz.toLowerCase().includes(q) ||
          item.example.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [glossary, chapterFilter, searchQuery]);

  const handleSelectTrapOption = (optIdx: number) => {
    if (selectedTrapOption !== null) return;
    setSelectedTrapOption(optIdx);
    if (optIdx === activeTrap.correctIndex) {
      onMasterTrap(activeTrap.id, 15);
    }
  };

  const handleJumpToTrap = (idx: number) => {
    setActiveTrapIdx(idx);
    setSelectedTrapOption(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNextTrap = () => {
    setActiveTrapIdx((prev) => (prev + 1) % traps.length);
    setSelectedTrapOption(null);
  };

  const handleStartGlossaryQuiz = () => {
    setGlossaryQuiz(buildGlossaryQuiz(glossary));
    setQuizStep(0);
    setQuizAnswers({});
  };

  const quizScore = useMemo(() => {
    if (!glossaryQuiz) return 0;
    return glossaryQuiz.reduce(
      (acc, q, idx) => (quizAnswers[idx] === q.correctIndex ? acc + 1 : acc),
      0
    );
  }, [glossaryQuiz, quizAnswers]);

  return (
    <div className="space-y-8">
      {/* Header & Segmented Switch */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="text-xs font-medium text-slate-500">
            B-ilova va C-ilova · Imtihondan oldingi tezkor takrorlash
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            IOAI tuzoqlari diagnostikasi va 32 ta Python atamasi
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            Testlarda eng ko‘p ball olib qo‘yadigan 18 ta Python tuzog‘ini mashq qiling va inglizcha IOAI savollarida uchraydigan 32 ta asosiy atamani yodlang.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl w-fit shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('traps')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'traps'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            B-ilova: {traps.length} ta Tuzoq
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('glossary')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'glossary'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            C-ilova: {glossary.length} ta Atama
          </button>
        </div>
      </section>

      {/* TRAPS TAB */}
      {activeTab === 'traps' && activeTrap && (
        <div className="space-y-8">
          {/* Mastery Bar + Diagnostic Quiz */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Interactive Diagnostic Drill (7 cols) */}
            <section className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-amber-800">
                  <ShieldAlert className="w-4 h-4 text-amber-600" />
                  <span className="font-mono tabular-nums">
                    Tuzoq #{activeTrapIdx + 1} / {traps.length}
                  </span>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenChapter(activeTrap.chapterNumber)}
                    className="text-sky-700 hover:underline cursor-pointer"
                  >
                    {activeTrap.chapterNumber}-bobga o‘tish
                  </button>
                </div>

                {masteredTraps.includes(activeTrap.id) && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    O‘zlashtirilgan
                  </span>
                )}
              </div>

              <div className="space-y-2">
                <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                  {activeTrap.quizPrompt}
                </h2>
                <pre className="rounded-xl bg-slate-950 text-slate-100 p-4 font-mono text-xs sm:text-sm leading-6 overflow-x-auto">
                  {activeTrap.quizCode}
                </pre>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeTrap.options.map((opt, idx) => {
                  const isChosen = selectedTrapOption === idx;
                  const isRight = idx === activeTrap.correctIndex;

                  let btnClass =
                    'border-slate-200 bg-white hover:bg-slate-50 text-slate-800';
                  if (isTrapAnswered) {
                    if (isRight) {
                      btnClass =
                        'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
                    } else if (isChosen) {
                      btnClass = 'border-rose-400 bg-rose-50 text-rose-950';
                    } else {
                      btnClass = 'border-slate-200 bg-slate-50 text-slate-400';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={isTrapAnswered}
                      onClick={() => handleSelectTrapOption(idx)}
                      className={`text-left px-4 py-3 rounded-xl border text-xs sm:text-sm font-mono transition-colors cursor-pointer disabled:cursor-default ${btnClass}`}
                    >
                      <span className="text-slate-400 mr-2">
                        {String.fromCharCode(65 + idx)})
                      </span>
                      {opt}
                    </button>
                  );
                })}
              </div>

              {isTrapAnswered && (
                <div
                  className={`rounded-xl p-4 border space-y-3 ${
                    isTrapCorrect
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                      : 'bg-amber-50 border-amber-200 text-amber-950'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-sm font-bold">
                      {isTrapCorrect ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                          To‘g‘ri! Tuzoqqa tushmadingiz (+15 XP)
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4 text-rose-700" />
                          Ehtiyot bo‘ling — to‘g‘ri javob:{' '}
                          <code className="font-mono">
                            {activeTrap.options[activeTrap.correctIndex]}
                          </code>
                        </>
                      )}
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed">
                    {activeTrap.explanationUz}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={handleNextTrap}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 cursor-pointer"
                    >
                      Keyingi tuzoq
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    {!isTrapCorrect && (
                      <button
                        type="button"
                        onClick={() => setSelectedTrapOption(null)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        Qayta urinish
                      </button>
                    )}
                  </div>
                </div>
              )}
            </section>

            {/* Right Progress & Quick Trap Selector (5 cols) */}
            <aside className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-700">Tuzoqlar o‘zlashtirilishi</span>
                  <span className="font-mono tabular-nums font-bold text-emerald-700">
                    {masteredTraps.length} / {traps.length} ({trapProgressPct}%)
                  </span>
                </div>
                <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-600 transition-all"
                    style={{ width: `${trapProgressPct}%` }}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-semibold text-slate-700">
                  Tezkor tanlash (1–{traps.length})
                </div>
                <div className="grid grid-cols-6 gap-2">
                  {traps.map((t, idx) => {
                    const mastered = masteredTraps.includes(t.id);
                    const isCurrent = idx === activeTrapIdx;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => handleJumpToTrap(idx)}
                        className={`py-2 text-xs font-mono tabular-nums rounded-lg border transition-colors cursor-pointer ${
                          isCurrent
                            ? 'border-sky-600 bg-sky-600 text-white font-bold'
                            : mastered
                            ? 'border-emerald-200 bg-emerald-50 text-emerald-800 font-semibold'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-4 space-y-1.5 text-xs text-slate-600 leading-relaxed">
                <div className="font-semibold text-slate-900">Joriy tuzoq qoidasi</div>
                <div>
                  Ifoda: <code className="font-mono text-slate-900">{activeTrap.expr}</code>
                </div>
                <div>
                  Natija: <code className="font-mono text-emerald-700">{activeTrap.result}</code>
                </div>
                <div>Sababi: {activeTrap.reason}</div>
              </div>
            </aside>
          </div>

          {/* Complete 18-row B-ilova Table */}
          <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-slate-900">
                B-ilova. Imtihondan oldingi barcha 18 ta tuzoq jadvali
              </h2>
              <span className="text-xs text-slate-500">
                Qatorni bossangiz, yuqorida shu tuzoq mashqi ochiladi
              </span>
            </div>

            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-700">
                  <tr>
                    <th className="px-4 py-3 font-semibold">#</th>
                    <th className="px-4 py-3 font-semibold">Ifoda / holat</th>
                    <th className="px-4 py-3 font-semibold">Natija</th>
                    <th className="px-4 py-3 font-semibold">Sababi</th>
                    <th className="px-4 py-3 font-semibold">Bob</th>
                    <th className="px-4 py-3 font-semibold text-right">Mashq</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {traps.map((t, idx) => {
                    const mastered = masteredTraps.includes(t.id);
                    return (
                      <tr
                        key={t.id}
                        className={`hover:bg-slate-50/80 transition-colors ${
                          idx === activeTrapIdx ? 'bg-sky-50/50' : ''
                        }`}
                      >
                        <td className="px-4 py-3 font-mono tabular-nums text-slate-400">
                          {idx + 1}
                        </td>
                        <td className="px-4 py-3 font-mono text-xs text-slate-900">
                          {t.expr}
                        </td>
                        <td className="px-4 py-3 font-mono text-xs text-emerald-700 font-semibold">
                          {t.result}
                        </td>
                        <td className="px-4 py-3 text-slate-700">{t.reason}</td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => onOpenChapter(t.chapterNumber)}
                            className="text-xs font-medium text-sky-700 hover:underline cursor-pointer"
                          >
                            {t.chapterNumber}-bob
                          </button>
                        </td>
                        <td className="px-4 py-3 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => handleJumpToTrap(idx)}
                            className={`px-2.5 py-1 text-xs font-semibold rounded-md cursor-pointer ${
                              mastered
                                ? 'bg-emerald-50 text-emerald-700'
                                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                            }`}
                          >
                            {mastered ? '✓ Yechilgan' : 'Sinash'}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* GLOSSARY TAB */}
      {activeTab === 'glossary' && (
        <div className="space-y-6">
          {/* Rapid 5-term Quiz Banner */}
          <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-semibold text-sky-700">
                  <Sparkles className="w-4 h-4" />
                  <span>Atama xotira mashqi</span>
                </div>
                <h2 className="text-lg font-bold text-slate-900">
                  Inglizcha Python atamalarini tezkor 5 savollik testda tekshiring
                </h2>
              </div>

              <button
                type="button"
                onClick={handleStartGlossaryQuiz}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {glossaryQuiz ? 'Yangi 5 ta savol tuzish' : '5 savollik atama testini boshlash'}
              </button>
            </div>

            {glossaryQuiz && (
              <div className="border-t border-slate-100 pt-5 space-y-4">
                {quizStep < glossaryQuiz.length ? (
                  (() => {
                    const q = glossaryQuiz[quizStep];
                    const chosen = quizAnswers[quizStep];
                    const answered = chosen !== undefined;
                    return (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between text-xs text-slate-500 font-mono tabular-nums">
                          <span>
                            Savol {quizStep + 1} / {glossaryQuiz.length}
                          </span>
                          <span>To‘g‘ri: {quizScore}</span>
                        </div>
                        <div className="space-y-1">
                          <div className="text-xs text-slate-500">
                            Quyidagi Python atamasining to‘g‘ri ma’nosini toping:
                          </div>
                          <div className="text-xl font-bold font-mono text-slate-900">
                            {q.item.term}
                          </div>
                          <div className="text-xs font-mono text-slate-500">
                            Misol: {q.item.example}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {q.options.map((opt, oIdx) => {
                            let cls =
                              'border-slate-200 bg-white hover:bg-slate-50 text-slate-800';
                            if (answered) {
                              if (oIdx === q.correctIndex) {
                                cls =
                                  'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
                              } else if (oIdx === chosen) {
                                cls = 'border-rose-400 bg-rose-50 text-rose-950';
                              } else {
                                cls = 'border-slate-200 bg-slate-50 text-slate-400';
                              }
                            }
                            return (
                              <button
                                key={oIdx}
                                type="button"
                                disabled={answered}
                                onClick={() =>
                                  setQuizAnswers((prev) => ({ ...prev, [quizStep]: oIdx }))
                                }
                                className={`text-left px-4 py-3 rounded-xl border text-xs sm:text-sm transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>

                        {answered && (
                          <div className="flex justify-end">
                            <button
                              type="button"
                              onClick={() => setQuizStep((s) => s + 1)}
                              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 cursor-pointer"
                            >
                              {quizStep + 1 === glossaryQuiz.length
                                ? 'Natijani ko‘rish'
                                : 'Keyingi atama'}
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })()
                ) : (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="text-sm font-bold text-emerald-950 font-mono tabular-nums">
                        Natija: {quizScore} / {glossaryQuiz.length} ta atama to‘g‘ri topildi
                      </div>
                      <p className="text-xs text-emerald-800">
                        {quizScore === glossaryQuiz.length
                          ? 'A’lo! Barcha tanlangan atamalarni mukammal bilasiz.'
                          : 'Pastdagi lug‘at jadvalidan xato qilingan atamalarni ko‘zdan kechiring.'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleStartGlossaryQuiz}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-emerald-950 bg-white border border-emerald-300 rounded-lg hover:bg-emerald-100 cursor-pointer shrink-0"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Qayta sinash
                    </button>
                  </div>
                )}
              </div>
            )}
          </section>

          {/* Searchable Glossary Table */}
          <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-sky-700" />
                <h2 className="text-lg font-bold text-slate-900">
                  C-ilova. Lug‘at (inglizcha — o‘zbekcha) · {filteredGlossary.length} ta
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <select
                  value={chapterFilter}
                  onChange={(e) =>
                    setChapterFilter(
                      e.target.value === 'all' ? 'all' : Number(e.target.value)
                    )
                  }
                  className="px-3 py-2 text-xs font-medium bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
                >
                  <option value="all">Barcha boblar</option>
                  {uniqueGlossaryChapters.map((num) => (
                    <option key={num} value={num}>
                      {num}-bob atamalari
                    </option>
                  ))}
                </select>

                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Atama yoki ma'no qidirish..."
                    className="pl-9 pr-3.5 py-2 text-xs bg-white border border-slate-200 rounded-lg w-56 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>
              </div>
            </div>

            {filteredGlossary.length === 0 ? (
              <div className="py-10 text-center text-sm text-slate-500">
                Qidiruv bo‘yicha atama topilmadi.
              </div>
            ) : (
              <div className="overflow-x-auto border border-slate-200 rounded-xl">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-700">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Atama (EN)</th>
                      <th className="px-4 py-3 font-semibold">Ma’nosi (UZ)</th>
                      <th className="px-4 py-3 font-semibold">Kod namunasi</th>
                      <th className="px-4 py-3 font-semibold text-right">Bob</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredGlossary.map((g) => (
                      <tr key={g.id} className="hover:bg-slate-50/70">
                        <td className="px-4 py-3 font-mono font-semibold text-slate-900 whitespace-nowrap">
                          {g.term}
                        </td>
                        <td className="px-4 py-3 text-slate-700">{g.meaningUz}</td>
                        <td className="px-4 py-3 font-mono text-xs text-slate-600">
                          {g.example}
                        </td>
                        <td className="px-4 py-3 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => onOpenChapter(g.chapterNumber)}
                            className="text-xs font-medium text-sky-700 hover:underline cursor-pointer"
                          >
                            {g.chapterNumber}-bob
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
