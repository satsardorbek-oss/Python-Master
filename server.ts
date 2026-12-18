import "dotenv/config";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

const audioAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: "v1beta",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

function getErrorMessage(err: unknown): string {
  if (err instanceof Error) return err.message;
  return String(err);
}

const app = express();
app.use(express.json({ limit: "50mb" }));

// 1. Extract ONLY Python problems from 1 or 2 uploaded PDF files
app.post("/api/extract-pdfs", async (req, res) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({ error: "GEMINI_API_KEY topilmadi." });
    }

    const { files } = req.body as {
      files?: Array<{ name: string; base64: string; mimeType?: string }>;
    };

    if (!files || !Array.isArray(files) || files.length === 0) {
      return res.status(400).json({ error: "Kamida bitta PDF fayl yuboring." });
    }

    const inputBlocks: Array<
      | { type: "document"; mime_type: string; data: string }
      | { type: "text"; text: string }
    > = [];

    files.slice(0, 2).forEach((file, idx) => {
      inputBlocks.push({
        type: "document",
        mime_type: file.mimeType || "application/pdf",
        data: file.base64,
      });
      inputBlocks.push({
        type: "text",
        text: `Yuqoridagi ${idx + 1}-PDF fayl nomi: "${file.name}".`,
      });
    });

    inputBlocks.push({
      type: "text",
      text: `Vazifa:
1. Berilgan PDF fayl(lar)dagi BARCHA savollarni ko'zdan kechiring.
2. FAQAT Python dasturlash tiliga oid savollar va masalalarni ajratib oling (kod natijasini topish, Python sintaksisi, NumPy/Pandas/Python algoritm va funksiyalariga oid masalalar).
3. Python bo'lmagan barcha savollarni (masalan, sof matematika, kombinatorika, ehtimollik, matnli arifmetik masalalar, ML nazariyasi yoki boshqa tillar) QAT'IY chiqarib tashlang va ularni faqat skippedSummary bo'limida qisqacha sanab o'ting.
4. Matni PDFda kesilib qolgan va kodini tiklab bo'lmaydigan savollarni ham skippedSummary da qayd eting.
5. Har bir ajratib olingan to'liq Python masalasi uchun:
   - O'zbek tilida aniq, tushunarli shart (statement), asl Python kodi (code), to'g'ri javobi (expectedAnswer)
   - Qadam-baqadam yechish strategiyasi (strategySteps)
   - Keng tarqalgan xatolar (commonMistakes)
   - Kalit so'zlar lug'ati (vocab)
   - 4-5 sahnadan iborat sinxronlashtirilgan videoli tushuntirish ssenariysi (videoScenes: har sahnada aniq o'zbekcha narration, activeLineIndex, o'zgaruvchilar holati variables, consoleOutput va visualNote)
   - 4 xil o'yinli mashq (outputQuiz, fillBlank, orderLines, writeCode) tuzing.
Barcha tushuntirishlar sodda, aniq va tiniq O'zbek tilida bo'lsin.`,
    });

    const responseSchema = {
      type: "object",
      properties: {
        reports: {
          type: "array",
          items: {
            type: "object",
            properties: {
              fileName: { type: "string" },
              totalQuestions: { type: "integer" },
              pythonCount: { type: "integer" },
              skippedSummary: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    section: { type: "string" },
                    count: { type: "integer" },
                    reason: { type: "string" },
                  },
                  required: ["section", "count", "reason"],
                },
              },
            },
            required: ["fileName", "totalQuestions", "pythonCount", "skippedSummary"],
          },
        },
        problems: {
          type: "array",
          items: {
            type: "object",
            properties: {
              sourceLabel: { type: "string" },
              title: { type: "string" },
              topic: { type: "string" },
              difficulty: { type: "string", enum: ["oson", "orta", "qiyin"] },
              statement: { type: "string" },
              code: { type: "string" },
              expectedAnswer: { type: "string" },
              vocab: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    term: { type: "string" },
                    meaning: { type: "string" },
                  },
                  required: ["term", "meaning"],
                },
              },
              strategySteps: { type: "array", items: { type: "string" } },
              commonMistakes: { type: "array", items: { type: "string" } },
              videoScenes: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    title: { type: "string" },
                    narration: { type: "string" },
                    durationSec: { type: "number" },
                    activeLineIndex: { type: "integer" },
                    variables: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          name: { type: "string" },
                          value: { type: "string" },
                          changed: { type: "boolean" },
                        },
                        required: ["name", "value"],
                      },
                    },
                    consoleOutput: { type: "array", items: { type: "string" } },
                    visualNote: { type: "string" },
                  },
                  required: [
                    "title",
                    "narration",
                    "durationSec",
                    "activeLineIndex",
                    "variables",
                    "consoleOutput",
                    "visualNote",
                  ],
                },
              },
              games: {
                type: "object",
                properties: {
                  outputQuiz: {
                    type: "object",
                    properties: {
                      prompt: { type: "string" },
                      code: { type: "string" },
                      options: { type: "array", items: { type: "string" } },
                      correctIndex: { type: "integer" },
                      explanation: { type: "string" },
                    },
                    required: ["prompt", "code", "options", "correctIndex", "explanation"],
                  },
                  fillBlank: {
                    type: "object",
                    properties: {
                      prompt: { type: "string" },
                      codeTemplate: { type: "string" },
                      options: { type: "array", items: { type: "string" } },
                      answer: { type: "string" },
                      explanation: { type: "string" },
                    },
                    required: ["prompt", "codeTemplate", "options", "answer", "explanation"],
                  },
                  orderLines: {
                    type: "object",
                    properties: {
                      prompt: { type: "string" },
                      correctLines: { type: "array", items: { type: "string" } },
                      distractorLines: { type: "array", items: { type: "string" } },
                      explanation: { type: "string" },
                    },
                    required: ["prompt", "correctLines", "explanation"],
                  },
                  writeCode: {
                    type: "object",
                    properties: {
                      prompt: { type: "string" },
                      starterCode: { type: "string" },
                      testCases: {
                        type: "array",
                        items: {
                          type: "object",
                          properties: {
                            input: { type: "string" },
                            expectedOutput: { type: "string" },
                          },
                          required: ["input", "expectedOutput"],
                        },
                      },
                      hint: { type: "string" },
                    },
                    required: ["prompt", "starterCode", "testCases", "hint"],
                  },
                },
                required: ["outputQuiz", "fillBlank", "orderLines", "writeCode"],
              },
            },
            required: [
              "sourceLabel",
              "title",
              "topic",
              "difficulty",
              "statement",
              "code",
              "expectedAnswer",
              "vocab",
              "strategySteps",
              "commonMistakes",
              "videoScenes",
              "games",
            ],
          },
        },
      },
      required: ["reports", "problems"],
    };

    const interaction = await ai.interactions.create({
      model: "gemini-4-hydrogen",
      input: inputBlocks,
      system_instruction:
        "Siz Python dasturlash bo'yicha tajribali o'zbekistonlik olimpiada ustozisiz. PDF fayllardan faqat Python masalalarini aniq ajratib olasiz, boshqa fan savollarini esa tashlab ketasiz.",
      generation_config: { thinking_level: "medium" },
      response_format: {
        type: "text",
        mime_type: "application/json",
        schema: responseSchema,
      },
      store: false,
    });

    const parsed = JSON.parse(interaction.output_text || "{}");
    const enrichedProblems = (parsed.problems || []).map((p: any, idx: number) => {
      const codeLines = String(p.code || "").split("\n");
      return {
        ...p,
        id: `uploaded-${Date.now()}-${idx}`,
        pdfGroup: "uploaded",
        xpReward: p.difficulty === "qiyin" ? 180 : p.difficulty === "orta" ? 130 : 90,
        videoScenes: (p.videoScenes || []).map((s: any, sIdx: number) => ({
          ...s,
          id: `scene-${idx}-${sIdx}`,
          codeLines,
        })),
      };
    });

    return res.json({
      reports: parsed.reports || [],
      problems: enrichedProblems,
    });
  } catch (error) {
    console.error("extract-pdfs error:", error);
    return res.status(500).json({
      error: `PDF tahlilida xatolik: ${getErrorMessage(error)}`,
    });
  }
});

