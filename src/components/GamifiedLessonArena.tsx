import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  Flame,
  Trophy,
  Video,
  ArrowRight,
  RotateCcw,
  Lightbulb,
  Play,
  Sparkles,
} from 'lucide-react';
import { PythonProblem } from '../types';

export type GameStageKey = 'outputQuiz' | 'fillBlank' | 'orderLines' | 'writeCode';

export interface RoadmapContextInfo {
  stepNumber: number;
  totalSteps: number;
  stageTitle: string;
  nextTitle?: string;
}

interface GamifiedLessonArenaProps {
  problem: PythonProblem;
  completedStages: string[];
  onCompleteStage: (problemId: string, stage: GameStageKey, earnedXp: number) => void;
  onOpenVideo: () => void;
  onNextProblem?: () => void;
  onBackToRoadmap?: () => void;
  roadmapContext?: RoadmapContextInfo | null;
  onGenerateSimilar: () => void;
  isGeneratingSimilar?: boolean;
}

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const STAGE_LABELS: Array<{ key: GameStageKey; title: string; xp: number }> = [
  { key: 'outputQuiz', title: '1. Natijani top', xp: 25 },
  { key: 'fillBlank', title: '2. Bo‘shliqni to‘ldir', xp: 30 },
  { key: 'orderLines', title: '3. Kod bloklarini yig‘', xp: 35 },
  { key: 'writeCode', title: '4. Kod yoz va tekshir', xp: 50 },
];

