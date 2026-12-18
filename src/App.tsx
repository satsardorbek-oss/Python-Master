import React, { useEffect, useMemo, useState } from 'react';
import {
  Video,
  Gamepad2,
  Search,
  ArrowRight,
  RotateCcw,
  BookOpen,
  FileUp,
  ArrowLeft,
} from 'lucide-react';
import {
  BOOK_EXERCISES,
  INITIAL_EXTRACTION_REPORTS,
  INITIAL_PYTHON_PROBLEMS,
} from './data/ioaiProblems';
import { BOOK_CHAPTERS, GLOSSARY_ITEMS, TRAP_ITEMS } from './data/bookChapters';
import { FOUNDATION_PROBLEMS, ROADMAP_STAGES } from './data/roadmapCurriculum';
import { ExamAttempt, ExtractionReport, PythonProblem, UserProgress } from './types';
import { VideoExplainerPlayer } from './components/VideoExplainerPlayer';
import { GamifiedLessonArena, GameStageKey } from './components/GamifiedLessonArena';
import { PdfExtractorPanel } from './components/PdfExtractorPanel';
import { RoadmapJourney, buildOrderedRoadmap } from './components/RoadmapJourney';
import { BookReaderView } from './components/BookReaderView';
import { TrapsAndGlossaryView } from './components/TrapsAndGlossaryView';
import { MockExamSimulator } from './components/MockExamSimulator';

type ActiveTab =
  | 'roadmap'
  | 'book'
  | 'traps'
  | 'exam'
  | 'catalog'
  | 'video'
  | 'practice'
  | 'pdf';
type SourceFilter = 'all' | 'book' | 'foundation' | 'pdf1' | 'pdf2' | 'generated';

const STORAGE_PROBLEMS_KEY = 'pydars_custom_problems_v1';
const STORAGE_REPORTS_KEY = 'pydars_custom_reports_v1';
const STORAGE_PROGRESS_KEY = 'pydars_progress_v1';

const DEFAULT_PROGRESS: UserProgress = {
  xp: 0,
  streak: 1,
  completedGames: {},
  watchedVideos: [],
  readExamples: [],
  masteredTraps: [],
  examHistory: [],
};