// 2. Generate multiple similar Python practice problems with video lessons & games
app.post("/api/generate-similar", async (req, res) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({ error: "GEMINI_API_KEY topilmadi." });
    }

    const { baseProblem, topic, count = 4, difficulty = "aralash" } = req.body as {
      baseProblem?: {
        title: string;
        topic: string;
        code: string;
        expectedAnswer: string;
      };
      topic?: string;
      count?: number;
      difficulty?: string;
    };

    const safeCount = Math.min(Math.max(Number(count) || 4, 1), 6);

    const prompt = baseProblem
      ? `Quyidagi Python masalasiga o'xshash, lekin yangi qiymatlar, yangi ssenariylar va o'quvchini fikrlashga undaydigan ${safeCount} ta YANGI Python mashq savolini yarating.
Asosiy masala: "${baseProblem.title}" (Mavzu: ${baseProblem.topic})
Asl kod:
\`\`\`python
${baseProblem.code}
\`\`\`
Asl javob: ${baseProblem.expectedAnswer}
Qiyinlik darajasi talabi: ${difficulty}.
Har bir yaratilgan masala aniq hisoblangan to'g'ri javobga, 5 sahnali sinxron videoli tushuntirishga (o'zgaruvchilar va konsol holati bilan) va 4 ta o'yinli mashqqa (outputQuiz, fillBlank, orderLines, writeCode) ega bo'lsin. Hamma izohlar sodda va tiniq o'zbek tilida bo'lsin.`
      : `Mavzu: "${topic || "Python va ma'lumotlar tahlili"}" bo'yicha IOAI olimpiada uslubida ${safeCount} ta YANGI Python kod masalasini yarating.
Qiyinlik darajasi: ${difficulty}.
Har bir masala 5 sahnali sinxron videoli tushuntirish va 4 xil o'yinli mashqqa ega bo'lsin. Hamma izohlar sodda va tiniq o'zbek tilida bo'lsin.`;

    const responseSchema = {
      type: "object",
      properties: {
        problems: {
          type: "array",
          items: {
            type: "object",
            properties: {
              title: { type: "string" },
              topic: { type: "string" },
              difficulty: { type: "string", enum: ["oson", "orta", "qiyin"] },
              statement: { type: "string" },
              code: { type: "string" },
              expectedAnswer: { type: "string" },
              vocab: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    term: { type: "string" },
                    meaning: { type: "string" },
                  },
                  required: ["term", "meaning"],
                },
              },
              strategySteps: { type: "array", items: { type: "string" } },
              commonMistakes: { type: "array", items: { type: "string" } },
              videoScenes: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    title: { type: "string" },
                    narration: { type: "string" },
                    durationSec: { type: "number" },
                    activeLineIndex: { type: "integer" },
                    variables: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          name: { type: "string" },
                          value: { type: "string" },
                          changed: { type: "boolean" },
                        },
                        required: ["name", "value"],
                      },
                    },
                    consoleOutput: { type: "array", items: { type: "string" } },
                    visualNote: { type: "string" },
                  },
                  required: [
                    "title",
                    "narration",
                    "durationSec",
                    "activeLineIndex",
                    "variables",
                    "consoleOutput",
                    "visualNote",
                  ],
                },
              },
              games: {
                type: "object",
                properties: {
                  outputQuiz: {
                    type: "object",
                    properties: {
                      prompt: { type: "string" },
                      code: { type: "string" },
                      options: { type: "array", items: { type: "string" } },
                      correctIndex: { type: "integer" },
                      explanation: { type: "string" },
                    },
                    required: ["prompt", "code", "options", "correctIndex", "explanation"],
                  },
                  fillBlank: {
                    type: "object",
                    properties: {
                      prompt: { type: "string" },
                      codeTemplate: { type: "string" },
                      options: { type: "array", items: { type: "string" } },
                      answer: { type: "string" },
                      explanation: { type: "string" },
                    },
                    required: ["prompt", "codeTemplate", "options", "answer", "explanation"],
                  },
                  orderLines: {
                    type: "object",
                    properties: {
                      prompt: { type: "string" },
                      correctLines: { type: "array", items: { type: "string" } },
                      distractorLines: { type: "array", items: { type: "string" } },
                      explanation: { type: "string" },
                    },
                    required: ["prompt", "correctLines", "explanation"],
                  },
                  writeCode: {
                    type: "object",
                    properties: {
                      prompt: { type: "string" },
                      starterCode: { type: "string" },
                      testCases: {
                        type: "array",
                        items: {
                          type: "object",
                          properties: {
                            input: { type: "string" },
                            expectedOutput: { type: "string" },
                          },
                          required: ["input", "expectedOutput"],
                        },
                      },
                      hint: { type: "string" },
                    },
                    required: ["prompt", "starterCode", "testCases", "hint"],
                  },
                },
                required: ["outputQuiz", "fillBlank", "orderLines", "writeCode"],
              },
            },
            required: [
              "title",
              "topic",
              "difficulty",
              "statement",
              "code",
              "expectedAnswer",
              "vocab",
              "strategySteps",
              "commonMistakes",
              "videoScenes",
              "games",
            ],
          },
        },
      },
      required: ["problems"],
    };

    const interaction = await ai.interactions.create({
      model: "gemini-4-hydrogen",
      input: prompt,
      system_instruction:
        "Siz Python o'qituvchisisiz. Yaratgan barcha Python kodlaringiz sintaktik jihatdan 100% to'g'ri, natijalari aniq hisoblangan va tushuntirishlari o'zbek tilida juda sodda bo'lishi shart. fillBlank.codeTemplate ichida aynan ___BLANK___ belgisidan foydalaning.",
      generation_config: { thinking_level: "medium" },
      response_format: {
        type: "text",
        mime_type: "application/json",
        schema: responseSchema,
      },
      store: false,
    });

    const parsed = JSON.parse(interaction.output_text || "{}");
    const created = (parsed.problems || []).map((p: any, idx: number) => {
      const codeLines = String(p.code || "").split("\n");
      return {
        ...p,
        id: `gen-${Date.now()}-${idx}`,
        sourceLabel: baseProblem ? `Yaratilgan · "${baseProblem.title}" asosida` : "Yaratilgan mashq",
        pdfGroup: "generated",
        isGenerated: true,
        xpReward: p.difficulty === "qiyin" ? 180 : p.difficulty === "orta" ? 130 : 90,
        videoScenes: (p.videoScenes || []).map((s: any, sIdx: number) => ({
          ...s,
          id: `gen-scene-${Date.now()}-${idx}-${sIdx}`,
          codeLines,
        })),
      };
    });

    return res.json({ problems: created });
  } catch (error) {
    console.error("generate-similar error:", error);
    return res.status(500).json({
      error: `Savol yaratishda xatolik: ${getErrorMessage(error)}`,
    });
  }
});