export const GamifiedLessonArena: React.FC<GamifiedLessonArenaProps> = ({
  problem,
  completedStages,
  onCompleteStage,
  onOpenVideo,
  onNextProblem,
  onBackToRoadmap,
  roadmapContext = null,
  onGenerateSimilar,
  isGeneratingSimilar = false,
}) => {
  const [stage, setStage] = useState<GameStageKey>('outputQuiz');
  const [combo, setCombo] = useState(0);

  // Stage 1: Output Quiz state
  const [selectedQuizIdx, setSelectedQuizIdx] = useState<number | null>(null);
  const [quizResult, setQuizResult] = useState<'idle' | 'correct' | 'wrong'>('idle');

  // Stage 2: Fill Blank state
  const [selectedBlank, setSelectedBlank] = useState<string | null>(null);
  const [blankResult, setBlankResult] = useState<'idle' | 'correct' | 'wrong'>('idle');

  // Stage 3: Order Lines state
  const orderPoolSource = useMemo(() => {
    const correct = problem.games.orderLines.correctLines;
    const extras =
      problem.games.orderLines.distractorLines && problem.games.orderLines.distractorLines.length > 0
        ? problem.games.orderLines.distractorLines
        : correct.length === 1
        ? ['# Noto‘g‘ri qator', 'print("xato")']
        : [];
    return shuffleArray(
      [...correct, ...extras].map((line, i) => ({
        uid: `${problem.id}-ord-${i}-${line}`,
        text: line,
      }))
    );
  }, [problem.id]);

  const [pickedUids, setPickedUids] = useState<string[]>([]);
  const [orderResult, setOrderResult] = useState<'idle' | 'correct' | 'wrong'>('idle');

  // Stage 4: Write Code state
  const [userCode, setUserCode] = useState(problem.games.writeCode.starterCode);
  const [showHint, setShowHint] = useState(false);
  const [isCheckingCode, setIsCheckingCode] = useState(false);
  const [codeCheckError, setCodeCheckError] = useState<string | null>(null);
  const [codeCheckResult, setCodeCheckResult] = useState<{
    passed: boolean;
    results: Array<{ input: string; expected: string; actual: string; ok: boolean }>;
    feedbackUz: string;
    hintUz?: string;
  } | null>(null);

  // Reset all stages when switching problems
  useEffect(() => {
    setStage('outputQuiz');
    setSelectedQuizIdx(null);
    setQuizResult('idle');
    setSelectedBlank(null);
    setBlankResult('idle');
    setPickedUids([]);
    setOrderResult('idle');
    setUserCode(problem.games.writeCode.starterCode);
    setShowHint(false);
    setCodeCheckResult(null);
    setCodeCheckError(null);
  }, [problem.id]);

  const handleCheckQuiz = (idx: number) => {
    setSelectedQuizIdx(idx);
    if (idx === problem.games.outputQuiz.correctIndex) {
      setQuizResult('correct');
      setCombo((c) => c + 1);
      onCompleteStage(problem.id, 'outputQuiz', 25);
    } else {
      setQuizResult('wrong');
      setCombo(0);
    }
  };

  const handleCheckBlank = (option: string) => {
    setSelectedBlank(option);
    if (option === problem.games.fillBlank.answer) {
      setBlankResult('correct');
      setCombo((c) => c + 1);
      onCompleteStage(problem.id, 'fillBlank', 30);
    } else {
      setBlankResult('wrong');
      setCombo(0);
    }
  };

  const availablePool = orderPoolSource.filter((item) => !pickedUids.includes(item.uid));
  const pickedItems = pickedUids
    .map((uid) => orderPoolSource.find((item) => item.uid === uid))
    .filter((x): x is { uid: string; text: string } => Boolean(x));

  const handleCheckOrder = () => {
    const target = problem.games.orderLines.correctLines;
    const chosen = pickedItems.map((i) => i.text);
    const isMatch =
      chosen.length === target.length && chosen.every((line, idx) => line.trim() === target[idx].trim());
    if (isMatch) {
      setOrderResult('correct');
      setCombo((c) => c + 1);
      onCompleteStage(problem.id, 'orderLines', 35);
    } else {
      setOrderResult('wrong');
      setCombo(0);
    }
  };

  const handleCheckUserCode = async () => {
    setIsCheckingCode(true);
    setCodeCheckError(null);
    setCodeCheckResult(null);
    try {
      const resp = await fetch('/api/check-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: problem.games.writeCode.prompt,
          userCode,
          testCases: problem.games.writeCode.testCases,
        }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        setCodeCheckError(data.error || 'Kodni tekshirishda xatolik yuz berdi.');
      } else {
        setCodeCheckResult(data);
        if (data.passed) {
          setCombo((c) => c + 1);
          onCompleteStage(problem.id, 'writeCode', 50);
        } else {
          setCombo(0);
        }
      }
    } catch {
      setCodeCheckError('Server bilan aloqa uzildi. Qayta urinib ko‘ring.');
    } finally {
      setIsCheckingCode(false);
    }
  };

  const goToNextStage = () => {
    const idx = STAGE_LABELS.findIndex((s) => s.key === stage);
    if (idx < STAGE_LABELS.length - 1) {
      setStage(STAGE_LABELS[idx + 1].key);
    } else if (onNextProblem) {
      onNextProblem();
    }
  };

  const blankParts = problem.games.fillBlank.codeTemplate.split('___BLANK___');

  return (
    <div className="space-y-6">
      {/* Roadmap Progress Breadcrumb */}
      {roadmapContext && (
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-xl bg-slate-900 text-slate-100 text-xs">
          <div className="flex flex-wrap items-center gap-2 min-w-0">
            {onBackToRoadmap && (
              <button
                type="button"
                onClick={onBackToRoadmap}
                className="font-semibold text-sky-300 hover:text-sky-200 whitespace-nowrap cursor-pointer"
              >
                ← Yo‘l xaritasi
              </button>
            )}
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span className="font-mono tabular-nums text-slate-300">
              {roadmapContext.stepNumber} / {roadmapContext.totalSteps}-qadam
            </span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span className="truncate text-slate-300">{roadmapContext.stageTitle}</span>
          </div>
          {onNextProblem && (
            <button
              type="button"
              onClick={onNextProblem}
              className="inline-flex items-center gap-1.5 font-semibold text-emerald-300 hover:text-emerald-200 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {roadmapContext.nextTitle ? `Keyingi: ${roadmapContext.nextTitle}` : 'Keyingi qadam'}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      )}

      {/* Arena Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span>{problem.sourceLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{problem.topic}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums text-emerald-700">
              {completedStages.length} / 4 mashq bajarildi
            </span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            {problem.title} — O‘yinli mashq
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {combo > 0 && (
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700">
              <Flame className="w-4 h-4 text-amber-500" />
              <span className="font-mono tabular-nums">{combo}x Seriya</span>
            </div>
          )}
          <button
            type="button"
            onClick={onOpenVideo}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Video className="w-4 h-4 text-sky-600" />
            Videoli tushuntirishni ko‘rish
          </button>
          <button
            type="button"
            onClick={onGenerateSimilar}
            disabled={isGeneratingSimilar}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0 disabled:opacity-60 cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            {isGeneratingSimilar ? 'Yaratilmoqda...' : 'Yana shunaqa savollar'}
          </button>
        </div>
      </div>

      {completedStages.length >= 2 && onNextProblem && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl bg-emerald-50 border border-emerald-200 px-5 py-3.5 text-sm text-emerald-950">
          <div className="flex items-center gap-2">
            <Trophy className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              <strong>Zo‘r natija!</strong> Ushbu qadam o‘zlashtirildi ({completedStages.length}/4 mashq). Istasangiz keyingi masalaga o‘tishingiz mumkin.
            </span>
          </div>
          <button
            type="button"
            onClick={onNextProblem}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-emerald-600 rounded-lg hover:bg-emerald-700 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Keyingi qadamga o‘tish
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Stage Selector Tabs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 p-1.5 bg-slate-100 rounded-xl">
        {STAGE_LABELS.map((item) => {
          const isDone = completedStages.includes(item.key);
          const isActive = stage === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => setStage(item.key)}
              className={`flex items-center justify-between gap-2 px-3.5 py-2.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                isActive
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <span className="truncate">{item.title}</span>
              <span className="flex items-center gap-1 shrink-0 font-mono tabular-nums">
                {isDone ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                ) : (
                  <span className="text-slate-400">+{item.xp}</span>
                )}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Game Stage Card */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
        {/* STAGE 1: OUTPUT QUIZ */}
        {stage === 'outputQuiz' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">1-mashq: Kod natijasini toping</h2>
              <p className="text-sm text-slate-600 mt-1">{problem.games.outputQuiz.prompt}</p>
            </div>

            <pre className="rounded-xl bg-slate-950 text-slate-100 p-5 font-mono text-sm leading-6 overflow-x-auto border border-slate-800">
              {problem.games.outputQuiz.code}
            </pre>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {problem.games.outputQuiz.options.map((opt, idx) => {
                const isSelected = selectedQuizIdx === idx;
                const isCorrect = idx === problem.games.outputQuiz.correctIndex;
                let btnStyle = 'bg-white border-slate-200 text-slate-800 hover:border-sky-400 hover:bg-sky-50/40';
                if (quizResult !== 'idle') {
                  if (isCorrect) {
                    btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-900';
                  } else if (isSelected && !isCorrect) {
                    btnStyle = 'bg-red-50 border-red-400 text-red-900';
                  }
                }
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleCheckQuiz(idx)}
                    className={`flex items-center justify-between gap-3 px-4 py-3.5 text-left border rounded-xl font-mono text-sm transition-colors cursor-pointer ${btnStyle}`}
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <span className="text-xs font-semibold text-slate-400">
                        {String.fromCharCode(65 + idx)})
                      </span>
                      <span className="truncate font-medium">{opt}</span>
                    </span>
                    {quizResult !== 'idle' && isCorrect && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    )}
                    {quizResult === 'wrong' && isSelected && !isCorrect && (
                      <XCircle className="w-4 h-4 text-red-600 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {quizResult !== 'idle' && (
              <div
                className={`rounded-xl p-4 border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  quizResult === 'correct'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                    : 'bg-amber-50 border-amber-200 text-amber-900'
                }`}
              >
                <div className="space-y-1 text-sm">
                  <div className="font-semibold flex items-center gap-2">
                    {quizResult === 'correct' ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span>Barakalla! +25 XP qo‘shildi</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4 text-amber-600" />
                        <span>Diqqat bilan qayta tekshiring</span>
                      </>
                    )}
                  </div>
                  <p className="text-slate-700">{problem.games.outputQuiz.explanation}</p>
                </div>
                <button
                  type="button"
                  onClick={goToNextStage}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Keyingi mashq
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* STAGE 2: FILL IN THE BLANK */}
        {stage === 'fillBlank' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">2-mashq: Yetishmayotgan qismni to‘ldiring</h2>
              <p className="text-sm text-slate-600 mt-1">{problem.games.fillBlank.prompt}</p>
            </div>

            <div className="rounded-xl bg-slate-950 text-slate-100 p-5 font-mono text-sm leading-7 overflow-x-auto border border-slate-800 whitespace-pre">
              {blankParts.map((part, i) => (
                <React.Fragment key={i}>
                  <span>{part}</span>
                  {i < blankParts.length - 1 && (
                    <span
                      className={`inline-block px-3 py-0.5 mx-1 rounded border text-xs font-semibold align-baseline ${
                        blankResult === 'correct'
                          ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                          : blankResult === 'wrong'
                          ? 'bg-red-500/20 border-red-400 text-red-200'
                          : 'bg-sky-500/20 border-sky-400 text-sky-200'
                      }`}
                    >
                      {selectedBlank ?? '___?___'}
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {problem.games.fillBlank.options.map((opt) => {
                const isSelected = selectedBlank === opt;
                const isCorrect = opt === problem.games.fillBlank.answer;
                let cls = 'bg-white border-slate-200 text-slate-800 hover:border-sky-400';
                if (blankResult !== 'idle' && isSelected) {
                  cls = isCorrect
                    ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                    : 'bg-red-50 border-red-400 text-red-900';
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleCheckBlank(opt)}
                    className={`px-4 py-3 border rounded-xl font-mono text-sm font-medium transition-colors cursor-pointer ${cls}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {blankResult !== 'idle' && (
              <div
                className={`rounded-xl p-4 border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  blankResult === 'correct'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                    : 'bg-amber-50 border-amber-200 text-amber-900'
                }`}
              >
                <div className="space-y-1 text-sm">
                  <div className="font-semibold">
                    {blankResult === 'correct' ? '✓ To‘g‘ri! +30 XP' : '✗ Boshqa variantni sinab ko‘ring'}
                  </div>
                  <p className="text-slate-700">{problem.games.fillBlank.explanation}</p>
                </div>
                <button
                  type="button"
                  onClick={goToNextStage}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Keyingi mashq
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* STAGE 3: ORDER CODE LINES */}
        {stage === 'orderLines' && (
          <div className="space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">3-mashq: Kod qatorlarini tartiblang</h2>
                <p className="text-sm text-slate-600 mt-1">{problem.games.orderLines.prompt}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setPickedUids([]);
                  setOrderResult('idle');
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Tozalash
              </button>
            </div>

            {/* Target Solution Slot */}
            <div className="rounded-xl bg-slate-950 border border-slate-800 p-4 min-h-[160px] space-y-2">
              <div className="text-xs font-medium text-slate-400 mb-2">
                Siz yig‘ayotgan dastur ({pickedItems.length} / {problem.games.orderLines.correctLines.length} qator):
              </div>
              {pickedItems.length === 0 ? (
                <div className="text-xs text-slate-500 py-8 text-center border border-dashed border-slate-800 rounded-lg">
                  Pastdagi kod qatorlarini to‘g‘ri tartibda bosing
                </div>
              ) : (
                pickedItems.map((item, idx) => (
                  <button
                    key={item.uid}
                    type="button"
                    onClick={() => {
                      setPickedUids((prev) => prev.filter((id) => id !== item.uid));
                      setOrderResult('idle');
                    }}
                    className="w-full text-left flex items-center gap-3 px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 font-mono text-xs sm:text-sm text-slate-100 cursor-pointer"
                  >
                    <span className="text-slate-500 w-5 text-right tabular-nums">{idx + 1}.</span>
                    <pre className="whitespace-pre font-mono">{item.text}</pre>
                  </button>
                ))
              )}
            </div>

            {/* Available Shuffled Pool */}
            <div className="space-y-2">
              <div className="text-xs font-medium text-slate-500">Mavjud qatorlar (bosib qo‘shing):</div>
              <div className="flex flex-wrap gap-2.5">
                {availablePool.map((item) => (
                  <button
                    key={item.uid}
                    type="button"
                    onClick={() => {
                      setPickedUids((prev) => [...prev, item.uid]);
                      setOrderResult('idle');
                    }}
                    className="px-3.5 py-2.5 rounded-lg bg-slate-100 hover:bg-sky-50 border border-slate-200 hover:border-sky-300 font-mono text-xs sm:text-sm text-slate-800 text-left transition-colors cursor-pointer"
                  >
                    <pre className="whitespace-pre font-mono">{item.text}</pre>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={handleCheckOrder}
                disabled={pickedItems.length === 0}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 disabled:opacity-50 cursor-pointer"
              >
                Tartibni tekshirish
              </button>
            </div>

            {orderResult !== 'idle' && (
              <div
                className={`rounded-xl p-4 border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  orderResult === 'correct'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                    : 'bg-amber-50 border-amber-200 text-amber-900'
                }`}
              >
                <div className="space-y-1 text-sm">
                  <div className="font-semibold">
                    {orderResult === 'correct'
                      ? '✓ Ajoyib! To‘g‘ri tartib yig‘ildi (+35 XP)'
                      : '✗ Tartibda yoki ortiqcha qatorda xatolik bor, qayta urinib ko‘ring'}
                  </div>
                  <p className="text-slate-700">{problem.games.orderLines.explanation}</p>
                </div>
                <button
                  type="button"
                  onClick={goToNextStage}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Amaliy kodlashga o‘tish
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* STAGE 4: WRITE PYTHON CODE */}
        {stage === 'writeCode' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">4-mashq: Python kodini yozing</h2>
                <p className="text-sm text-slate-600 mt-1">{problem.games.writeCode.prompt}</p>
              </div>
              <button
                type="button"
                onClick={() => setShowHint((h) => !h)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-amber-800 bg-amber-50 border border-amber-200 rounded-lg hover:bg-amber-100 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Lightbulb className="w-3.5 h-3.5" />
                {showHint ? 'Yordamni yashirish' : 'Yordam ko‘rsatish'}
              </button>
            </div>

            {showHint && (
              <div className="rounded-lg bg-amber-50 border border-amber-200 px-4 py-3 text-sm text-amber-900">
                <span className="font-semibold">Maslahat: </span>
                <span className="font-mono text-xs sm:text-sm">{problem.games.writeCode.hint}</span>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-8 space-y-3">
                <label className="block text-xs font-medium text-slate-500">
                  Python kodingizni bu yerga yozing:
                </label>
                <textarea
                  value={userCode}
                  onChange={(e) => setUserCode(e.target.value)}
                  rows={9}
                  spellCheck={false}
                  className="w-full rounded-xl bg-slate-950 text-slate-100 border border-slate-800 p-4 font-mono text-sm leading-6 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCheckUserCode}
                    disabled={isCheckingCode}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 disabled:opacity-60 cursor-pointer"
                  >
                    <Play className="w-4 h-4" />
                    {isCheckingCode ? 'Tekshirilmoqda...' : 'Kodni ishga tushirish va tekshirish'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setUserCode(problem.games.writeCode.starterCode)}
                    className="px-3.5 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                  >
                    Boshlang‘ich kodga qaytarish
                  </button>
                </div>
              </div>

              <div className="lg:col-span-4 space-y-3">
                <div className="text-xs font-medium text-slate-500">Tekshiruv testlari:</div>
                <div className="space-y-2.5">
                  {problem.games.writeCode.testCases.map((tc, idx) => (
                    <div
                      key={idx}
                      className="rounded-lg bg-slate-50 border border-slate-200 p-3 text-xs font-mono space-y-1"
                    >
                      <div className="text-slate-500">Kirish: {tc.input}</div>
                      <div className="text-slate-900 font-semibold">Kutilgan: {tc.expectedOutput}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {codeCheckError && (
              <div className="rounded-xl bg-red-50 border border-red-200 p-4 text-sm text-red-800">
                {codeCheckError}
              </div>
            )}

            {codeCheckResult && (
              <div
                className={`rounded-xl p-5 border space-y-4 ${
                  codeCheckResult.passed
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    : 'bg-amber-50 border-amber-200 text-amber-950'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="font-semibold flex items-center gap-2">
                    {codeCheckResult.passed ? (
                      <>
                        <Trophy className="w-5 h-5 text-emerald-600" />
                        <span>Barcha testlardan o‘tdi! +50 XP</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-5 h-5 text-amber-600" />
                        <span>Ayrim testlarda natija mos kelmadi</span>
                      </>
                    )}
                  </div>
                  {codeCheckResult.passed && onNextProblem && (
                    <button
                      type="button"
                      onClick={onNextProblem}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-emerald-600 rounded-lg hover:bg-emerald-700 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Keyingi masalaga o‘tish
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <p className="text-sm leading-relaxed">{codeCheckResult.feedbackUz}</p>

                {codeCheckResult.hintUz && (
                  <p className="text-xs text-slate-700">
                    <span className="font-semibold">Tavsiya: </span>
                    {codeCheckResult.hintUz}
                  </p>
                )}

                {codeCheckResult.results && codeCheckResult.results.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {codeCheckResult.results.map((r, idx) => (
                      <div
                        key={idx}
                        className={`p-3 rounded-lg border text-xs font-mono ${
                          r.ok ? 'bg-white border-emerald-300' : 'bg-white border-red-300'
                        }`}
                      >
                        <div className="font-semibold mb-1">
                          {r.ok ? '✓ To‘g‘ri' : '✗ Xato'} · {r.input}
                        </div>
                        <div className="text-slate-600">Kutilgan: {r.expected}</div>
                        <div className="text-slate-900">Sizda: {r.actual}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
