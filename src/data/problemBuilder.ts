import { Difficulty, PythonProblem, VideoScene, VideoVariable, VocabItem } from '../types';

export type VocabInput = VocabItem | { en: string; uz: string };

export interface SceneTraceInput {
  title: string;
  narration: string;
  durationSec?: number;
  activeLineIndex: number;
  variables: VideoVariable[];
  consoleOutput: string[];
  visualNote: string;
}

export interface CompactProblemSpec {
  id: string;
  sourceLabel: string;
  pdfGroup: 'pdf1' | 'pdf2' | 'foundation' | 'book';
  chapterNumber?: number;
  title: string;
  topic: string;
  difficulty: Difficulty;
  statement: string;
  code: string;
  expectedAnswer: string;
  vocab: VocabInput[];
  strategySteps: string[];
  commonMistakes: string[];
  scenes: SceneTraceInput[];
  quizOptions: string[];
  quizCorrectIndex: number;
  quizExplanation: string;
  blankPrompt: string;
  blankTemplate: string;
  blankOptions: string[];
  blankAnswer: string;
  blankExplanation: string;
  orderPrompt: string;
  orderDistractor?: string;
  writePrompt: string;
  writeStarter: string;
  writeTests: Array<{ input: string; expectedOutput: string }>;
  writeHint: string;
}

export function buildProblem(spec: CompactProblemSpec): PythonProblem {
  const codeLines = spec.code.split('\n');
  const videoScenes: VideoScene[] = spec.scenes.map((s, idx) => ({
    id: `${spec.id}-scene-${idx}`,
    title: s.title,
    narration: s.narration,
    durationSec: s.durationSec ?? 7,
    codeLines,
    activeLineIndex: Math.min(Math.max(s.activeLineIndex, 0), Math.max(codeLines.length - 1, 0)),
    variables: s.variables,
    consoleOutput: s.consoleOutput,
    visualNote: s.visualNote,
  }));

  const normalizedVocab: VocabItem[] = spec.vocab.map((item) =>
    'term' in item ? item : { term: item.en, meaning: item.uz },
  );

  const cleanLines = codeLines.filter((l) => l.trim().length > 0);

  return {
    id: spec.id,
    sourceLabel: spec.sourceLabel,
    pdfGroup: spec.pdfGroup,
    chapterNumber: spec.chapterNumber,
    title: spec.title,
    topic: spec.topic,
    difficulty: spec.difficulty,
    statement: spec.statement,
    code: spec.code,
    expectedAnswer: spec.expectedAnswer,
    vocab: normalizedVocab,
    strategySteps: spec.strategySteps,
    commonMistakes: spec.commonMistakes,
    videoScenes,
    xpReward: spec.difficulty === 'qiyin' ? 180 : spec.difficulty === 'orta' ? 130 : 90,
    games: {
      outputQuiz: {
        prompt: spec.statement,
        code: spec.code,
        options: spec.quizOptions,
        correctIndex: spec.quizCorrectIndex,
        explanation: spec.quizExplanation,
      },
      fillBlank: {
        prompt: spec.blankPrompt,
        codeTemplate: spec.blankTemplate,
        options: spec.blankOptions,
        answer: spec.blankAnswer,
        explanation: spec.blankExplanation,
      },
      orderLines: {
        prompt: spec.orderPrompt,
        correctLines: cleanLines,
        distractorLines: spec.orderDistractor ? [spec.orderDistractor] : [],
        explanation: `To'g'ri bajarilish ketma-ketligi avval ma'lumotlarni e'lon qilish, so'ng qayta ishlash va oxirida natijani chop etishdan iborat.`,
      },
      writeCode: {
        prompt: spec.writePrompt,
        starterCode: spec.writeStarter,
        testCases: spec.writeTests,
        hint: spec.writeHint,
      },
    },
  };
}
