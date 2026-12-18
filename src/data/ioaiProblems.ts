import { ExtractionReport, PythonProblem } from '../types';
import { PDF1_PROBLEMS } from './pdf1Problems';
import { PDF2_PROBLEMS_A } from './pdf2ProblemsA';
import { PDF2_PROBLEMS_B } from './pdf2ProblemsB';
import { BOOK_EXERCISES_A } from './bookExercisesA';
import { BOOK_EXERCISES_B } from './bookExercisesB';

export const BOOK_EXERCISES: PythonProblem[] = [
  ...BOOK_EXERCISES_A,
  ...BOOK_EXERCISES_B,
];

export const INITIAL_EXTRACTION_REPORTS: ExtractionReport[] = [
  {
    fileName: 'Kitob: PYTHON — IOAI savollari uchun amaliy qo‘llanma (58 bet)',
    totalQuestions: 75,
    pythonCount: BOOK_EXERCISES.length,
    skippedSummary: [
      { section: '15 ta bob nazariya va 83 ta misol', count: 83, reason: '15-bob darslik bo‘limida interaktiv misollar sifatida joylashtirildi' },
      { section: 'B-ilova (18 ta tuzoq) va C-ilova (32 ta atama)', count: 50, reason: 'Tuzoqlar va Lug‘at mashq bo‘limiga ajratildi' },
    ],
  },
  {
    fileName: '1-PDF: IOAI Tayyorgarlik mashq savollari (19 bet)',
    totalQuestions: 42,
    pythonCount: PDF1_PROBLEMS.length,
    skippedSummary: [
      { section: '1-bo‘lim. Kombinatorika', count: 6, reason: 'Sof matematika / kombinatorika (Python emas)' },
      { section: '2-bo‘lim. Ehtimollik', count: 10, reason: 'Ehtimollik nazariyasi (Python emas)' },
      { section: '3-bo‘lim. Matnli masalalar', count: 6, reason: 'Matnli arifmetika (Python emas)' },
      { section: '4-bo‘lim. Mashinaviy o‘qitish (ML)', count: 10, reason: 'ML formulalari va nazariya (Python emas)' },
    ],
  },
  {
    fileName: '2-PDF: IOAI Saralash 1-bosqich (56 bet)',
    totalQuestions: 136,
    pythonCount: PDF2_PROBLEMS_A.length + PDF2_PROBLEMS_B.length,
    skippedSummary: [
      { section: '1–3-to‘plam (Batch 1–3)', count: 75, reason: 'Kombinatorika, ehtimollik, mantiq va ML nazariyasi' },
      {
        section: 'Python bo‘limidagi kesilgan testlar',
        count: 17,
        reason: 'Kodning qismi sahifa chetida kesilib qolgani uchun faqat to‘liq Python masalalari olindi',
      },
    ],
  },
];

export const INITIAL_PYTHON_PROBLEMS: PythonProblem[] = [
  ...PDF1_PROBLEMS,
  ...PDF2_PROBLEMS_A,
  ...PDF2_PROBLEMS_B,
];
