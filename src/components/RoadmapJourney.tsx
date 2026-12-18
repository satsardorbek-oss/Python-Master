import React, { useMemo, useState } from 'react';
import {
  Video,
  Gamepad2,
  CheckCircle2,
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Trophy,
  Sparkles,
  Play,
} from 'lucide-react';
import { PythonProblem, RoadmapStage, UserProgress } from '../types';
import { getProblemChapter } from '../data/roadmapCurriculum';

export interface OrderedRoadmapNode {
  problem: PythonProblem;
  stageOrder: number;
  stageTitle: string;
  isFoundation: boolean;
  isMastered: boolean;
  isPerfect: boolean;
  gamesDone: number;
  videoWatched: boolean;
}

interface RoadmapJourneyProps {
  stages: RoadmapStage[];
  allProblems: PythonProblem[];
  progress: UserProgress;
  onOpenVideo: (problemId: string) => void;
  onOpenPractice: (problemId: string) => void;
  onOpenBookChapter?: (chapterNumber: number) => void;
  onGenerateTopicBatch: (topic: string) => void;
  isGenerating: boolean;
}

const DIFFICULTY_RANK: Record<string, number> = {
  oson: 0,
  orta: 1,
  qiyin: 2,
};

function getRankTitle(masteredCount: number): string {
  if (masteredCount >= 55) return 'IOAI Chempioni';
  if (masteredCount >= 40) return 'Data va Algoritm Ustasi';
  if (masteredCount >= 22) return 'Python Muhandisi';
  if (masteredCount >= 8) return 'Kod Teruvchi';
  return 'Boshlovchi (0-daraja)';
}

export function isProblemMastered(problemId: string, progress: UserProgress): boolean {
  const gamesDone = (progress.completedGames[problemId] || []).length;
  const videoWatched = progress.watchedVideos.includes(problemId);
  return gamesDone >= 2 || (videoWatched && gamesDone >= 1) || gamesDone === 4;
}

const SOURCE_RANK: Record<PythonProblem['pdfGroup'], number> = {
  foundation: 0,
  book: 1,
  pdf1: 2,
  pdf2: 3,
  generated: 4,
  uploaded: 4,
};

export function buildOrderedRoadmap(
  stages: RoadmapStage[],
  allProblems: PythonProblem[],
  progress: UserProgress
): {
  stageGroups: Array<{
    stage: RoadmapStage;
    nodes: OrderedRoadmapNode[];
    masteredCount: number;
  }>;
  flatNodes: OrderedRoadmapNode[];
  nextNode: OrderedRoadmapNode | null;
} {
  const usedIds = new Set<string>();
  const flatNodes: OrderedRoadmapNode[] = [];

  const stageGroups = stages.map((stage) => {
    const foundationNodes = stage.foundationProblemIds
      .map((fid) => allProblems.find((p) => p.id === fid))
      .filter((p): p is PythonProblem => Boolean(p));

    const chapterProblems = allProblems
      .filter(
        (p) =>
          getProblemChapter(p) === stage.chapterNumber &&
          !stage.foundationProblemIds.includes(p.id)
      )
      .sort((a, b) => {
        const srcDelta = (SOURCE_RANK[a.pdfGroup] ?? 9) - (SOURCE_RANK[b.pdfGroup] ?? 9);
        if (srcDelta !== 0) return srcDelta;
        if (a.pdfGroup === 'book' && b.pdfGroup === 'book') {
          return a.id.localeCompare(b.id, undefined, { numeric: true });
        }
        const diffDelta = (DIFFICULTY_RANK[a.difficulty] ?? 1) - (DIFFICULTY_RANK[b.difficulty] ?? 1);
        if (diffDelta !== 0) return diffDelta;
        return a.id.localeCompare(b.id, undefined, { numeric: true });
      });

    const combined = [...foundationNodes, ...chapterProblems];
    const nodes: OrderedRoadmapNode[] = combined.map((problem) => {
      usedIds.add(problem.id);
      const gamesDone = (progress.completedGames[problem.id] || []).length;
      const videoWatched = progress.watchedVideos.includes(problem.id);
      const isMastered = isProblemMastered(problem.id, progress);
      const isPerfect = gamesDone >= 4;
      const node: OrderedRoadmapNode = {
        problem,
        stageOrder: stage.order,
        stageTitle: stage.title,
        isFoundation: problem.pdfGroup === 'foundation',
        isMastered,
        isPerfect,
        gamesDone,
        videoWatched,
      };
      flatNodes.push(node);
      return node;
    });

    const masteredCount = nodes.filter((n) => n.isMastered).length;
    return { stage, nodes, masteredCount };
  });

  // Safety net for any problem outside chapters 1..15
  const remainingProblems = allProblems.filter((p) => !usedIds.has(p.id));
  if (remainingProblems.length > 0) {
    const extraStage: RoadmapStage = {
      id: 'stage-extra',
      order: stages.length + 1,
      chapterNumber: stages.length + 1,
      topic: 'Qo‘shimcha amaliyot',
      title: `${stages.length + 1}-bosqich: Yangi yaratilgan va yuklangan masalalar`,
      subtitle: 'Siz yaratgan yoki PDFdan qo‘shgan maxsus topshiriqlar',
      levelLabel: 'Maxsus mashq',
      goalUz: 'Yangi yaratilgan masalalarni video va o‘yinlar orqali mustahkamlash.',
      rules: [],
      foundationProblemIds: [],
    };
    const extraNodes: OrderedRoadmapNode[] = remainingProblems.map((problem) => {
      const gamesDone = (progress.completedGames[problem.id] || []).length;
      const videoWatched = progress.watchedVideos.includes(problem.id);
      const isMastered = isProblemMastered(problem.id, progress);
      const node: OrderedRoadmapNode = {
        problem,
        stageOrder: extraStage.order,
        stageTitle: extraStage.title,
        isFoundation: false,
        isMastered,
        isPerfect: gamesDone >= 4,
        gamesDone,
        videoWatched,
      };
      flatNodes.push(node);
      return node;
    });
    stageGroups.push({
      stage: extraStage,
      nodes: extraNodes,
      masteredCount: extraNodes.filter((n) => n.isMastered).length,
    });
  }

  const nextNode = flatNodes.find((n) => !n.isMastered) || flatNodes[0] || null;
  return { stageGroups, flatNodes, nextNode };
}