// 3. Evaluate user's Python code in the interactive coding challenge
app.post("/api/check-code", async (req, res) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({ error: "GEMINI_API_KEY topilmadi." });
    }

    const { prompt, userCode, testCases } = req.body as {
      prompt: string;
      userCode: string;
      testCases: Array<{ input: string; expectedOutput: string }>;
    };

    if (!userCode || !userCode.trim()) {
      return res.status(400).json({ error: "Kod bo'sh bo'lishi mumkin emas." });
    }

    const interaction = await ai.interactions.create({
      model: "gemini-4-hydrogen",
      input: `Topshiriq: ${prompt}

Test holatlari:
${JSON.stringify(testCases, null, 2)}

Foydalanuvchi yozgan Python kodi:
\`\`\`python
${userCode}
\`\`\`

Ushbu Python kodini diqqat bilan qadam-baqadam bajaring (trace qiling), sintaksis va mantiq xatolarini tekshiring, har bir test holati bo'yicha kutilgan natija bilan solishtiring va o'zbek tilida aniq, do'stona fikr bildiring.`,
      system_instruction:
        "Siz Python kod tekshiruvchi hakamsiz. Kodni aniq interpretatsiya qiling va foydalanuvchiga xatosi bo'lsa nimani tuzatish kerakligini o'zbek tilida tushuntiring.",
      generation_config: { thinking_level: "low" },
      response_format: {
        type: "text",
        mime_type: "application/json",
        schema: {
          type: "object",
          properties: {
            passed: { type: "boolean" },
            results: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  input: { type: "string" },
                  expected: { type: "string" },
                  actual: { type: "string" },
                  ok: { type: "boolean" },
                },
                required: ["input", "expected", "actual", "ok"],
              },
            },
            feedbackUz: { type: "string" },
            hintUz: { type: "string" },
          },
          required: ["passed", "results", "feedbackUz"],
        },
      },
      store: false,
    });

    const parsed = JSON.parse(interaction.output_text || "{}");
    return res.json(parsed);
  } catch (error) {
    console.error("check-code error:", error);
    return res.status(500).json({
      error: `Kodni tekshirishda xatolik: ${getErrorMessage(error)}`,
    });
  }
});

