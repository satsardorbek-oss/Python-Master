export type Difficulty = 'oson' | 'orta' | 'qiyin';

export interface VideoVariable {
  name: string;
  value: string;
  type?: string;
  changed?: boolean;
}

export interface VideoScene {
  id: string;
  title: string;
  narration: string;
  durationSec: number;
  codeLines: string[];
  activeLineIndex: number;
  variables: VideoVariable[];
  consoleOutput: string[];
  visualNote: string;
}

export interface OrderLinesGame {
  prompt: string;
  correctLines: string[];
  distractorLines?: string[];
  explanation: string;
}

export interface FillBlankGame {
  prompt: string;
  codeTemplate: string; // Use ___BLANK___ as placeholder
  options: string[];
  answer: string;
  explanation: string;
}

export interface OutputQuizGame {
  prompt: string;
  code: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface WriteCodeGame {
  prompt: string;
  starterCode: string;
  testCases: Array<{
    input: string;
    expectedOutput: string;
  }>;
  hint: string;
}

export interface GameChallenges {
  outputQuiz: OutputQuizGame;
  fillBlank: FillBlankGame;
  orderLines: OrderLinesGame;
  writeCode: WriteCodeGame;
}

export interface VocabItem {
  term: string;
  meaning: string;
}

export interface PythonProblem {
  id: string;
  sourceLabel: string;
  pdfGroup: 'pdf1' | 'pdf2' | 'foundation' | 'book' | 'generated' | 'uploaded';
  chapterNumber?: number;
  title: string;
  topic: string;
  difficulty: Difficulty;
  statement: string;
  code: string;
  expectedAnswer: string;
  vocab: VocabItem[];
  strategySteps: string[];
  commonMistakes: string[];
  videoScenes: VideoScene[];
  games: GameChallenges;
  xpReward: number;
  isGenerated?: boolean;
}

export interface BookExample {
  id: string;
  title: string;
  code: string;
  actualOutput: string;
  explanationUz: string;
}

export interface BookCallout {
  type: 'remember' | 'trap';
  title: string;
  text: string;
}

export interface BookTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface BookSection {
  id: string;
  heading: string;
  proseUz: string;
  example?: BookExample;
  callout?: BookCallout;
  table?: BookTable;
}

export interface BookChapter {
  number: number;
  title: string;
  subtitle: string;
  introUz: string;
  pageRange: string;
  sections: BookSection[];
  exerciseIds: string[];
}

export interface TrapItem {
  id: string;
  chapterNumber: number;
  expr: string;
  result: string;
  reason: string;
  quizPrompt: string;
  quizCode: string;
  options: string[];
  correctIndex: number;
  explanationUz: string;
}

export interface GlossaryItem {
  id: string;
  term: string;
  meaningUz: string;
  chapterNumber: number;
  example: string;
}

export interface ExamAttempt {
  id: string;
  dateIso: string;
  modeLabel: string;
  totalQuestions: number;
  correctCount: number;
  durationSec: number;
  scorePct: number;
  weakChapters: number[];
}

export interface RoadmapConceptRule {
  title: string;
  codeSnippet: string;
  explanationUz: string;
}

export interface RoadmapStage {
  id: string;
  order: number;
  chapterNumber: number;
  topic: string;
  title: string;
  subtitle: string;
  levelLabel: string;
  goalUz: string;
  rules: RoadmapConceptRule[];
  foundationProblemIds: string[];
}

export interface SkippedItem {
  section: string;
  count: number;
  reason: string;
}

export interface ExtractionReport {
  fileName: string;
  totalQuestions: number;
  pythonCount: number;
  skippedSummary: SkippedItem[];
}

export interface UserProgress {
  xp: number;
  streak: number;
  completedGames: Record<string, string[]>; // problemId -> ['outputQuiz', 'fillBlank', ...]
  watchedVideos: string[];
  readExamples: string[];
  masteredTraps: string[];
  examHistory: ExamAttempt[];
}

