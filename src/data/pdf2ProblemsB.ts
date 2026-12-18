import { PythonProblem } from '../types';
import { buildProblem } from './problemBuilder';

export const PDF2_PROBLEMS_B: PythonProblem[] = [
  buildProblem({
    id: 'pdf2-test17',
    sourceLabel: '2-PDF · Test 17',
    pdfGroup: 'pdf2',
    title: 'NumPy 2D massivda manfiy indeks a[1, -2]',
    topic: 'NumPy va Pandas',
    difficulty: 'oson',
    statement: '3×3 matritsada a[1, -2] qaysi elementni qaytaradi?',
    code: `import numpy as np
a = np.arange(9).reshape(3, 3)
print(a[1, -2])`,
    expectedAnswer: '4',
    vocab: [{ term: '-2 indeks', meaning: 'Oxiridan ikkinchi element (3 ustunli qatorda 1-ustun)' }],
    strategySteps: [
      'a = [[0, 1, 2], [3, 4, 5], [6, 7, 8]].',
      '1-qator: [3, 4, 5].',
      'Oxiridan 2-element (-2 indeks): 4.',
    ],
    commonMistakes: ['-2 ni oxirgi element (5) yoki 0-qator bilan adashtirish.'],
    scenes: [
      {
        title: '1. 3×3 matritsa va 1-qator',
        narration: '0 dan 8 gacha sonlar 3×3 jadvalga joylanadi. 1-qator — bu [3, 4, 5].',
        activeLineIndex: 1,
        variables: [{ name: '1-qator', value: '[3, 4, 5]', changed: true }],
        consoleOutput: [],
        visualNote: '[[0,1,2], [3,4,5], [6,7,8]]',
      },
      {
        title: '2. Manfiy indeks -2',
        narration: '[3, 4, 5] qatorida -1 indeks 5 ga, -2 indeks esa 4 ga teng. Natija 4 chiqadi.',
        activeLineIndex: 2,
        variables: [{ name: 'a[1, -2]', value: '4', changed: true }],
        consoleOutput: ['4'],
        visualNote: 'Javob: 4',
      },
    ],
    quizOptions: ['2', '4', '6', '8'],
    quizCorrectIndex: 1,
    quizExplanation: '1-qator [3, 4, 5], oxiridan 2-elementi 4.',
    blankPrompt: '1-qator va oxiridan 2-ustunni oluvchi indeksni kiriting:',
    blankTemplate: `a = np.arange(9).reshape(3, 3)
print(a[___BLANK___])`,
    blankOptions: ['1, -2', '1, -1', '0, -2', '2, -2'],
    blankAnswer: '1, -2',
    blankExplanation: '1-qator va -2 ustun 4 qiymatini beradi.',
    orderPrompt: 'NumPy indeks kodini tartiblang:',
    writePrompt: '2D ro‘yxatda `r`-qatorning oxiridan 2-elementini qaytaruvchi `manfiy_ol(mat, r)` funksiyasini yozing.',
    writeStarter: `def manfiy_ol(mat, r):
    pass

print(manfiy_ol([[0,1,2],[3,4,5],[6,7,8]], 1))`,
    writeTests: [{ input: '3x3, r=1', expectedOutput: '4' }],
    writeHint: 'return mat[r][-2]',
  }),

  buildProblem({
    id: 'pdf2-test21',
    sourceLabel: '2-PDF · Test 21',
    pdfGroup: 'pdf2',
    title: 'Pandas groupby("group")["val"].sum().to_dict()',
    topic: 'NumPy va Pandas',
    difficulty: 'orta',
    statement: 'Guruhlash (groupby) va yig‘indidan so‘ng qanday lug‘at hosil bo‘ladi?',
    code: `import pandas as pd
df = pd.DataFrame({"group": ["x","y","x","y","x"], "val": [2,3,4,5,6]})
print(df.groupby("group")["val"].sum().to_dict())`,
    expectedAnswer: "{'x': 12, 'y': 8}",
    vocab: [{ term: 'groupby()', meaning: 'Bir xil qiymatli qatorlarni guruhlarga birlashtirish' }],
    strategySteps: [
      'x guruhi qiymatlari: 2, 4, 6 → yig‘indisi 12.',
      'y guruhi qiymatlari: 3, 5 → yig‘indisi 8.',
      'Lug‘at: {\'x\': 12, \'y\': 8}.',
    ],
    commonMistakes: ['Oxirgi 6 ni unutib x ni 6 deb hisoblash.'],
    scenes: [
      {
        title: '1. Guruhlarga ajratish',
        narration: '"x" guruhiga 2, 4, 6 qiymatlari, "y" guruhiga esa 3 va 5 qiymatlari tushadi.',
        activeLineIndex: 2,
        variables: [
          { name: 'x guruhi', value: '[2, 4, 6]', changed: true },
          { name: 'y guruhi', value: '[3, 5]', changed: true },
        ],
        consoleOutput: [],
        visualNote: 'x: 2,4,6 · y: 3,5',
      },
      {
        title: '2. Sum va lug‘atga o‘girish',
        narration: 'x yig‘indisi 2+4+6 = 12, y yig‘indisi 3+5 = 8. to_dict() natijani lug‘at shaklida chiqaradi.',
        activeLineIndex: 2,
        variables: [{ name: 'natija', value: "{'x': 12, 'y': 8}", changed: true }],
        consoleOutput: ["{'x': 12, 'y': 8}"],
        visualNote: "Javob: {'x': 12, 'y': 8}",
      },
    ],
    quizOptions: ["{'x': 8, 'y': 9}", "{'x': 12, 'y': 8}", "{'x': 6, 'y': 5}", "{'x': 4, 'y': 3}"],
    quizCorrectIndex: 1,
    quizExplanation: 'x = 2+4+6 = 12, y = 3+5 = 8.',
    blankPrompt: 'Guruhlangan natijani lug‘atga aylantiruvchi metodni tanlang:',
    blankTemplate: `print(df.groupby("group")["val"].sum().___BLANK___())`,
    blankOptions: ['to_dict', 'to_list', 'dict', 'values'],
    blankAnswer: 'to_dict',
    blankExplanation: 'Pandas Series/DataFrame ni lug‘atga o‘girish uchun .to_dict() ishlatiladi.',
    orderPrompt: 'groupby kodini tartiblang:',
    writePrompt: 'Juftliklar ro‘yxatidan `[("x", 2), ("y", 3), ("x", 4)]` har bir kalit bo‘yicha yig‘indilar lug‘atini tuzuvchi `guruh_yig(items)` funksiyasini yozing.',
    writeStarter: `def guruh_yig(items):
    pass

print(guruh_yig([("x", 2), ("y", 3), ("x", 4), ("y", 5), ("x", 6)]))`,
    writeTests: [{ input: 'x,y pairs', expectedOutput: "{'x': 12, 'y': 8}" }],
    writeHint: 'res = {}; for k, v in items: res[k] = res.get(k, 0) + v; return res',
  }),

  buildProblem({
    id: 'pdf2-test22',
    sourceLabel: '2-PDF · Test 22',
    pdfGroup: 'pdf2',
    title: 'Daraja (**) va qoldiq (%) amallar ustuvorligi',
    topic: 'Asoslar va Operatorlar',
    difficulty: 'oson',
    statement: 'print(5 ** 3 % 7) natijasi nechaga teng?',
    code: `print(5 ** 3 % 7)`,
    expectedAnswer: '6',
    vocab: [{ term: '%', meaning: 'Bo‘lishdan qolgan qoldiq' }],
    strategySteps: ['Avval 5 ** 3 = 125.', 'Keyin 125 % 7 = 6 (chunki 17 × 7 = 119, 125 - 119 = 6).'],
    commonMistakes: ['3 % 7 ni birinchi bajarib qo‘yish (** ustun!).'],
    scenes: [
      {
        title: '1. Darajaga ko‘tarish: 5 ** 3',
        narration: 'Avval 5 ning kubi hisoblanadi: 5 × 5 × 5 = 125.',
        activeLineIndex: 0,
        variables: [{ name: '5 ** 3', value: '125', changed: true }],
        consoleOutput: [],
        visualNote: '5 ** 3 = 125',
      },
      {
        title: '2. 7 ga bo‘lishdan qoldiq',
        narration: '125 ni 7 ga bo‘lsak 17 tadan tegadi (119) va 6 qoldiq qoladi. Javob 6.',
        activeLineIndex: 0,
        variables: [{ name: '125 % 7', value: '6', changed: true }],
        consoleOutput: ['6'],
        visualNote: 'Javob: 6',
      },
    ],
    quizOptions: ['6', '125', '1', '0'],
    quizCorrectIndex: 0,
    quizExplanation: '5 ** 3 = 125; 125 % 7 = 6.',
    blankPrompt: 'Bo‘lishdan qoldiqni topish operatorini tanlang:',
    blankTemplate: `print(5 ** 3 ___BLANK___ 7)  # Natija: 6`,
    blankOptions: ['%', '//', '/', '**'],
    blankAnswer: '%',
    blankExplanation: 'Qoldiq % operatori bilan olinadi.',
    orderPrompt: 'Amalni tasdiqlang:',
    writePrompt: '`(a ** b) % m` ni hisoblovchi `mod_daraja(a, b, m)` funksiyasini yozing.',
    writeStarter: `def mod_daraja(a, b, m):
    pass

print(mod_daraja(5, 3, 7))`,
    writeTests: [{ input: '5, 3, 7', expectedOutput: '6' }],
    writeHint: 'return (a ** b) % m',
  }),

  buildProblem({
    id: 'pdf2-test23',
    sourceLabel: '2-PDF · Test 23',
    pdfGroup: 'pdf2',
    title: 'Bitta elementli to‘plam (set) yaratish',
    topic: 'Ro‘yxatlar',
    difficulty: 'oson',
    statement: 'Quyidagilardan qaysi biri bitta elementli to‘plam (set) yaratadi?',
    code: `s = {1}
print(type(s))`,
    expectedAnswer: 's = {1}',
    vocab: [{ term: '{1}', meaning: 'Bitta elementli to‘plam (set)' }],
    strategySteps: ['{} bo‘sh lug‘at, (1,) kortej, [1] ro‘yxat, {1} esa 1 elementli to‘plam (set).'],
    commonMistakes: ['{} ni bo‘sh to‘plam deb o‘ylash.'],
    scenes: [
      {
        title: '1. Jingalak qavs ichida element',
        narration: 'Agar jingalak qavs bo‘sh bo‘lsa {} lug‘at bo‘ladi, lekin ichida vergul bilan elementlar tursa {1} bu to‘plam ya’ni set bo‘ladi.',
        activeLineIndex: 0,
        variables: [{ name: 's', value: '{1} (set)', changed: true }],
        consoleOutput: ["<class 'set'>"],
        visualNote: '{1} → set · {} → dict · (1,) → tuple',
      },
    ],
    quizOptions: ['s = {}', 's = (1,)', 's = {1}', 's = [1]'],
    quizCorrectIndex: 2,
    quizExplanation: '{1} bitta elementli to‘plam yaratadi.',
    blankPrompt: '1 elementli to‘plam (set) yaratish shaklini tanlang:',
    blankTemplate: `s = ___BLANK___
print(isinstance(s, set))  # True`,
    blankOptions: ['{1}', '{}', '(1,)', '[1]'],
    blankAnswer: '{1}',
    blankExplanation: '{1} set turidagi obyekt yaratadi.',
    orderPrompt: 'set kodini tartiblang:',
    writePrompt: 'Ro‘yxatdagi takrorlanuvchi elementlarni olib tashlab, noyob elementlar sonini qaytaruvchi `noyob_soni(lst)` funksiyasini yozing.',
    writeStarter: `def noyob_soni(lst):
    pass

print(noyob_soni([1, 2, 2, 3, 3, 3]))`,
    writeTests: [{ input: '[1, 2, 2, 3, 3, 3]', expectedOutput: '3' }],
    writeHint: 'return len(set(lst))',
  }),

  buildProblem({
    id: 'pdf2-test25',
    sourceLabel: '2-PDF · Test 25',
    pdfGroup: 'pdf2',
    title: 'for siklida 1..5 oralig‘idagi juft sonlar yig‘indisi',
    topic: 'Asoslar va Operatorlar',
    difficulty: 'oson',
    statement: 'Quyidagi sikl tugagach total qiymati nechaga teng bo‘ladi?',
    code: `total = 0
for i in range(1, 6):
    if i % 2 == 0:
        total += i
print(total)`,
    expectedAnswer: '6',
    vocab: [{ term: 'range(1, 6)', meaning: '1, 2, 3, 4, 5 sonlari' }],
    strategySteps: ['1..5 ichida juft sonlar: 2 va 4.', 'total = 2 + 4 = 6.'],
    commonMistakes: ['6 ni ham qo‘shib 12 deb o‘ylash (range(1, 6) 5 da to‘xtaydi).'],
    scenes: [
      {
        title: '1. Siklni boshlash',
        narration: 'total = 0 dan boshlanadi. i 1 dan 5 gacha qiymatlarni oladi.',
        activeLineIndex: 0,
        variables: [{ name: 'total', value: '0', changed: true }],
        consoleOutput: [],
        visualNote: 'i ∈ {1, 2, 3, 4, 5}',
      },
      {
        title: '2. Juft sonlarni qo‘shish',
        narration: 'i = 2 da total 2 ga, i = 4 da esa total 2 + 4 = 6 ga teng bo‘ladi. 1, 3, 5 o‘tkazib yuboriladi.',
        activeLineIndex: 3,
        variables: [{ name: 'total', value: '6', changed: true }],
        consoleOutput: ['6'],
        visualNote: '2 + 4 = 6',
      },
    ],
    quizOptions: ['15', '9', '6', '12'],
    quizCorrectIndex: 2,
    quizExplanation: '1..5 dagi juft sonlar 2 va 4; yig‘indisi 6.',
    blankPrompt: 'Juft sonlarni tekshirish shartini to‘ldiring:',
    blankTemplate: `total = 0
for i in range(1, 6):
    if ___BLANK___:
        total += i`,
    blankOptions: ['i % 2 == 0', 'i % 2 != 0', 'i // 2 == 0', 'i == 2'],
    blankAnswer: 'i % 2 == 0',
    blankExplanation: '2 ga bo‘lganda 0 qoldiq beruvchi sonlar juftdir.',
    orderPrompt: 'for sikli kodini tartiblang:',
    writePrompt: '1 dan `n` gacha (n kiradi) barcha juft sonlar yig‘indisini hisoblovchi `juft_sum(n)` funksiyasini yozing.',
    writeStarter: `def juft_sum(n):
    pass

print(juft_sum(5))`,
    writeTests: [
      { input: 'n = 5', expectedOutput: '6' },
      { input: 'n = 6', expectedOutput: '12' },
    ],
    writeHint: 'return sum(i for i in range(1, n + 1) if i % 2 == 0)',
  }),

  buildProblem({
    id: 'pdf2-test27',
    sourceLabel: '2-PDF · Test 27',
    pdfGroup: 'pdf2',
    title: 'NumPy massivda qadamli kesish a[1::2]',
    topic: 'NumPy va Pandas',
    difficulty: 'oson',
    statement: 'a[1::2] kesimi ekranga qanday elementlarni chiqaradi?',
    code: `import numpy as np
a = np.array([1, 2, 3, 4, 5])
print(a[1::2])`,
    expectedAnswer: '[2 4]',
    vocab: [{ term: '1::2', meaning: '1-indeksdan boshlab oxirigacha 2 qadam bilan olish' }],
    strategySteps: ['Indekslar: 0→1, 1→2, 2→3, 3→4, 4→5.', '1-indeksdan 2 qadam bilan: indeks 1 (2) va indeks 3 (4).'],
    commonMistakes: ['0-indeksdan boshlab [1 3 5] deb olish.'],
    scenes: [
      {
        title: '1. Start=1, Step=2 kesimi',
        narration: 'a[1::2] 1-indeksdan (ya’ni 2 sonidan) boshlaydi va har 2-elementni oladi: 2 va 4.',
        activeLineIndex: 2,
        variables: [{ name: 'a[1::2]', value: '[2 4]', changed: true }],
        consoleOutput: ['[2 4]'],
        visualNote: '0:1 [1:2] 2:3 [3:4] 4:5 → [2 4]',
      },
    ],
    quizOptions: ['[1 3 5]', '[2 4]', '[1 2 3]', '[2 3 4]'],
    quizCorrectIndex: 1,
    quizExplanation: '1-indeks (2) va 3-indeks (4) tanlanadi → [2 4].',
    blankPrompt: 'Toq indekslardagi (1, 3, ...) elementlarni olish kesimini tanlang:',
    blankTemplate: `a = np.array([1, 2, 3, 4, 5])
print(a[___BLANK___])`,
    blankOptions: ['1::2', '::2', '2::1', '1:2'],
    blankAnswer: '1::2',
    blankExplanation: '1-indeksdan 2 qadam bilan oxirigacha: 1::2.',
    orderPrompt: 'NumPy kesish kodini tartiblang:',
    writePrompt: 'Ro‘yxatning faqat toq indeksdagi elementlarini qaytaruvchi `toq_indeks(lst)` funksiyasini yozing.',
    writeStarter: `def toq_indeks(lst):
    pass

print(toq_indeks([1, 2, 3, 4, 5]))`,
    writeTests: [{ input: '[1, 2, 3, 4, 5]', expectedOutput: '[2, 4]' }],
    writeHint: 'return lst[1::2]',
  }),

  buildProblem({
    id: 'pdf2-test29',
    sourceLabel: '2-PDF · Test 29',
    pdfGroup: 'pdf2',
    title: 'Shape klassi va f-string formatlash',
    topic: 'OOP va Klasslar',
    difficulty: 'oson',
    statement: 'Shape(4).describe() ekranga qanday satr chiqaradi?',
    code: `class Shape:
    def __init__(self, sides):
        self.sides = sides
    def describe(self):
        return f"I have {self.sides * 2} edges"

s = Shape(4)
print(s.describe())`,
    expectedAnswer: 'I have 8 edges',
    vocab: [{ term: 'f"..."', meaning: 'Qavs {} ichidagi Python ifodasini matnga joylaydigan f-string' }],
    strategySteps: ['Shape(4) da self.sides = 4.', 'self.sides * 2 = 4 * 2 = 8.', '"I have 8 edges" qaytadi.'],
    commonMistakes: ['* 2 ni ko‘rmay 4 edges deb belgilash.'],
    scenes: [
      {
        title: '1. Obyekt yaratish va describe()',
        narration: 's = Shape(4) yaratilganda self.sides 4 ga teng bo‘ladi. describe() esa f-string ichida 4 ni 2 ga ko‘paytirib 8 yasaydi.',
        activeLineIndex: 4,
        variables: [{ name: 'self.sides', value: '4' }, { name: 'edges', value: '8', changed: true }],
        consoleOutput: ['I have 8 edges'],
        visualNote: 'Javob: I have 8 edges',
      },
    ],
    quizOptions: ['I have 4 edges', 'I have 6 edges', 'I have 8 edges', 'Error'],
    quizCorrectIndex: 2,
    quizExplanation: 'sides * 2 = 4 * 2 = 8 → "I have 8 edges".',
    blankPrompt: 'Formatlangan satr (f-string) prefiksini qo‘ying:',
    blankTemplate: `    def describe(self):
        return ___BLANK___"I have {self.sides * 2} edges"`,
    blankOptions: ['f', 'r', 'b', 's'],
    blankAnswer: 'f',
    blankExplanation: 'f"..." jingalak qavs ichidagi ifodalarni hisoblaydi.',
    orderPrompt: 'Shape klassi kodini tartiblang:',
    writePrompt: '`Kvadrat(tomon)` klassini yozing va uning `yuzasi()` metodi `"Yuza: <tomon*tomon>"` qaytarsin.',
    writeStarter: `class Kvadrat:
    def __init__(self, tomon):
        self.tomon = tomon
    def yuzasi(self):
        pass

print(Kvadrat(5).yuzasi())`,
    writeTests: [{ input: 'Kvadrat(5)', expectedOutput: 'Yuza: 25' }],
    writeHint: 'return f"Yuza: {self.tomon * self.tomon}"',
  }),

  buildProblem({
    id: 'pdf2-test31',
    sourceLabel: '2-PDF · Test 31',
    pdfGroup: 'pdf2',
    title: 'So‘zlarni uzunligi bo‘yicha filtrlash (len(w) > 5)',
    topic: 'Ro‘yxatlar',
    difficulty: 'oson',
    statement: '5 harfdan uzun so‘zlarni saralash natijasi qanday bo‘ladi?',
    code: `words = ["apple", "banana", "cherry", "date"]
print([w for w in words if len(w) > 5])`,
    expectedAnswer: "['banana', 'cherry']",
    vocab: [{ term: 'len(w) > 5', meaning: 'Qat’iy 5 harfdan ko‘p (kamida 6 harfli)' }],
    strategySteps: ['"apple": 5 (kirmaydi), "banana": 6 (kiradi), "cherry": 6 (kiradi), "date": 4 (kirmaydi).'],
    commonMistakes: ['5 harfli "apple" ni ham kiritib yuborish (> 5 qat’iy!).'],
    scenes: [
      {
        title: '1. Har bir so‘z uzunligini tekshirish',
        narration: 'apple 5 ta harf — 5 dan katta emas. banana va cherry 6 tadan harf — shartga mos. date 4 ta harf.',
        activeLineIndex: 1,
        variables: [{ name: 'natija', value: "['banana', 'cherry']", changed: true }],
        consoleOutput: ["['banana', 'cherry']"],
        visualNote: "len('banana')=6, len('cherry')=6",
      },
    ],
    quizOptions: ["['apple', 'date']", "['banana', 'cherry']", "['cherry']", "['banana', 'cherry', 'date']"],
    quizCorrectIndex: 1,
    quizExplanation: 'Faqat 6 harfli "banana" va "cherry" len(w) > 5 shartidan o‘tadi.',
    blankPrompt: 'Qat’iy 5 harfdan uzun so‘zlarni tanlash shartini yozing:',
    blankTemplate: `words = ["apple", "banana", "cherry", "date"]
print([w for w in words if ___BLANK___])`,
    blankOptions: ['len(w) > 5', 'len(w) >= 5', 'len(w) < 5', 'len(w) == 5'],
    blankAnswer: 'len(w) > 5',
    blankExplanation: '5 harfdan uzun so‘zlar len(w) > 5 bilan tanlanadi.',
    orderPrompt: 'So‘z filtrlash kodini tartiblang:',
    writePrompt: 'So‘zlar ro‘yxatidan uzunligi kamida `k` bo‘lganlarini qaytaruvchi `uzun_sozlar(words, k)` funksiyasini yozing.',
    writeStarter: `def uzun_sozlar(words, k):
    pass

print(uzun_sozlar(["apple", "banana", "cherry", "date"], 6))`,
    writeTests: [{ input: 'k = 6', expectedOutput: "['banana', 'cherry']" }],
    writeHint: 'return [w for w in words if len(w) >= k]',
  }),

  buildProblem({
    id: 'pdf2-test33',
    sourceLabel: '2-PDF · Test 33',
    pdfGroup: 'pdf2',
    title: 'Funksiya yaratuvchi funksiya (make_adder closure)',
    topic: 'Generatorlar va Yopilmalar',
    difficulty: 'orta',
    statement: 'add5(3) va add10(3) qanday qiymatlar chiqaradi?',
    code: `def make_adder(n):
    return lambda x: x + n

add5 = make_adder(5)
add10 = make_adder(10)
print(add5(3), add10(3))`,
    expectedAnswer: '8 13',
    vocab: [{ term: 'Factory function', meaning: 'Moslashtirilgan yangi funksiya qaytaruvchi funksiya' }],
    strategySteps: ['add5 x ga 5 qo‘shadi: add5(3) = 8.', 'add10 x ga 10 qo‘shadi: add10(3) = 13.'],
    commonMistakes: ['n qiymatlarini chalkashtirish.'],
    scenes: [
      {
        title: '1. Ikki xil adder yaratish',
        narration: 'make_adder(5) n=5 ni eslab qoluvchi add5 funksiyasini, make_adder(10) esa n=10 ni eslab qoluvchi add10 funksiyasini qaytaradi.',
        activeLineIndex: 4,
        variables: [
          { name: 'add5', value: 'x + 5', changed: true },
          { name: 'add10', value: 'x + 10', changed: true },
        ],
        consoleOutput: [],
        visualNote: 'Ikki mustaqil closure',
      },
      {
        title: '2. 3 soni bilan chaqirish',
        narration: 'add5(3) = 8 va add10(3) = 13. Ekranga "8 13" chiqadi.',
        activeLineIndex: 5,
        variables: [{ name: 'chiqish', value: '8 13', changed: true }],
        consoleOutput: ['8 13'],
        visualNote: 'Javob: 8 13',
      },
    ],
    quizOptions: ['8 13', '5 10', '15 30', '8 8'],
    quizCorrectIndex: 0,
    quizExplanation: '3 + 5 = 8 va 3 + 10 = 13.',
    blankPrompt: 'x ga tashqi n ni qo‘shadigan lambda ifodasini yozing:',
    blankTemplate: `def make_adder(n):
    return ___BLANK___`,
    blankOptions: ['lambda x: x + n', 'lambda n: x + n', 'lambda x: x * n', 'return x + n'],
    blankAnswer: 'lambda x: x + n',
    blankExplanation: 'Ichki lambda x argumentini olib tashqi n bilan qo‘shadi.',
    orderPrompt: 'make_adder kodini tartiblang:',
    writePrompt: 'Sonni `k` ga ko‘paytiradigan funksiya yaratuvchi `make_mul(k)` funksiyasini yozing.',
    writeStarter: `def make_mul(k):
    pass

m3 = make_mul(3)
print(m3(7))`,
    writeTests: [{ input: 'make_mul(3)(7)', expectedOutput: '21' }],
    writeHint: 'return lambda x: x * k',
  }),

  buildProblem({
    id: 'pdf2-test35',
    sourceLabel: '2-PDF · Test 35',
    pdfGroup: 'pdf2',
    title: 'Fibonachchi cheksiz generatori va 8-element',
    topic: 'Generatorlar va Yopilmalar',
    difficulty: 'orta',
    statement: 'Fibonachchi generatoridan dastlabki 8 ta son olinsa, oxirgisi nechaga teng?',
    code: `def fib():
    a, b = 0, 1
    while True:
        yield a
        a, b = b, a + b

gen = fib()
result = [next(gen) for _ in range(8)]
print(result[-1])`,
    expectedAnswer: '13',
    vocab: [{ term: 'a, b = b, a + b', meaning: 'Fibonachchi sonlarini bir vaqtda yangilash' }],
    strategySteps: ['Dastlabki 8 ta Fibonachchi soni: 0, 1, 1, 2, 3, 5, 8, 13.', 'result[-1] oxirgi element = 13.'],
    commonMistakes: ['0 dan emas 1 dan boshlab sanab 21 javobini olish.'],
    scenes: [
      {
        title: '1. Generatorni 8 marta aylantirish',
        narration: 'fib() 0 dan boshlanadi: 0, 1, 1, 2, 3, 5, 8, 13. range(8) tufayli ro‘yxatga aynan 8 ta son yig‘iladi.',
        activeLineIndex: 7,
        variables: [{ name: 'result', value: '[0, 1, 1, 2, 3, 5, 8, 13]', changed: true }],
        consoleOutput: [],
        visualNote: '8 ta Fibonachchi soni',
      },
      {
        title: '2. Oxirgi element: result[-1]',
        narration: 'Oxirgi element 13 chop etiladi.',
        activeLineIndex: 8,
        variables: [{ name: 'result[-1]', value: '13', changed: true }],
        consoleOutput: ['13'],
        visualNote: 'Javob: 13',
      },
    ],
    quizOptions: ['13', '8', '21', '5'],
    quizCorrectIndex: 0,
    quizExplanation: '0, 1, 1, 2, 3, 5, 8, 13 — 8-chi son 13.',
    blankPrompt: 'a va b ni bir qatorda keyingi Fibonachchi juftligiga almashtiring:',
    blankTemplate: `    while True:
        yield a
        a, b = ___BLANK___`,
    blankOptions: ['b, a + b', 'a + b, b', 'a, a + b', 'b, a'],
    blankAnswer: 'b, a + b',
    blankExplanation: 'Yangi a eski b ga, yangi b esa a + b ga teng bo‘ladi.',
    orderPrompt: 'Fibonachchi generatorini tartiblang:',
    writePrompt: 'Dastlabki `n` ta Fibonachchi sonlari yig‘indisini qaytaruvchi `fib_sum(n)` funksiyasini yozing.',
    writeStarter: `def fib_sum(n):
    pass

print(fib_sum(8))`,
    writeTests: [{ input: 'n = 8', expectedOutput: '33' }],
    writeHint: '0+1+1+2+3+5+8+13 = 33',
  }),

  buildProblem({
    id: 'pdf2-test36',
    sourceLabel: '2-PDF · Test 36',
    pdfGroup: 'pdf2',
    title: 'Pandas ustunlarni qo‘shish va .mean()',
    topic: 'NumPy va Pandas',
    difficulty: 'oson',
    statement: 'df["A"] + df["B"] dan hosil bo‘lgan C ustunining o‘rtacha qiymati nima?',
    code: `import pandas as pd
df = pd.DataFrame({"A": [1, 2, 3], "B": [4, 5, 6]})
df["C"] = df["A"] + df["B"]
print(df["C"].mean())`,
    expectedAnswer: '7.0',
    vocab: [{ term: '.mean()', meaning: 'O‘rtacha arifmetik qiymat (float qaytaradi)' }],
    strategySteps: ['C = [1+4, 2+5, 3+6] = [5, 7, 9].', '(5 + 7 + 9) / 3 = 21 / 3 = 7.0.'],
    commonMistakes: ['7.0 o‘rniga butun 7 deb belgilash (mean() float qaytaradi).'],
    scenes: [
      {
        title: '1. Yangi C ustunini hisoblash',
        narration: 'A va B ustunlari mos ravishda qo‘shiladi: 1+4=5, 2+5=7, 3+6=9.',
        activeLineIndex: 2,
        variables: [{ name: 'df["C"]', value: '[5, 7, 9]', changed: true }],
        consoleOutput: [],
        visualNote: 'C = [5, 7, 9]',
      },
      {
        title: '2. O‘rtacha qiymat: 7.0',
        narration: '(5 + 7 + 9) / 3 = 7.0 chop etiladi.',
        activeLineIndex: 3,
        variables: [{ name: 'mean', value: '7.0', changed: true }],
        consoleOutput: ['7.0'],
        visualNote: 'Javob: 7.0',
      },
    ],
    quizOptions: ['7.0', '10.0', '8.0', '9.0'],
    quizCorrectIndex: 0,
    quizExplanation: 'C = [5, 7, 9], o‘rtachasi 7.0.',
    blankPrompt: 'Ustunning o‘rtacha qiymatini hisoblovchi metodni kiriting:',
    blankTemplate: `df["C"] = df["A"] + df["B"]
print(df["C"].___BLANK___())`,
    blankOptions: ['mean', 'avg', 'median', 'sum'],
    blankAnswer: 'mean',
    blankExplanation: 'Pandas da o‘rtacha qiymat .mean() bilan topiladi.',
    orderPrompt: 'Pandas ustun qo‘shish kodini tartiblang:',
    writePrompt: 'Ikki ro‘yxatni elementma-element qo‘shib, o‘rtacha qiymatini qaytaruvchi `ortacha_yig(a, b)` funksiyasini yozing.',
    writeStarter: `def ortacha_yig(a, b):
    pass

print(ortacha_yig([1, 2, 3], [4, 5, 6]))`,
    writeTests: [{ input: '[1,2,3], [4,5,6]', expectedOutput: '7.0' }],
    writeHint: 'c = [x + y for x, y in zip(a, b)]; return sum(c) / len(c)',
  }),

  buildProblem({
    id: 'pdf2-test37',
    sourceLabel: '2-PDF · Test 37',
    pdfGroup: 'pdf2',
    title: 'Butun bo‘lish (//), ko‘paytirish (*) va qoldiq (%)',
    topic: 'Asoslar va Operatorlar',
    difficulty: 'oson',
    statement: 'x = 15 bo‘lganda print(x // 4 * 2 + x % 4) natijasi nima?',
    code: `x = 15
print(x // 4 * 2 + x % 4)`,
    expectedAnswer: '9',
    vocab: [{ term: '// vs %', meaning: '15 // 4 = 3 (bo‘linma), 15 % 4 = 3 (qoldiq)' }],
    strategySteps: ['15 // 4 = 3.', '3 * 2 = 6.', '15 % 4 = 3.', '6 + 3 = 9.'],
    commonMistakes: ['4 * 2 = 8 ni birinchi hisoblab qo‘yish (// va * teng ustuvor, chapdan o‘ngga!).'],
    scenes: [
      {
        title: '1. Chapdan o‘ngga: // va *',
        narration: '15 // 4 = 3. Keyin 3 * 2 = 6. Oxirida 15 % 4 = 3 qoldiq hisoblanadi.',
        activeLineIndex: 1,
        variables: [
          { name: '15 // 4 * 2', value: '6', changed: true },
          { name: '15 % 4', value: '3', changed: true },
        ],
        consoleOutput: [],
        visualNote: '6 + 3 = 9',
      },
      {
        title: '2. Yakuniy natija',
        narration: '6 + 3 = 9 ekranga chiqadi.',
        activeLineIndex: 1,
        variables: [{ name: 'natija', value: '9', changed: true }],
        consoleOutput: ['9'],
        visualNote: 'Javob: 9',
      },
    ],
    quizOptions: ['9', '6', '10', '7'],
    quizCorrectIndex: 0,
    quizExplanation: '15 // 4 = 3; 3 * 2 = 6; 15 % 4 = 3; 6 + 3 = 9.',
    blankPrompt: 'Butun bo‘linmani topish operatorini kiriting:',
    blankTemplate: `x = 15
print(x ___BLANK___ 4 * 2 + x % 4)  # Natija: 9`,
    blankOptions: ['//', '/', '%', '**'],
    blankAnswer: '//',
    blankExplanation: '// operatori kasr qismisiz butun bo‘linma beradi.',
    orderPrompt: 'Kod qatorlarini tartiblang:',
    writePrompt: '`x` ni `d` ga bo‘lganda chiqadigan `(bo‘linma * 2 + qoldiq)` ni hisoblovchi funksiya yozing.',
    writeStarter: `def hisobla(x, d):
    pass

print(hisobla(15, 4))`,
    writeTests: [{ input: '15, 4', expectedOutput: '9' }],
    writeHint: 'return (x // d) * 2 + (x % d)',
  }),

  buildProblem({
    id: 'pdf2-test38',
    sourceLabel: '2-PDF · Test 38',
    pdfGroup: 'pdf2',
    title: 'Ro‘yxat havolasi (b = a) va nusxalash farqi',
    topic: 'Ro‘yxatlar',
    difficulty: 'orta',
    statement: 'b = a qilib b.append(4) chaqirilganda print(a) nimani chiqaradi?',
    code: `a = [1, 2, 3]
b = a
b.append(4)
print(a)`,
    expectedAnswer: '[1, 2, 3, 4]',
    vocab: [{ term: 'b = a', meaning: 'Yangi nusxa emas, xotiradagi O‘SHA ro‘yxatga havola' }],
    strategySteps: ['b = a bo‘lganda a va b bitta ro‘yxatga ishora qiladi.', 'b.append(4) ro‘yxatni o‘zgartiradi, demak a ham [1, 2, 3, 4] bo‘ladi.'],
    commonMistakes: ['a o‘zgarmaydi [1, 2, 3] qoladi deb o‘ylash.'],
    scenes: [
      {
        title: '1. Bitta obyektga ikkita nom',
        narration: 'b = a yozilganda Python yangi ro‘yxat yaratmaydi — a va b xotiradagi bir xil [1, 2, 3] ro‘yxatiga bog‘lanadi.',
        activeLineIndex: 1,
        variables: [{ name: 'a va b manzili', value: 'BIR XIL [1, 2, 3]', changed: true }],
        consoleOutput: [],
        visualNote: 'a ──▶ [1, 2, 3] ◀── b',
      },
      {
        title: '2. b.append(4) a ni ham o‘zgartiradi',
        narration: 'b orqali 4 qo‘shilganda umumiy ro‘yxat [1, 2, 3, 4] ga aylanadi. print(a) esa [1, 2, 3, 4] chiqaradi.',
        activeLineIndex: 3,
        variables: [{ name: 'a', value: '[1, 2, 3, 4]', changed: true }],
        consoleOutput: ['[1, 2, 3, 4]'],
        visualNote: 'Javob: [1, 2, 3, 4]',
      },
    ],
    quizOptions: ['[1, 2, 3]', '[1, 2, 3, 4]', '[4]', 'Error'],
    quizCorrectIndex: 1,
    quizExplanation: 'b = a havola beradi, shuning uchun b ga qo‘shilgan 4 a da ham ko‘rinadi.',
    blankPrompt: 'Agar a o‘zgarmasligi kerak bo‘lsa, nusxa olish uchun qaysi metod ishlatiladi?',
    blankTemplate: `a = [1, 2, 3]
b = a.___BLANK___()
b.append(4)  # a [1, 2, 3] ligicha qoladi`,
    blankOptions: ['copy', 'link', 'ref', 'join'],
    blankAnswer: 'copy',
    blankExplanation: 'a.copy() xotirada mustaqil yangi nusxa yaratadi.',
    orderPrompt: 'Havola kodini tartiblang:',
    writePrompt: '`a` ro‘yxatidan mustaqil nusxa olib, nusxaga `x` qo‘shib qaytaruvchi (asl `a` o‘zgarmasin) funksiya yozing.',
    writeStarter: `def nusxa_qosh(a, x):
    pass

orig = [1, 2, 3]
print(nusxa_qosh(orig, 4), orig)`,
    writeTests: [{ input: '[1,2,3], 4', expectedOutput: '[1, 2, 3, 4] [1, 2, 3]' }],
    writeHint: 'b = a.copy(); b.append(x); return b',
  }),

  buildProblem({
    id: 'pdf2-test39',
    sourceLabel: '2-PDF · Test 39',
    pdfGroup: 'pdf2',
    title: '3 / 2 (float) va 3 // 2 (int) turlari',
    topic: 'Asoslar va Operatorlar',
    difficulty: 'oson',
    statement: 'type(3 / 2) == float va type(3 // 2) == int tekshiruvlari nima chiqaradi?',
    code: `print(type(3 / 2) == float)
print(type(3 // 2) == int)`,
    expectedAnswer: 'True / True',
    vocab: [
      { term: '/', meaning: 'Haqiqiy bo‘lish — doim float qaytaradi' },
      { term: '//', meaning: 'Butun bo‘lish — int qaytaradi' },
    ],
    strategySteps: ['3 / 2 = 1.5 (float) → True.', '3 // 2 = 1 (int) → True.'],
    commonMistakes: ['4 / 2 kabi qoldiqsiz bo‘linsa ham / operatori float (2.0) qaytarishini unutish.'],
    scenes: [
      {
        title: '1. / va // turlari',
        narration: 'Oddiy bo‘lish 3 / 2 natijasi 1.5 ya’ni float beradi. Butun bo‘lish 3 // 2 esa 1 ya’ni int beradi. Ikkala tekshiruv ham True chiqaradi.',
        activeLineIndex: 1,
        variables: [
          { name: '3 / 2', value: '1.5 (float)', changed: true },
          { name: '3 // 2', value: '1 (int)', changed: true },
        ],
        consoleOutput: ['True', 'True'],
        visualNote: 'Javob: True / True',
      },
    ],
    quizOptions: ['False / True', 'True / True', 'False / False', 'True / False'],
    quizCorrectIndex: 1,
    quizExplanation: '3 / 2 float, 3 // 2 esa int → True / True.',
    blankPrompt: 'Butun son qaytaruvchi bo‘lish operatorini qo‘ying:',
    blankTemplate: `print(type(3 / 2) == float)
print(type(3 ___BLANK___ 2) == int)`,
    blankOptions: ['//', '/', '%', '*'],
    blankAnswer: '//',
    blankExplanation: '// butun bo‘lish int qaytaradi.',
    orderPrompt: 'Kod qatorlarini tartiblang:',
    writePrompt: 'Ikkita sonning `/` va `//` natijalarini `(haqiqiy, butun)` kortej sifatida qaytaruvchi funksiya yozing.',
    writeStarter: `def bolish_turlari(a, b):
    pass

print(bolish_turlari(3, 2))`,
    writeTests: [{ input: '3, 2', expectedOutput: '(1.5, 1)' }],
    writeHint: 'return (a / b, a // b)',
  }),

  buildProblem({
    id: 'pdf2-test42',
    sourceLabel: '2-PDF · Test 42',
    pdfGroup: 'pdf2',
    title: 'np.sort(a)[-3:] bilan eng katta 3 ta element',
    topic: 'NumPy va Pandas',
    difficulty: 'oson',
    statement: 'Saralangan massivdan [-3:] kesimi nima qaytaradi?',
    code: `import numpy as np
a = np.array([3, 1, 4, 1, 5, 9, 2, 6])
print(np.sort(a)[-3:])`,
    expectedAnswer: '[5 6 9]',
    vocab: [{ term: '[-3:]', meaning: 'Oxirgi 3 ta elementni olish' }],
    strategySteps: ['np.sort(a) o‘sish tartibida: [1, 1, 2, 3, 4, 5, 6, 9].', 'Oxirgi 3 tasi [-3:]: [5 6 9].'],
    commonMistakes: ['Teskari [9 6 5] tartibda chiqadi deb o‘ylash.'],
    scenes: [
      {
        title: '1. O‘sish tartibida saralash',
        narration: 'np.sort(a) massivni o‘sish tartibiga keltiradi: 1, 1, 2, 3, 4, 5, 6, 9.',
        activeLineIndex: 2,
        variables: [{ name: 'sorted', value: '[1, 1, 2, 3, 4, 5, 6, 9]', changed: true }],
        consoleOutput: [],
        visualNote: 'O‘sish tartibi hosil bo‘ldi',
      },
      {
        title: '2. Oxirgi 3 ta element [-3:]',
        narration: '[-3:] kesimi oxirgi uchta elementni oladi: 5, 6 va 9.',
        activeLineIndex: 2,
        variables: [{ name: '[-3:]', value: '[5 6 9]', changed: true }],
        consoleOutput: ['[5 6 9]'],
        visualNote: 'Javob: [5 6 9]',
      },
    ],
    quizOptions: ['[5 6 9]', '[9 6 5]', '[1 1 2]', '[6 9 5]'],
    quizCorrectIndex: 0,
    quizExplanation: 'Saralangan massiv oxiridagi 3 ta son: [5 6 9].',
    blankPrompt: 'Oxirgi 3 ta elementni kesib olish indeksini tanlang:',
    blankTemplate: `a = np.array([3, 1, 4, 1, 5, 9, 2, 6])
print(np.sort(a)[___BLANK___])`,
    blankOptions: ['-3:', ':3', ':-3', '-3'],
    blankAnswer: '-3:',
    blankExplanation: '[-3:] oxiridan 3-elementdan oxirigacha kesadi.',
    orderPrompt: 'np.sort kodini tartiblang:',
    writePrompt: 'Ro‘yxatdagi eng katta `k` ta elementni o‘sish tartibida qaytaruvchi `top_k(nums, k)` funksiyasini yozing.',
    writeStarter: `def top_k(nums, k):
    pass

print(top_k([3, 1, 4, 1, 5, 9, 2, 6], 3))`,
    writeTests: [{ input: 'k = 3', expectedOutput: '[5, 6, 9]' }],
    writeHint: 'return sorted(nums)[-k:]',
  }),

  buildProblem({
    id: 'pdf2-test45',
    sourceLabel: '2-PDF · Test 45',
    pdfGroup: 'pdf2',
    title: 'safe_div(10, 2) va try/except/finally tartibi',
    topic: 'Xatolar va Try/Finally',
    difficulty: 'orta',
    statement: 'safe_div(10, 2) chaqirilganda chop etish tartibi qanday bo‘ladi?',
    code: `def safe_div(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return None
    finally:
        print("called")

print(safe_div(10, 2))`,
    expectedAnswer: 'called / 5.0',
    vocab: [{ term: 'ZeroDivisionError', meaning: 'Nolga bo‘lish xatosi' }],
    strategySteps: ['10 / 2 = 5.0 xatosiz hisoblanadi.', 'Return dan oldin finally ishlaydi → "called".', 'Keyin print(5.0) chiqadi.'],
    commonMistakes: ['Avval 5.0, keyin called chiqadi deb o‘ylash.'],
    scenes: [
      {
        title: '1. try ichida 10 / 2 = 5.0',
        narration: '10 ni 2 ga bo‘lishda xato yo‘q, natija 5.0 qaytishga tayyor. except bloki ishlamaydi.',
        activeLineIndex: 2,
        variables: [{ name: 'a / b', value: '5.0', changed: true }],
        consoleOutput: [],
        visualNote: '5.0 qaytishga tayyor',
      },
      {
        title: '2. finally avval chop etadi',
        narration: 'Funksiya qiymatni qaytarishidan oldin finally bloki "called" ni chiqaradi, keyin tashqi print 5.0 ni chop etadi.',
        activeLineIndex: 8,
        variables: [{ name: 'natija', value: '5.0' }],
        consoleOutput: ['called', '5.0'],
        visualNote: 'Javob: called / 5.0',
      },
    ],
    quizOptions: ['5.0', 'called / 5.0', 'called / None', 'None'],
    quizCorrectIndex: 1,
    quizExplanation: 'finally har doim qaytishdan oldin "called" ni chiqaradi, so‘ng 5.0.',
    blankPrompt: 'Nolga bo‘lganda ushlanadigan xato klassini tanlang:',
    blankTemplate: `    try:
        return a / b
    except ___BLANK___:
        return None`,
    blankOptions: ['ZeroDivisionError', 'ValueError', 'IndexError', 'KeyError'],
    blankAnswer: 'ZeroDivisionError',
    blankExplanation: 'Nolga bo‘lish ZeroDivisionError chiqaradi.',
    orderPrompt: 'safe_div kodini tartiblang:',
    writePrompt: 'Nolga bo‘linganda `0` qaytaradigan, aks holda `a / b` qaytaradigan `xavfsiz_bol(a, b)` funksiyasini yozing.',
    writeStarter: `def xavfsiz_bol(a, b):
    pass

print(xavfsiz_bol(10, 0))`,
    writeTests: [
      { input: '10, 0', expectedOutput: '0' },
      { input: '10, 2', expectedOutput: '5.0' },
    ],
    writeHint: 'try: return a / b except ZeroDivisionError: return 0',
  }),

  buildProblem({
    id: 'pdf2-test46',
    sourceLabel: '2-PDF · Test 46',
    pdfGroup: 'pdf2',
    title: 'Pandas .rank(ascending=False) reyting hisoblash',
    topic: 'NumPy va Pandas',
    difficulty: 'orta',
    statement: 'Kamayish tartibida reyting berganda 10 sonining o‘rni (rank) necha bo‘ladi?',
    code: `import pandas as pd
df = pd.DataFrame({"val": [10, 20, 30, 40, 50]})
df["rank"] = df["val"].rank(ascending=False)
print(int(df.loc[df["val"] == 10, "rank"].values[0]))`,
    expectedAnswer: '5',
    vocab: [{ term: 'rank(ascending=False)', meaning: 'Eng katta qiymatga 1-o‘rin berib tartiblash' }],
    strategySteps: ['ascending=False bo‘lganda: 50→1, 40→2, 30→3, 20→4, 10→5.', '10 ning o‘rni 5.'],
    commonMistakes: ['O‘sish tartibi (1-o‘rin) bilan adashtirish.'],
    scenes: [
      {
        title: '1. Kamayish tartibida o‘rin berish',
        narration: 'ascending=False katta sonlarga kichik (yuqori) reyting beradi: 50 — 1-o‘rin, 40 — 2-o‘rin, 30 — 3-o‘rin, 20 — 4-o‘rin, 10 — 5-o‘rin.',
        activeLineIndex: 2,
        variables: [{ name: 'rank(10)', value: '5', changed: true }],
        consoleOutput: ['5'],
        visualNote: '50→1, 40→2, 30→3, 20→4, 10→5',
      },
    ],
    quizOptions: ['1', '3', '5', '2'],
    quizCorrectIndex: 2,
    quizExplanation: 'Eng katta 50 ga 1-o‘rin berilsa, eng kichik 10 ga 5-o‘rin tegadi.',
    blankPrompt: 'Eng katta qiymat 1-o‘rinni olishi uchun parametrni kiriting:',
    blankTemplate: `df["rank"] = df["val"].rank(___BLANK___)`,
    blankOptions: ['ascending=False', 'ascending=True', 'reverse=False', 'top=True'],
    blankAnswer: 'ascending=False',
    blankExplanation: 'ascending=False eng katta qiymatga 1-o‘rinni beradi.',
    orderPrompt: 'Pandas rank kodini tartiblang:',
    writePrompt: 'Unikal sonlar ro‘yxatida berilgan `x` soni kattaligi bo‘yicha nechanchi o‘rinda (1 dan boshlab) turishini topuvchi `reyting(nums, x)` funksiyasini yozing.',
    writeStarter: `def reyting(nums, x):
    pass

print(reyting([10, 20, 30, 40, 50], 10))`,
    writeTests: [{ input: '[10,20,30,40,50], 10', expectedOutput: '5' }],
    writeHint: 'return sorted(nums, reverse=True).index(x) + 1',
  }),

  buildProblem({
    id: 'pdf2-test48',
    sourceLabel: '2-PDF · Test 48',
    pdfGroup: 'pdf2',
    title: 'Darajalar generatori powers_of(3)',
    topic: 'Generatorlar va Yopilmalar',
    difficulty: 'orta',
    statement: '3 ning dastlabki 5 ta darajasi (0 dan 4 gacha) yig‘indisi nechaga teng?',
    code: `def powers_of(base):
    exp = 0
    while True:
        yield base ** exp
        exp += 1

gen = powers_of(3)
result = [next(gen) for _ in range(5)]
print(sum(result))`,
    expectedAnswer: '121',
    vocab: [{ term: 'base ** exp', meaning: '3⁰, 3¹, 3², 3³, 3⁴ darajalar ketma-ketligi' }],
    strategySteps: ['3⁰=1, 3¹=3, 3²=9, 3³=27, 3⁴=81.', 'Yig‘indi: 1 + 3 + 9 + 27 + 81 = 121.'],
    commonMistakes: ['3⁰ = 1 ni unutib 3¹ dan boshlash.'],
    scenes: [
      {
        title: '1. 5 ta darajani generatsiya qilish',
        narration: 'exp = 0 dan boshlanadi: 3⁰=1, 3¹=3, 3²=9, 3³=27, 3⁴=81.',
        activeLineIndex: 7,
        variables: [{ name: 'result', value: '[1, 3, 9, 27, 81]', changed: true }],
        consoleOutput: [],
        visualNote: '1, 3, 9, 27, 81',
      },
      {
        title: '2. Yig‘indi: 121',
        narration: '1 + 3 + 9 + 27 + 81 = 121 chop etiladi.',
        activeLineIndex: 8,
        variables: [{ name: 'sum', value: '121', changed: true }],
        consoleOutput: ['121'],
        visualNote: 'Javob: 121',
      },
    ],
    quizOptions: ['40', '121', '243', '15'],
    quizCorrectIndex: 1,
    quizExplanation: '1 + 3 + 9 + 27 + 81 = 121.',
    blankPrompt: 'Keyingi qadamga o‘tish uchun exp ni 1 ga oshiring:',
    blankTemplate: `    while True:
        yield base ** exp
        ___BLANK___`,
    blankOptions: ['exp += 1', 'exp *= 2', 'exp = 1', 'base += 1'],
    blankAnswer: 'exp += 1',
    blankExplanation: 'Har safar daraja ko‘rsatkichi 1 ga oshib boradi.',
    orderPrompt: 'powers_of kodini tartiblang:',
    writePrompt: '`base` ning 0 dan `k-1` gacha darajalari yig‘indisini qaytaruvchi `daraja_yig(base, k)` funksiyasini yozing.',
    writeStarter: `def daraja_yig(base, k):
    pass

print(daraja_yig(3, 5))`,
    writeTests: [{ input: '3, 5', expectedOutput: '121' }],
    writeHint: 'return sum(base ** i for i in range(k))',
  }),

  buildProblem({
    id: 'pdf2-test49',
    sourceLabel: '2-PDF · Test 49',
    pdfGroup: 'pdf2',
    title: 'Pandas pd.merge(..., how="inner") birlashtirish',
    topic: 'NumPy va Pandas',
    difficulty: 'orta',
    statement: 'Ikkita jadvalni id bo‘yicha inner merge qilganda nechta qator qoladi?',
    code: `import pandas as pd
df1 = pd.DataFrame({"id": [1, 2, 3], "val": [10, 20, 30]})
df2 = pd.DataFrame({"id": [2, 3, 4], "val": [200, 300, 400]})
merged = pd.merge(df1, df2, on="id", how="inner")
print(len(merged))`,
    expectedAnswer: '2',
    vocab: [{ term: 'how="inner"', meaning: 'Faqat ikkala jadvalda ham mavjud kalitlarni qoldirish' }],
    strategySteps: ['df1 id lari: {1, 2, 3}.', 'df2 id lari: {2, 3, 4}.', 'Umumiy id lar: {2, 3} → 2 ta qator.'],
    commonMistakes: ['outer join (4 ta qator) bilan aralashtirish.'],
    scenes: [
      {
        title: '1. Umumiy kalitlarni topish',
        narration: 'df1 da 1, 2, 3 bor; df2 da 2, 3, 4 bor. inner join faqat ikkalasida ham mavjud bo‘lgan id=2 va id=3 qatorlarini oladi.',
        activeLineIndex: 3,
        variables: [{ name: 'umumiy_id', value: '[2, 3]', changed: true }],
        consoleOutput: [],
        visualNote: '{1,2,3} ∩ {2,3,4} = {2,3}',
      },
      {
        title: '2. Qatorlar soni: 2',
        narration: 'len(merged) bizga 2 natijasini beradi.',
        activeLineIndex: 4,
        variables: [{ name: 'len(merged)', value: '2', changed: true }],
        consoleOutput: ['2'],
        visualNote: 'Javob: 2',
      },
    ],
    quizOptions: ['4', '3', '2', '1'],
    quizCorrectIndex: 2,
    quizExplanation: 'Faqat id 2 va 3 ikkala jadvalda bor → 2 ta qator.',
    blankPrompt: 'Faqat umumiy id larni qoldiradigan birlashtirish turini tanlang:',
    blankTemplate: `merged = pd.merge(df1, df2, on="id", how=___BLANK___)`,
    blankOptions: ['"inner"', '"outer"', '"left"', '"right"'],
    blankAnswer: '"inner"',
    blankExplanation: 'how="inner" faqat ikkala jadvaldagi mos kalitlarni birlashtiradi.',
    orderPrompt: 'Pandas merge kodini tartiblang:',
    writePrompt: 'Ikkita ro‘yxatdagi umumiy elementlar sonini topuvchi `ichki_kesishma(a, b)` funksiyasini yozing.',
    writeStarter: `def ichki_kesishma(a, b):
    pass

print(ichki_kesishma([1, 2, 3], [2, 3, 4]))`,
    writeTests: [{ input: '[1,2,3], [2,3,4]', expectedOutput: '2' }],
    writeHint: 'return len(set(a) & set(b))',
  }),
];