export const RoadmapJourney: React.FC<RoadmapJourneyProps> = ({
  stages,
  allProblems,
  progress,
  onOpenVideo,
  onOpenPractice,
  onOpenBookChapter,
  onGenerateTopicBatch,
  isGenerating,
}) => {
  const { stageGroups, flatNodes, nextNode } = useMemo(
    () => buildOrderedRoadmap(stages, allProblems, progress),
    [stages, allProblems, progress]
  );

  const [expandedRules, setExpandedRules] = useState<Record<string, boolean>>(() => {
    const initialStage = nextNode ? `stage-${nextNode.stageOrder}` : 'stage-1';
    return { [initialStage]: true };
  });

  const [stageFilter, setStageFilter] = useState<'all' | 'pending' | number>('all');

  const masteredTotal = flatNodes.filter((n) => n.isMastered).length;
  const completedStagesCount = stageGroups.filter(
    (g) => g.nodes.length > 0 && g.masteredCount === g.nodes.length
  ).length;
  const totalGamesCount = Object.values(progress.completedGames).reduce(
    (sum, arr) => sum + arr.length,
    0
  );
  const progressPct = flatNodes.length > 0 ? Math.round((masteredTotal / flatNodes.length) * 100) : 0;

  const visibleGroups = stageGroups.filter((g) => {
    if (stageFilter === 'pending') {
      return g.masteredCount < g.nodes.length;
    }
    if (typeof stageFilter === 'number') {
      return g.stage.order === stageFilter;
    }
    return true;
  });

  const toggleRule = (stageId: string) => {
    setExpandedRules((prev) => ({ ...prev, [stageId]: !prev[stageId] }));
  };

  return (
    <div className="space-y-8">
      {/* Hero Mission Panel (Single Focal Anchor) */}
      <section className="bg-slate-950 text-slate-100 rounded-2xl p-6 sm:p-8 border border-slate-800">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-xs text-sky-300 font-medium">
                <span>15 boblik tizimli IOAI tayyorgarlik yo‘l xaritasi</span>
                <span aria-hidden="true">·</span>
                <span>Darajangiz: {getRankTitle(masteredTotal)}</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
                15 ta bob bo‘yicha noldan IOAI darajasigacha ({allProblems.length} ta masala)
              </h1>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                Har bir bobda avval kitob nazariyasi va noldan dars, so‘ng 5 tadan kitob mashqi va haqiqiy IOAI PDF masalalarini video hamda o‘yinlar orqali zabt etasiz.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-300 font-mono tabular-nums">
                <span>Umumiy yo‘l xaritasi natijasi</span>
                <span>
                  {masteredTotal} / {flatNodes.length} qadam ({progressPct}%)
                </span>
              </div>
              <div className="h-2.5 w-full bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-sky-400 transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          </div>

          {/* Right: Active Next Step Card */}
          {nextNode && (
            <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-5">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                  <span className="font-semibold text-emerald-400">Navbatdagi qadam</span>
                  <span className="font-mono tabular-nums">
                    {nextNode.stageOrder}-bosqich · {nextNode.problem.xpReward} XP
                  </span>
                </div>
                <h2 className="text-lg font-bold text-white leading-snug">
                  {nextNode.problem.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 line-clamp-2">
                  {nextNode.problem.statement}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenPractice(nextNode.problem.id)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-950 bg-sky-400 hover:bg-sky-300 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Play className="w-4 h-4" />
                  O‘yinni davom ettirish
                </button>
                <button
                  type="button"
                  onClick={() => onOpenVideo(nextNode.problem.id)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-100 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Video className="w-4 h-4 text-sky-400" />
                  Video dars
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 4-Column KPI Progress Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500">Bosib o‘tilgan qadamlar</div>
          <div className="text-2xl font-bold font-mono tabular-nums text-slate-900 mt-1">
            {masteredTotal} / {flatNodes.length}
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500">Yopilgan bosqichlar</div>
          <div className="text-2xl font-bold font-mono tabular-nums text-emerald-700 mt-1">
            {completedStagesCount} / {stageGroups.length}
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500">To‘plangan tajriba</div>
          <div className="text-2xl font-bold font-mono tabular-nums text-sky-700 mt-1">
            {progress.xp} XP
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500">Yechilgan o‘yin bosqichlari</div>
          <div className="text-2xl font-bold font-mono tabular-nums text-slate-900 mt-1">
            {totalGamesCount} ta
          </div>
        </div>
      </section>

      {/* Stage Navigation Filter Strip */}
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-200">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg w-fit">
          <button
            type="button"
            onClick={() => setStageFilter('all')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              stageFilter === 'all'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Barcha bosqichlar ({stageGroups.length})
          </button>
          <button
            type="button"
            onClick={() => setStageFilter('pending')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              stageFilter === 'pending'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Tugallanmaganlar
          </button>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {stageGroups.map((g) => {
            const done = g.nodes.length > 0 && g.masteredCount === g.nodes.length;
            const active = stageFilter === g.stage.order;
            return (
              <button
                key={g.stage.id}
                type="button"
                onClick={() =>
                  setStageFilter(stageFilter === g.stage.order ? 'all' : g.stage.order)
                }
                title={g.stage.title}
                className={`px-2.5 py-1.5 text-xs font-mono tabular-nums rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-sky-600 text-white border-sky-600'
                    : done
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {String(g.stage.order).padStart(2, '0')}
              </button>
            );
          })}
        </div>
      </section>

      {/* Progressive 10-Stage Journey Cards */}
      {visibleGroups.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
          <Trophy className="w-8 h-8 text-emerald-600 mx-auto" />
          <p className="text-base font-bold text-slate-900">
            Tabriklaymiz! Yo‘l xaritasidagi barcha bosqichlarni tugatdingiz!
          </p>
          <button
            type="button"
            onClick={() => setStageFilter('all')}
            className="px-4 py-2 text-xs font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 cursor-pointer"
          >
            Barcha bosqichlarni ko‘rish
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {visibleGroups.map(({ stage, nodes, masteredCount }) => {
            const stagePct = nodes.length > 0 ? Math.round((masteredCount / nodes.length) * 100) : 0;
            const stageComplete = nodes.length > 0 && masteredCount === nodes.length;
            const isCurrentStage = nextNode?.stageOrder === stage.order;
            const rulesOpen = Boolean(expandedRules[stage.id]);

            return (
              <section
                key={stage.id}
                className={`bg-white rounded-2xl border p-6 sm:p-7 space-y-6 ${
                  isCurrentStage ? 'border-sky-300' : 'border-slate-200'
                }`}
              >
                {/* Stage Header */}
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                  <div className="space-y-1.5 max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono font-semibold text-sky-700">
                        {String(stage.order).padStart(2, '0')}-bosqich
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{stage.levelLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        {masteredCount} / {nodes.length} tugallandi
                      </span>
                      {stageComplete && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-emerald-700 font-semibold">✓ Bosqich zabt etildi</span>
                        </>
                      )}
                      {!stageComplete && isCurrentStage && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-sky-700 font-semibold">▶ Hozirgi bosqich</span>
                        </>
                      )}
                    </div>
                    <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                      {stage.title}
                    </h2>
                    <p className="text-sm text-slate-600">{stage.goalUz}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {onOpenBookChapter && stage.chapterNumber >= 1 && stage.chapterNumber <= 15 && (
                      <button
                        type="button"
                        onClick={() => onOpenBookChapter(stage.chapterNumber)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-amber-800 bg-amber-50 hover:bg-amber-100 border border-amber-200 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        {stage.chapterNumber}-bobni o‘qish
                      </button>
                    )}
                    {stage.rules.length > 0 && (
                      <button
                        type="button"
                        onClick={() => toggleRule(stage.id)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5 text-sky-700" />
                        Tezkor qoidalar
                        {rulesOpen ? (
                          <ChevronUp className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" />
                        )}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onGenerateTopicBatch(stage.topic)}
                      disabled={isGenerating}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-sky-700 bg-sky-50 hover:bg-sky-100 border border-sky-200 rounded-lg transition-colors whitespace-nowrap disabled:opacity-60 cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      Qo‘shimcha savol yaratish
                    </button>
                  </div>
                </div>

                {/* Stage Progress Meter */}
                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${
                      stageComplete ? 'bg-emerald-500' : 'bg-sky-500'
                    }`}
                    style={{ width: `${stagePct}%` }}
                  />
                </div>

                {/* Expandable Zero-to-Hero Syntax Cheat Sheet */}
                {rulesOpen && stage.rules.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-1">
                    {stage.rules.map((rule, rIdx) => (
                      <div
                        key={rIdx}
                        className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2.5"
                      >
                        <div className="text-xs font-bold text-slate-900">{rule.title}</div>
                        <pre className="rounded-lg bg-slate-950 text-sky-200 p-3 font-mono text-xs leading-5 overflow-x-auto">
                          {rule.codeSnippet}
                        </pre>
                        <p className="text-xs text-slate-600 leading-relaxed">{rule.explanationUz}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Connected Quest Nodes Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                  {nodes.map((node, nIdx) => {
                    const isNext = nextNode?.problem.id === node.problem.id;
                    return (
                      <div
                        key={node.problem.id}
                        className={`rounded-xl border p-4 flex flex-col justify-between gap-4 transition-colors ${
                          isNext
                            ? 'bg-sky-50/40 border-sky-400'
                            : node.isMastered
                            ? 'bg-emerald-50/30 border-emerald-200'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div className="space-y-2">
                          {/* Clean Unboxed Node Metadata */}
                          <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                            <span className="truncate font-mono tabular-nums">
                              {String(nIdx + 1).padStart(2, '0')} ·{' '}
                              {node.isFoundation ? 'Noldan dars' : node.problem.sourceLabel}
                            </span>
                            <span className="shrink-0 font-medium">
                              {node.isMastered ? (
                                <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                  O‘zlashtirildi
                                </span>
                              ) : isNext ? (
                                <span className="inline-flex items-center gap-1 text-sky-700 font-semibold">
                                  <ArrowRight className="w-3.5 h-3.5" />
                                  Navbatdagi
                                </span>
                              ) : (
                                <span className="text-slate-500 capitalize">
                                  {node.problem.difficulty === 'orta'
                                    ? 'o‘rta'
                                    : node.problem.difficulty}
                                </span>
                              )}
                            </span>
                          </div>

                          <h3 className="text-sm font-bold text-slate-900 leading-snug">
                            {node.problem.title}
                          </h3>

                          <div className="flex items-center justify-between text-xs text-slate-500 font-mono tabular-nums">
                            <span>
                              {node.videoWatched ? '✓ Video ko‘rilgan' : `${node.problem.videoScenes.length} sahnali video`}
                            </span>
                            <span>{node.gamesDone}/4 o‘yin</span>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
                          <button
                            type="button"
                            onClick={() => onOpenVideo(node.problem.id)}
                            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap cursor-pointer"
                          >
                            <Video className="w-3.5 h-3.5 text-sky-600" />
                            Video dars
                          </button>
                          <button
                            type="button"
                            onClick={() => onOpenPractice(node.problem.id)}
                            className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                              isNext
                                ? 'bg-sky-600 text-white hover:bg-sky-700'
                                : node.isMastered
                                ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                                : 'bg-slate-900 text-white hover:bg-slate-800'
                            }`}
                          >
                            <Gamepad2 className="w-3.5 h-3.5" />
                            {node.gamesDone > 0 ? 'Davom etish' : 'O‘yin boshlash'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
};