export default function App() {
  const [customProblems, setCustomProblems] = useState<PythonProblem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_PROBLEMS_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [customReports, setCustomReports] = useState<ExtractionReport[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_REPORTS_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [progress, setProgress] = useState<UserProgress>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_PROGRESS_KEY);
      if (!saved) return DEFAULT_PROGRESS;
      const parsed = JSON.parse(saved);
      return {
        ...DEFAULT_PROGRESS,
        ...parsed,
        completedGames: parsed.completedGames || {},
        watchedVideos: Array.isArray(parsed.watchedVideos) ? parsed.watchedVideos : [],
        readExamples: Array.isArray(parsed.readExamples) ? parsed.readExamples : [],
        masteredTraps: Array.isArray(parsed.masteredTraps) ? parsed.masteredTraps : [],
        examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : [],
      };
    } catch {
      return DEFAULT_PROGRESS;
    }
  });

  const allProblems = useMemo(
    () => [
      ...customProblems,
      ...FOUNDATION_PROBLEMS,
      ...BOOK_EXERCISES,
      ...INITIAL_PYTHON_PROBLEMS,
    ],
    [customProblems]
  );

  const allReports = useMemo(
    () => [...customReports, ...INITIAL_EXTRACTION_REPORTS],
    [customReports]
  );

  const orderedRoadmap = useMemo(
    () => buildOrderedRoadmap(ROADMAP_STAGES, allProblems, progress),
    [allProblems, progress]
  );

  const [activeTab, setActiveTab] = useState<ActiveTab>('roadmap');
  const [activeBookChapter, setActiveBookChapter] = useState<number>(1);
  const [examChapterFilter, setExamChapterFilter] = useState<number | null>(null);
  const [selectedProblemId, setSelectedProblemId] = useState<string>(FOUNDATION_PROBLEMS[0].id);
  const [sourceFilter, setSourceFilter] = useState<SourceFilter>('all');
  const [topicFilter, setTopicFilter] = useState<string>('Barchasi');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [bannerMessage, setBannerMessage] = useState<string | null>(null);
  const [latestAddedIds, setLatestAddedIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PROBLEMS_KEY, JSON.stringify(customProblems));
    } catch {
      // Ignore storage quota errors
    }
  }, [customProblems]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_REPORTS_KEY, JSON.stringify(customReports));
    } catch {
      // Ignore
    }
  }, [customReports]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PROGRESS_KEY, JSON.stringify(progress));
    } catch {
      // Ignore
    }
  }, [progress]);

  const selectedProblem = useMemo(
    () => allProblems.find((p) => p.id === selectedProblemId) || allProblems[0],
    [allProblems, selectedProblemId]
  );

  const currentRoadmapContext = useMemo(() => {
    const flat = orderedRoadmap.flatNodes;
    const idx = flat.findIndex((n) => n.problem.id === selectedProblem.id);
    if (idx === -1) return null;
    const current = flat[idx];
    const next = flat[(idx + 1) % flat.length];
    return {
      stepNumber: idx + 1,
      totalSteps: flat.length,
      stageTitle: current.stageTitle,
      nextTitle: next && next.problem.id !== current.problem.id ? next.problem.title : undefined,
    };
  }, [orderedRoadmap.flatNodes, selectedProblem.id]);

  const uniqueTopics = useMemo(() => {
    const set = new Set(allProblems.map((p) => p.topic));
    return Array.from(set);
  }, [allProblems]);

  const filteredProblems = useMemo(() => {
    return allProblems.filter((p) => {
      if (sourceFilter === 'generated') {
        if (p.pdfGroup !== 'generated' && p.pdfGroup !== 'uploaded') return false;
      } else if (sourceFilter !== 'all' && p.pdfGroup !== sourceFilter) {
        return false;
      }
      if (topicFilter !== 'Barchasi' && p.topic !== topicFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          p.title.toLowerCase().includes(q) ||
          p.topic.toLowerCase().includes(q) ||
          p.code.toLowerCase().includes(q) ||
          p.sourceLabel.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [allProblems, sourceFilter, topicFilter, searchQuery]);

  const totalCompletedGames = useMemo(() => {
    return Object.values(progress.completedGames).reduce((sum, arr) => sum + arr.length, 0);
  }, [progress.completedGames]);

  const handleOpenVideo = (problemId: string) => {
    setSelectedProblemId(problemId);
    setActiveTab('video');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenPractice = (problemId: string) => {
    setSelectedProblemId(problemId);
    setActiveTab('practice');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleVideoComplete = (problemId: string) => {
    setProgress((prev) => {
      if (prev.watchedVideos.includes(problemId)) return prev;
      return {
        ...prev,
        xp: prev.xp + 20,
        watchedVideos: [...prev.watchedVideos, problemId],
      };
    });
  };

  const handleCompleteStage = (problemId: string, stage: GameStageKey, earnedXp: number) => {
    setProgress((prev) => {
      const existing = prev.completedGames[problemId] || [];
      if (existing.includes(stage)) return prev;
      return {
        ...prev,
        xp: prev.xp + earnedXp,
        completedGames: {
          ...prev.completedGames,
          [problemId]: [...existing, stage],
        },
      };
    });
  };

  const handleMarkExampleRead = (exampleId: string, xp = 10) => {
    setProgress((prev) => {
      if (prev.readExamples.includes(exampleId)) return prev;
      return {
        ...prev,
        xp: prev.xp + xp,
        readExamples: [...prev.readExamples, exampleId],
      };
    });
  };

  const handleMasterTrap = (trapId: string, xp = 15) => {
    setProgress((prev) => {
      if (prev.masteredTraps.includes(trapId)) return prev;
      return {
        ...prev,
        xp: prev.xp + xp,
        masteredTraps: [...prev.masteredTraps, trapId],
      };
    });
  };

  const handleSaveExamAttempt = (attempt: ExamAttempt, bonusXp: number) => {
    setProgress((prev) => ({
      ...prev,
      xp: prev.xp + bonusXp,
      examHistory: [attempt, ...prev.examHistory].slice(0, 20),
    }));
  };

  const handleOpenBookChapter = (chapterNumber: number) => {
    setActiveBookChapter(chapterNumber);
    setActiveTab('book');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenChapterExam = (chapterNumber: number) => {
    setExamChapterFilter(chapterNumber);
    setActiveTab('exam');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGenerateSimilarForProblem = async (baseProblem: PythonProblem) => {
    setIsGenerating(true);
    setBannerMessage(null);
    try {
      const resp = await fetch('/api/generate-similar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          baseProblem: {
            title: baseProblem.title,
            topic: baseProblem.topic,
            code: baseProblem.code,
            expectedAnswer: baseProblem.expectedAnswer,
          },
          count: 4,
          difficulty: 'aralash',
        }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        setBannerMessage(data.error || 'Yangi savollar yaratishda xatolik yuz berdi.');
      } else {
        const created: PythonProblem[] = data.problems || [];
        if (created.length > 0) {
          setCustomProblems((prev) => [...created, ...prev]);
          setLatestAddedIds(created.map((c) => c.id));
          setSelectedProblemId(created[0].id);
          setBannerMessage(
            `"${baseProblem.title}" asosida ${created.length} ta yangi Python masalasi, video darsi va o‘yinli mashqlari yaratildi!`
          );
        }
      }
    } catch {
      setBannerMessage('Server bilan aloqa uzildi. Qayta urinib ko‘ring.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleGenerateBatch = async (topic: string, count: number, difficulty: string) => {
    setIsGenerating(true);
    setBannerMessage(null);
    try {
      const resp = await fetch('/api/generate-similar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, count, difficulty }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        setBannerMessage(data.error || 'Yangi savollar yaratishda xatolik.');
      } else {
        const created: PythonProblem[] = data.problems || [];
        if (created.length > 0) {
          setCustomProblems((prev) => [...created, ...prev]);
          setLatestAddedIds(created.map((c) => c.id));
          setBannerMessage(
            `${topic} mavzusida ${created.length} ta yangi o‘yinli Python savoli yaratildi!`
          );
        }
      }
    } catch {
      setBannerMessage('Server bilan aloqa uzildi.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePdfExtracted = (newReports: ExtractionReport[], newProblems: PythonProblem[]) => {
    setCustomReports((prev) => [...newReports, ...prev]);
    if (newProblems.length > 0) {
      setCustomProblems((prev) => [...newProblems, ...prev]);
      setLatestAddedIds(newProblems.map((p) => p.id));
      setSelectedProblemId(newProblems[0].id);
    }
  };

  const handleNextProblem = () => {
    const flat = orderedRoadmap.flatNodes;
    const idx = flat.findIndex((n) => n.problem.id === selectedProblem.id);
    if (idx !== -1 && flat.length > 0) {
      const nextNode = flat[(idx + 1) % flat.length];
      setSelectedProblemId(nextNode.problem.id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const fallbackIdx = allProblems.findIndex((p) => p.id === selectedProblem.id);
    const next = allProblems[(fallbackIdx + 1) % allProblems.length];
    if (next) {
      setSelectedProblemId(next.id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleContinueNextStep = () => {
    const targetId = orderedRoadmap.nextNode?.problem.id || selectedProblem.id;
    setSelectedProblemId(targetId);
    setActiveTab('practice');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetProgress = () => {
    setProgress(DEFAULT_PROGRESS);
    setCustomProblems([]);
    setCustomReports([]);
    setLatestAddedIds([]);
    setBannerMessage('Barcha qo‘shimcha savollar va ballar boshlang‘ich holatga qaytarildi.');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Strictly 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element Brand Wordmark */}
          <button
            type="button"
            onClick={() => setActiveTab('roadmap')}
            className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            PyDars Studio
          </button>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <button
              type="button"
              onClick={() => setActiveTab('roadmap')}
              className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeTab === 'roadmap' || activeTab === 'video' || activeTab === 'practice'
                  ? 'text-sky-700 border-b-2 border-sky-600'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Yo‘l xaritasi
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('book')}
              className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeTab === 'book'
                  ? 'text-sky-700 border-b-2 border-sky-600'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              15-bob darslik
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('traps')}
              className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeTab === 'traps'
                  ? 'text-sky-700 border-b-2 border-sky-600'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Tuzoqlar va Lug‘at
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('exam')}
              className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeTab === 'exam'
                  ? 'text-sky-700 border-b-2 border-sky-600'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Imtihon
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('catalog')}
              className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeTab === 'catalog' || activeTab === 'pdf'
                  ? 'text-sky-700 border-b-2 border-sky-600'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Masalalar va AI
            </button>
          </nav>

          {/* Zone 3: 1 primary CTA button */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={handleContinueNextStep}
              className="px-4 py-2 text-xs font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Mashqni davom ettirish
            </button>
          </div>
        </div>

        {/* Mobile Nav Strip */}
        <div className="md:hidden border-t border-slate-100 px-4 py-2 flex items-center gap-3 overflow-x-auto text-xs font-medium">
          {(
            [
              ['roadmap', 'Yo‘l xaritasi'],
              ['book', '15-bob darslik'],
              ['traps', 'Tuzoqlar va Lug‘at'],
              ['exam', 'Imtihon'],
              ['catalog', 'Masalalar'],
              ['pdf', 'PDF va AI'],
              ['video', 'Video dars'],
              ['practice', 'O‘yinli mashq'],
            ] as const
          ).map(([tab, label]) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`px-2.5 py-1.5 rounded-md whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === tab ? 'bg-sky-50 text-sky-700 font-semibold' : 'text-slate-600'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 space-y-8">
        {bannerMessage && (
          <div className="flex items-center justify-between gap-4 px-4 py-3 rounded-xl bg-sky-50 border border-sky-200 text-sm text-sky-900">
            <span>{bannerMessage}</span>
            <button
              type="button"
              onClick={() => setBannerMessage(null)}
              className="text-xs font-semibold text-sky-700 hover:underline shrink-0 cursor-pointer"
            >
              Yopish
            </button>
          </div>
        )}

        {/* ROADMAP VIEW */}
        {activeTab === 'roadmap' && (
          <RoadmapJourney
            stages={ROADMAP_STAGES}
            allProblems={allProblems}
            progress={progress}
            onOpenVideo={handleOpenVideo}
            onOpenPractice={handleOpenPractice}
            onOpenBookChapter={handleOpenBookChapter}
            onGenerateTopicBatch={(topic) => handleGenerateBatch(topic, 3, 'aralash')}
            isGenerating={isGenerating}
          />
        )}

        {/* 15-CHAPTER TEXTBOOK VIEW */}
        {activeTab === 'book' && (
          <BookReaderView
            chapters={BOOK_CHAPTERS}
            problems={allProblems}
            activeChapterNumber={activeBookChapter}
            onSelectChapter={setActiveBookChapter}
            readExamples={progress.readExamples}
            completedGames={progress.completedGames}
            watchedVideos={progress.watchedVideos}
            onMarkExampleRead={handleMarkExampleRead}
            onOpenProblemVideo={handleOpenVideo}
            onOpenProblemPractice={handleOpenPractice}
            onOpenTraps={() => setActiveTab('traps')}
            onOpenChapterExam={handleOpenChapterExam}
          />
        )}

        {/* TRAPS & GLOSSARY VIEW */}
        {activeTab === 'traps' && (
          <TrapsAndGlossaryView
            traps={TRAP_ITEMS}
            glossary={GLOSSARY_ITEMS}
            masteredTraps={progress.masteredTraps}
            onMasterTrap={handleMasterTrap}
            onOpenChapter={handleOpenBookChapter}
          />
        )}

        {/* MOCK EXAM SIMULATOR VIEW */}
        {activeTab === 'exam' && (
          <MockExamSimulator
            problems={allProblems}
            chapters={BOOK_CHAPTERS}
            examHistory={progress.examHistory}
            initialChapterFilter={examChapterFilter}
            onSaveAttempt={handleSaveExamAttempt}
            onOpenChapter={handleOpenBookChapter}
            onOpenProblemVideo={handleOpenVideo}
            onOpenProblemPractice={handleOpenPractice}
          />
        )}

        {/* CATALOG VIEW */}
        {activeTab === 'catalog' && (
          <div className="space-y-8">
            {/* Workspace mode toggle bar (Catalog vs PDF & AI Generator) */}
            <div className="flex flex-wrap items-center justify-between gap-4 bg-white border border-slate-200 rounded-xl px-4 py-3">
              <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                <button
                  type="button"
                  onClick={() => setActiveTab('catalog')}
                  className="px-3.5 py-1.5 text-xs font-semibold rounded-md bg-white text-slate-900 shadow-sm cursor-pointer"
                >
                  Barcha masalalar ({allProblems.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('pdf')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-md text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  <FileUp className="w-3.5 h-3.5" />
                  PDF yuklash va AI generator
                </button>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('book')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:underline cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5" />
                15-bob darslikka o‘tish
              </button>
            </div>

            {/* Hero Summary + 4 KPI Strip */}
            <section className="space-y-6">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                <div className="space-y-2 max-w-2xl">
                  <p className="text-xs font-medium text-sky-700">
                    Kitob + IOAI 1- va 2-PDF fayllari asosidagi yagona Python masalalar bazasi
                  </p>
                  <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
                    Faqat Python masalalari, video tushuntirish va o‘yinli mashqlar
                  </h1>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    Ikkita PDF faylingizdagi barcha matematika va nazariy savollar chetlatilib, faqat Python kod masalalari ajratib olindi. Har bir savolni jonli video darsda tushuning va 4 xil o‘yinli mashq bilan mustahkamlang.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleOpenVideo(selectedProblem.id)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Video className="w-4 h-4" />
                    1-video darsni boshlash
                  </button>
                  <button
                    type="button"
                    onClick={() => handleOpenPractice(selectedProblem.id)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Gamepad2 className="w-4 h-4 text-emerald-600" />
                    O‘yinli mashq
                  </button>
                </div>
              </div>

              {/* 4-column Progress Strip */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white border border-slate-200 rounded-xl p-5">
                  <div className="text-xs text-slate-500">Ajratilgan Python savollari</div>
                  <div className="text-2xl font-bold font-mono tabular-nums text-slate-900 mt-1">
                    {allProblems.length} ta
                  </div>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-5">
                  <div className="text-xs text-slate-500">To‘plangan XP ball</div>
                  <div className="text-2xl font-bold font-mono tabular-nums text-sky-700 mt-1">
                    {progress.xp} XP
                  </div>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-5">
                  <div className="text-xs text-slate-500">Ko‘rilgan video darslar</div>
                  <div className="text-2xl font-bold font-mono tabular-nums text-slate-900 mt-1">
                    {progress.watchedVideos.length} / {allProblems.length}
                  </div>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-5">
                  <div className="text-xs text-slate-500">Yechilgan o‘yin bosqichlari</div>
                  <div className="text-2xl font-bold font-mono tabular-nums text-emerald-700 mt-1">
                    {totalCompletedGames} ta
                  </div>
                </div>
              </div>
            </section>

            {/* Filter & Search Toolbar */}
            <section className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-2 border-t border-slate-200">
              {/* Source Segmented Control */}
              <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg w-fit">
                {(
                  [
                    ['all', `Hammasi (${allProblems.length})`],
                    ['book', `Kitob (${allProblems.filter((p) => p.pdfGroup === 'book').length})`],
                    ['foundation', `Noldan (${allProblems.filter((p) => p.pdfGroup === 'foundation').length})`],
                    ['pdf1', `1-PDF (${allProblems.filter((p) => p.pdfGroup === 'pdf1').length})`],
                    ['pdf2', `2-PDF (${allProblems.filter((p) => p.pdfGroup === 'pdf2').length})`],
                    [
                      'generated',
                      `Yaratilgan (${allProblems.filter((p) => p.pdfGroup === 'generated' || p.pdfGroup === 'uploaded').length})`,
                    ],
                  ] as const
                ).map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setSourceFilter(val)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      sourceFilter === val
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <select
                  value={topicFilter}
                  onChange={(e) => setTopicFilter(e.target.value)}
                  className="px-3 py-2 text-xs font-medium bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
                >
                  <option value="Barchasi">Barcha mavzular</option>
                  {uniqueTopics.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>

                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Kod yoki mavzu qidirish..."
                    className="pl-9 pr-3.5 py-2 text-xs bg-white border border-slate-200 rounded-lg w-56 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>
              </div>
            </section>

            {/* Problems Grid */}
            {filteredProblems.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-xl p-12 text-center space-y-3">
                <p className="text-sm font-medium text-slate-700">
                  Tanlangan filtr bo‘yicha masalalar topilmadi.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSourceFilter('all');
                    setTopicFilter('Barchasi');
                    setSearchQuery('');
                  }}
                  className="px-4 py-2 text-xs font-semibold text-sky-700 bg-sky-50 rounded-lg hover:bg-sky-100 cursor-pointer"
                >
                  Filtrlarni tozalash
                </button>
              </div>
            ) : (
              <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredProblems.map((p) => {
                  const doneCount = (progress.completedGames[p.id] || []).length;
                  const watched = progress.watchedVideos.includes(p.id);
                  return (
                    <article
                      key={p.id}
                      className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4 hover:border-slate-300 transition-colors"
                    >
                      <div className="space-y-3">
                        {/* Unboxed clean metadata with middots */}
                        <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                          <span className="truncate">
                            {p.sourceLabel} · {p.topic}
                          </span>
                          <span className="font-mono tabular-nums shrink-0 text-slate-600">
                            {p.difficulty}
                          </span>
                        </div>

                        <h2 className="text-base font-bold text-slate-900 leading-snug">
                          {p.title}
                        </h2>

                        <pre className="rounded-lg bg-slate-950 text-slate-100 p-3 font-mono text-xs leading-5 overflow-x-auto max-h-28">
                          {p.code}
                        </pre>
                      </div>

                      <div className="space-y-3 pt-2 border-t border-slate-100">
                        <div className="flex items-center justify-between text-xs text-slate-500 font-mono tabular-nums">
                          <span>{watched ? '✓ Video ko‘rilgan' : `${p.videoScenes.length} sahnali video`}</span>
                          <span>{doneCount}/4 o‘yin</span>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => handleOpenVideo(p.id)}
                            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 transition-colors whitespace-nowrap cursor-pointer"
                          >
                            <Video className="w-3.5 h-3.5" />
                            Video dars
                          </button>
                          <button
                            type="button"
                            onClick={() => handleOpenPractice(p.id)}
                            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors whitespace-nowrap cursor-pointer"
                          >
                            <Gamepad2 className="w-3.5 h-3.5 text-emerald-600" />
                            O‘yinli mashq
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </section>
            )}
          </div>
        )}

        {/* VIDEO EXPLAINER VIEW */}
        {activeTab === 'video' && selectedProblem && (
          <div className="space-y-6">
            {/* Quick Problem Switcher Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-slate-200 rounded-xl px-4 py-3">
              <div className="flex items-center gap-3 min-w-0">
                <button
                  type="button"
                  onClick={() => setActiveTab('roadmap')}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-slate-900 shrink-0 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Yo‘l xaritasi
                </button>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <select
                  value={selectedProblem.id}
                  onChange={(e) => setSelectedProblemId(e.target.value)}
                  className="text-xs sm:text-sm font-medium bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 max-w-md truncate focus:outline-none focus:ring-2 focus:ring-sky-500"
                >
                  {allProblems.map((p, idx) => (
                    <option key={p.id} value={p.id}>
                      {idx + 1}. {p.sourceLabel} — {p.title}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setActiveTab('practice')}
                  className="text-xs font-semibold text-emerald-700 hover:underline cursor-pointer"
                >
                  O‘yinli mashqqa o‘tish
                </button>
                <button
                  type="button"
                  onClick={handleNextProblem}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-800 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Keyingi savol
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <VideoExplainerPlayer
              problem={selectedProblem}
              onVideoComplete={handleVideoComplete}
              onStartPractice={() => setActiveTab('practice')}
              onNextProblem={handleNextProblem}
              onBackToRoadmap={() => setActiveTab('roadmap')}
              roadmapContext={currentRoadmapContext}
              onGenerateSimilar={() => handleGenerateSimilarForProblem(selectedProblem)}
              isGeneratingSimilar={isGenerating}
            />
          </div>
        )}

        {/* GAMIFIED PRACTICE VIEW */}
        {activeTab === 'practice' && selectedProblem && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-slate-200 rounded-xl px-4 py-3">
              <div className="flex items-center gap-3 min-w-0">
                <button
                  type="button"
                  onClick={() => setActiveTab('roadmap')}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-slate-900 shrink-0 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Yo‘l xaritasi
                </button>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <select
                  value={selectedProblem.id}
                  onChange={(e) => setSelectedProblemId(e.target.value)}
                  className="text-xs sm:text-sm font-medium bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 max-w-md truncate focus:outline-none focus:ring-2 focus:ring-sky-500"
                >
                  {orderedRoadmap.flatNodes.map((node, idx) => (
                    <option key={node.problem.id} value={node.problem.id}>
                      {idx + 1}. {node.problem.sourceLabel} — {node.problem.title}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex items-center gap-3 text-xs font-mono tabular-nums text-slate-600">
                <button
                  type="button"
                  onClick={() => setActiveTab('video')}
                  className="font-sans font-semibold text-sky-700 hover:underline cursor-pointer"
                >
                  Video dars
                </button>
                <span>Jami XP: {progress.xp}</span>
                <button
                  type="button"
                  onClick={handleNextProblem}
                  className="inline-flex items-center gap-1 font-sans font-semibold text-sky-700 hover:text-sky-800 cursor-pointer"
                >
                  Keyingisi
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <GamifiedLessonArena
              problem={selectedProblem}
              completedStages={progress.completedGames[selectedProblem.id] || []}
              onCompleteStage={handleCompleteStage}
              onOpenVideo={() => setActiveTab('video')}
              onNextProblem={handleNextProblem}
              onBackToRoadmap={() => setActiveTab('roadmap')}
              roadmapContext={currentRoadmapContext}
              onGenerateSimilar={() => handleGenerateSimilarForProblem(selectedProblem)}
              isGeneratingSimilar={isGenerating}
            />
          </div>
        )}

        {/* PDF UPLOAD & GENERATOR VIEW */}
        {activeTab === 'pdf' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 bg-white border border-slate-200 rounded-xl px-4 py-3">
              <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                <button
                  type="button"
                  onClick={() => setActiveTab('catalog')}
                  className="px-3.5 py-1.5 text-xs font-semibold rounded-md text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  Barcha masalalar ({allProblems.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('pdf')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-md bg-white text-slate-900 shadow-sm cursor-pointer"
                >
                  <FileUp className="w-3.5 h-3.5" />
                  PDF yuklash va AI generator
                </button>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('book')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:underline cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5" />
                15-bob darslikka o‘tish
              </button>
            </div>

            <PdfExtractorPanel
              reports={allReports}
              topics={uniqueTopics}
              onPdfExtracted={handlePdfExtracted}
              onGenerateBatch={handleGenerateBatch}
              isGeneratingBatch={isGenerating}
              onOpenProblemVideo={handleOpenVideo}
              onOpenProblemGame={handleOpenPractice}
              latestAddedIds={latestAddedIds}
              problems={allProblems}
            />
          </div>
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <span>PyDars Studio · IOAI Python o‘quv va video tushuntirish platformasi</span>
          <button
            type="button"
            onClick={handleResetProgress}
            className="inline-flex items-center gap-1.5 text-slate-500 hover:text-slate-800 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Ballarni tozalash
          </button>
        </div>
      </footer>
    </div>
  );
}
