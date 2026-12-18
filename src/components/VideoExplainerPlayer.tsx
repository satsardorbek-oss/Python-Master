import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  RotateCcw,
  Volume2,
  VolumeX,
  CheckCircle2,
  Sparkles,
  Gamepad2,
  Terminal,
  Cpu,
  BookOpen,
  AlertTriangle,
} from 'lucide-react';
import { PythonProblem } from '../types';

export interface VideoRoadmapContext {
  stepNumber: number;
  totalSteps: number;
  stageTitle: string;
  nextTitle?: string;
}

interface VideoExplainerPlayerProps {
  problem: PythonProblem;
  onVideoComplete?: (problemId: string) => void;
  onStartPractice: () => void;
  onNextProblem?: () => void;
  onBackToRoadmap?: () => void;
  roadmapContext?: VideoRoadmapContext | null;
  onGenerateSimilar: () => void;
  isGeneratingSimilar?: boolean;
}

const TOKEN_COLORS: Array<{ regex: RegExp; className: string }> = [
  { regex: /#.*$/g, className: 'text-slate-400 italic' },
  { regex: /(["'])(?:(?=(\\?))\2.)*?\1/g, className: 'text-emerald-300' },
];

function renderHighlightedLine(line: string): React.ReactNode {
  const keywords = new Set([
    'def',
    'return',
    'if',
    'else',
    'elif',
    'for',
    'in',
    'while',
    'True',
    'False',
    'None',
    'import',
    'as',
    'try',
    'except',
    'finally',
    'yield',
    'lambda',
    'class',
    'not',
    'and',
    'or',
    'is',
  ]);
  const builtins = new Set([
    'print',
    'len',
    'str',
    'int',
    'sum',
    'max',
    'min',
    'range',
    'next',
    'type',
    'isinstance',
    'sorted',
  ]);

  if (!line.trim()) return <span>&nbsp;</span>;

  // Tokenize carefully by strings, comments, words, numbers
  const parts = line.split(/(\s+|[()[\]{}.,:+\-*/%=<>!]+|["'][^"']*["']|#.*$)/g).filter(Boolean);
  return parts.map((part, idx) => {
    if (part.startsWith('#')) {
      return (
        <span key={idx} className={TOKEN_COLORS[0].className}>
          {part}
        </span>
      );
    }
    if ((part.startsWith('"') && part.endsWith('"')) || (part.startsWith("'") && part.endsWith("'"))) {
      return (
        <span key={idx} className={TOKEN_COLORS[1].className}>
          {part}
        </span>
      );
    }
    if (keywords.has(part)) {
      return (
        <span key={idx} className="text-sky-300 font-semibold">
          {part}
        </span>
      );
    }
    if (builtins.has(part)) {
      return (
        <span key={idx} className="text-amber-300">
          {part}
        </span>
      );
    }
    if (/^\d+(\.\d+)?$/.test(part)) {
      return (
        <span key={idx} className="text-cyan-300">
          {part}
        </span>
      );
    }
    return (
      <span key={idx} className="text-slate-100">
        {part}
      </span>
    );
  });
}

function formatSeconds(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

export const VideoExplainerPlayer: React.FC<VideoExplainerPlayerProps> = ({
  problem,
  onVideoComplete,
  onStartPractice,
  onNextProblem,
  onBackToRoadmap,
  roadmapContext = null,
  onGenerateSimilar,
  isGeneratingSimilar = false,
}) => {
  const scenes = problem.videoScenes;
  const [sceneIndex, setSceneIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [speed, setSpeed] = useState<number>(1);
  const [sceneProgress, setSceneProgress] = useState(0); // 0 to 1
  const [ttsStatus, setTtsStatus] = useState<'idle' | 'loading' | 'playing' | 'fallback'>('idle');
  const [completedPlayed, setCompletedPlayed] = useState(false);

  const audioCacheRef = useRef<Map<string, string>>(new Map());
  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const timerRef = useRef<number | null>(null);

  const currentScene = scenes[sceneIndex] || scenes[0];

  const totalDuration = useMemo(
    () => scenes.reduce((acc, s) => acc + (s.durationSec || 6), 0),
    [scenes]
  );

  const elapsedTotal = useMemo(() => {
    let past = 0;
    for (let i = 0; i < sceneIndex; i++) {
      past += scenes[i]?.durationSec || 6;
    }
    const currDur = currentScene?.durationSec || 6;
    return past + currDur * sceneProgress;
  }, [scenes, sceneIndex, currentScene, sceneProgress]);

  // Reset player cleanly when problem changes
  useEffect(() => {
    stopAllAudio();
    setIsPlaying(false);
    setSceneIndex(0);
    setSceneProgress(0);
    setCompletedPlayed(false);
    setTtsStatus('idle');
  }, [problem.id]);

  useEffect(() => {
    return () => {
      stopAllAudio();
    };
  }, []);

  function stopAllAudio() {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (audioElRef.current) {
      audioElRef.current.pause();
      audioElRef.current.onended = null;
      audioElRef.current.ontimeupdate = null;
      audioElRef.current = null;
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  async function fetchTtsUrl(sceneId: string, text: string): Promise<string | null> {
    const cached = audioCacheRef.current.get(sceneId);
    if (cached) return cached;

    try {
      const resp = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });
      if (!resp.ok) return null;
      const data = await resp.json();
      if (!data.audioBase64) return null;
      const byteString = atob(data.audioBase64);
      const bytes = new Uint8Array(byteString.length);
      for (let i = 0; i < byteString.length; i++) {
        bytes[i] = byteString.charCodeAt(i);
      }
      const blob = new Blob([bytes], { type: data.mimeType || 'audio/wav' });
      const url = URL.createObjectURL(blob);
      audioCacheRef.current.set(sceneId, url);
      return url;
    } catch {
      return null;
    }
  }

  // Prefetch next scene audio silently
  useEffect(() => {
    if (!voiceEnabled || !isPlaying) return;
    const nextScene = scenes[sceneIndex + 1];
    if (nextScene && !audioCacheRef.current.has(nextScene.id)) {
      fetchTtsUrl(nextScene.id, nextScene.narration);
    }
  }, [sceneIndex, isPlaying, voiceEnabled, scenes]);

  // Core playback driver
  useEffect(() => {
    stopAllAudio();
    if (!isPlaying || !currentScene) return;

    let cancelled = false;
    const fallbackDurationMs = ((currentScene.durationSec || 6) * 1000) / speed;

    const advanceToNext = () => {
      if (cancelled) return;
      if (sceneIndex < scenes.length - 1) {
        setSceneProgress(0);
        setSceneIndex((idx) => idx + 1);
      } else {
        setSceneProgress(1);
        setIsPlaying(false);
        setTtsStatus('idle');
        if (!completedPlayed) {
          setCompletedPlayed(true);
          onVideoComplete?.(problem.id);
        }
      }
    };

    const startTimedFallback = () => {
      if (cancelled) return;
      setTtsStatus(voiceEnabled ? 'fallback' : 'idle');
      const startTime = Date.now();
      timerRef.current = window.setInterval(() => {
        const ratio = Math.min((Date.now() - startTime) / fallbackDurationMs, 1);
        setSceneProgress(ratio);
        if (ratio >= 1) {
          if (timerRef.current !== null) window.clearInterval(timerRef.current);
          advanceToNext();
        }
      }, 60);
    };

    if (!voiceEnabled) {
      startTimedFallback();
      return () => {
        cancelled = true;
        stopAllAudio();
      };
    }

    // Attempt Gemini TTS voiceover
    (async () => {
      setTtsStatus('loading');
      const url = await fetchTtsUrl(currentScene.id, currentScene.narration);
      if (cancelled) return;

      if (url) {
        const audio = new Audio(url);
        audio.playbackRate = speed;
        audioElRef.current = audio;

        audio.ontimeupdate = () => {
          if (audio.duration && Number.isFinite(audio.duration)) {
            setSceneProgress(Math.min(audio.currentTime / audio.duration, 1));
          }
        };
        audio.onended = () => {
          advanceToNext();
        };
        try {
          await audio.play();
          setTtsStatus('playing');
          return;
        } catch {
          // Fall through to timed fallback
        }
      }

      startTimedFallback();
    })();

    return () => {
      cancelled = true;
      stopAllAudio();
    };
  }, [isPlaying, sceneIndex, voiceEnabled, speed, problem.id]);

  const handleTogglePlay = () => {
    if (sceneIndex === scenes.length - 1 && sceneProgress >= 0.99 && !isPlaying) {
      setSceneIndex(0);
      setSceneProgress(0);
      setIsPlaying(true);
      return;
    }
    setIsPlaying((prev) => !prev);
  };

  const handleSelectScene = (idx: number) => {
    setSceneProgress(0);
    setSceneIndex(idx);
  };

  const handleRestart = () => {
    setSceneProgress(0);
    setSceneIndex(0);
    setIsPlaying(true);
  };

  if (!currentScene) return null;

  return (
    <div className="space-y-8">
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
            </button>
          )}
        </div>
      )}

      {/* Top Problem Header & Action Strip */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-slate-200 pb-6">
        <div className="space-y-2 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
            <span>{problem.sourceLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{problem.topic}</span>
            <span aria-hidden="true">·</span>
            <span className="capitalize">
              {problem.difficulty === 'orta' ? "O'rta daraja" : `${problem.difficulty} daraja`}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums text-sky-700">{problem.xpReward} XP</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
            {problem.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{problem.statement}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onGenerateSimilar}
            disabled={isGeneratingSimilar}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 hover:border-slate-300 transition-colors whitespace-nowrap shrink-0 disabled:opacity-60 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-sky-600" />
            {isGeneratingSimilar ? 'Yaratilmoqda...' : 'O‘xshash savollar yaratish'}
          </button>
          <button
            type="button"
            onClick={onStartPractice}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Gamepad2 className="w-4 h-4" />
            O‘yinli mashqni boshlash
          </button>
        </div>
      </div>

      {/* 16:9 Interactive Video Explainer Stage */}
      <div className="bg-slate-950 rounded-xl overflow-hidden border border-slate-800 shadow-sm">
        {/* Video Frame Header */}
        <div className="flex items-center justify-between gap-4 px-5 py-3 bg-slate-900 border-b border-slate-800">
          <div className="flex items-center gap-3 min-w-0">
            <span className="text-xs font-mono tabular-nums text-sky-400 shrink-0">
              {sceneIndex + 1} / {scenes.length}
            </span>
            <h2 className="text-sm font-semibold text-slate-100 truncate">{currentScene.title}</h2>
          </div>
          <div className="flex items-center gap-4 shrink-0 text-xs text-slate-400">
            {voiceEnabled && ttsStatus === 'loading' && (
              <span className="font-mono text-sky-300">Ovoz yuklanmoqda...</span>
            )}
            <span className="font-mono tabular-nums text-slate-300">
              {formatSeconds(elapsedTotal)} / {formatSeconds(totalDuration)}
            </span>
          </div>
        </div>

        {/* Main Animated Video Canvas (Left: Code Execution, Right: Memory + Console Whiteboard) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[380px]">
          {/* Left Stage: Line-by-line Animated Python Code */}
          <div className="lg:col-span-7 p-5 sm:p-6 bg-slate-950 border-b lg:border-b-0 lg:border-r border-slate-800 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-slate-400">Python kodi bajarilishi</span>
                <span className="text-xs font-mono text-slate-400">
                  Faol qator: {currentScene.activeLineIndex + 1}
                </span>
              </div>
              <div className="rounded-lg bg-slate-900/90 border border-slate-800 p-3 sm:p-4 overflow-x-auto">
                <div className="space-y-1 font-mono text-xs sm:text-sm leading-6">
                  {currentScene.codeLines.map((line, idx) => {
                    const isActive = idx === currentScene.activeLineIndex;
                    return (
                      <div
                        key={idx}
                        className={`flex items-start gap-3 px-2.5 py-0.5 rounded transition-colors duration-200 ${
                          isActive ? 'bg-sky-500/20 ring-1 ring-sky-400/40' : 'opacity-80'
                        }`}
                      >
                        <span className="w-5 text-right text-slate-500 select-none shrink-0 tabular-nums">
                          {idx + 1}
                        </span>
                        <span className="w-3 shrink-0 text-sky-400 select-none">
                          {isActive ? '▶' : ''}
                        </span>
                        <pre className="whitespace-pre font-mono">{renderHighlightedLine(line)}</pre>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Visual Mental Model Note */}
            <div className="mt-4 rounded-lg bg-slate-900 border border-slate-800 px-4 py-3">
              <div className="text-xs font-medium text-sky-400 mb-1">Asosiy tushuncha</div>
              <div className="font-mono text-xs sm:text-sm text-slate-100 whitespace-pre-wrap">
                {currentScene.visualNote}
              </div>
            </div>
          </div>

          {/* Right Stage: Live Variable Memory + Console Output */}
          <div className="lg:col-span-5 p-5 sm:p-6 bg-slate-900/60 flex flex-col justify-between gap-4">
            {/* Variables Memory Box */}
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-slate-400 mb-3">
                <Cpu className="w-3.5 h-3.5 text-sky-400" />
                <span>Xotira holati (O‘zgaruvchilar)</span>
              </div>
              {currentScene.variables.length === 0 ? (
                <div className="text-xs text-slate-500 py-4 border border-dashed border-slate-800 rounded-lg text-center">
                  Ushbu qadamda yangi o‘zgaruvchi yo‘q
                </div>
              ) : (
                <div className="space-y-2">
                  {currentScene.variables.map((v, i) => (
                    <div
                      key={`${v.name}-${i}`}
                      className={`flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg border font-mono text-xs transition-all duration-200 ${
                        v.changed
                          ? 'bg-sky-950/60 border-sky-500/50 text-sky-100'
                          : 'bg-slate-900 border-slate-800 text-slate-200'
                      }`}
                    >
                      <span className="text-slate-400 shrink-0">{v.name}</span>
                      <span className="font-semibold text-right break-all">{v.value}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Console Output Box */}
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-slate-400 mb-2">
                <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                <span>Ekran chiqishi (Console)</span>
              </div>
              <div className="rounded-lg bg-slate-950 border border-slate-800 p-3.5 min-h-[92px] font-mono text-xs sm:text-sm">
                {currentScene.consoleOutput.length === 0 ? (
                  <span className="text-slate-600">Hali ekranga hech narsa chiqmadi...</span>
                ) : (
                  <div className="space-y-1">
                    {currentScene.consoleOutput.map((out, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-emerald-300">
                        <span className="text-slate-500 select-none">&gt;&gt;&gt;</span>
                        <span>{out}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div className="mt-3 flex items-center justify-between text-xs text-slate-400">
                <span>To‘g‘ri javob:</span>
                <span className="font-mono font-semibold text-emerald-300">
                  {problem.expectedAnswer}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Crisp Uzbek Subtitle Bar */}
        <div className="px-5 sm:px-8 py-4 bg-slate-950 border-t border-slate-800">
          <p className="text-sm sm:text-base text-slate-100 leading-relaxed text-center max-w-4xl mx-auto">
            {currentScene.narration}
          </p>
        </div>

        {/* Video Timeline & Playback Controls */}
        <div className="px-5 py-3.5 bg-slate-900 border-t border-slate-800 space-y-3">
          {/* Interactive Scene Chapter Scrubber */}
          <div className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${scenes.length}, minmax(0, 1fr))` }}>
            {scenes.map((s, idx) => {
              const fillPct =
                idx < sceneIndex ? 100 : idx === sceneIndex ? Math.round(sceneProgress * 100) : 0;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => handleSelectScene(idx)}
                  title={s.title}
                  className="group py-1.5 text-left cursor-pointer focus-visible:outline-none"
                >
                  <div className="h-1.5 w-full rounded-full bg-slate-700 overflow-hidden">
                    <div
                      className="h-full bg-sky-400 transition-all duration-100"
                      style={{ width: `${fillPct}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleTogglePlay}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-950 bg-sky-400 hover:bg-sky-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                {isPlaying ? 'Pauza' : 'Videoni ko‘rish'}
              </button>

              <button
                type="button"
                onClick={() => handleSelectScene(Math.max(0, sceneIndex - 1))}
                disabled={sceneIndex === 0}
                aria-label="Oldingi sahna"
                className="p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg disabled:opacity-40 cursor-pointer"
              >
                <SkipBack className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => handleSelectScene(Math.min(scenes.length - 1, sceneIndex + 1))}
                disabled={sceneIndex === scenes.length - 1}
                aria-label="Keyingi sahna"
                className="p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg disabled:opacity-40 cursor-pointer"
              >
                <SkipForward className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={handleRestart}
                aria-label="Boshidan boshlash"
                className="p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Speed Selector */}
              <div className="flex items-center gap-1 bg-slate-800 p-1 rounded-lg">
                {[0.75, 1, 1.25, 1.5].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setSpeed(r)}
                    className={`px-2 py-1 text-xs font-mono rounded transition-colors cursor-pointer whitespace-nowrap ${
                      speed === r
                        ? 'bg-slate-700 text-white font-semibold'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {r}x
                  </button>
                ))}
              </div>

              {/* Voice Toggle */}
              <button
                type="button"
                onClick={() => setVoiceEnabled((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                  voiceEnabled
                    ? 'bg-slate-800 border-slate-700 text-sky-300'
                    : 'bg-slate-900 border-slate-800 text-slate-400'
                }`}
              >
                {voiceEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                {voiceEnabled ? 'Ovozli tushuntirish' : 'Ovozsiz'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Scene Jump Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {scenes.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            onClick={() => handleSelectScene(idx)}
            className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              idx === sceneIndex
                ? 'bg-sky-600 text-white border-sky-600'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {s.title}
          </button>
        ))}
      </div>

      {/* Structured Learning Notes (Strategy, Common Mistakes, Vocabulary) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <h3>Qanday yechiladi?</h3>
          </div>
          <ol className="space-y-2.5 text-sm text-slate-600 leading-relaxed">
            {problem.strategySteps.map((step, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="font-mono text-xs font-semibold text-sky-700 pt-0.5 tabular-nums">
                  {String(i + 1).padStart(2, '0')}.
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <AlertTriangle className="w-4 h-4 text-amber-600" />
            <h3>Keng tarqalgan xatolar</h3>
          </div>
          <ul className="space-y-2.5 text-sm text-slate-600 leading-relaxed">
            {problem.commonMistakes.map((m, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-amber-600 font-bold" aria-hidden="true">
                  ·
                </span>
                <span>{m}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <BookOpen className="w-4 h-4 text-sky-600" />
            <h3>Muhim atamalar lug‘ati</h3>
          </div>
          <dl className="space-y-3 text-sm">
            {problem.vocab.map((v, i) => (
              <div key={i} className="border-b border-slate-100 last:border-0 pb-2 last:pb-0">
                <dt className="font-mono text-xs font-semibold text-slate-900">{v.term}</dt>
                <dd className="text-slate-600 mt-0.5">{v.meaning}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
};