// 4. Text-to-Speech voiceover for every video scene using Gemini TTS
app.post("/api/tts", async (req, res) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({ error: "GEMINI_API_KEY topilmadi." });
    }

    const { text } = req.body as { text?: string };
    if (!text || !text.trim()) {
      return res.status(400).json({ error: "Matn bo'sh." });
    }

    const interaction = await audioAi.interactions.create({
      model: "gemini-3.8-flash-lite-tts",
      input: [
        {
          type: "text",
          text: text.slice(0, 1200),
          annotations: [
            {
              type: "speech_metadata",
              style: "Clear, friendly, encouraging Python instructor speaking Uzbek naturally and distinctly",
            },
          ],
        },
      ],
      response_format: { type: "audio" },
      generation_config: {
        speech_config: [
          {
            voice: "Kore",
          },
        ],
      },
      store: false,
    });

    const audio = interaction.output_audio;
    if (!audio?.data) {
      return res.status(502).json({ error: "Audio yaratilmadi." });
    }

    return res.json({
      audioBase64: audio.data,
      mimeType: audio.mime_type || "audio/wav",
    });
  } catch (error) {
    console.error("tts error:", error);
    return res.status(500).json({
      error: `Ovoz yaratishda xatolik: ${getErrorMessage(error)}`,
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("/{*path}", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`PyDars Studio server running on http://localhost:${PORT}`);
  });
}

startServer();
