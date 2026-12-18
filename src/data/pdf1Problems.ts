import { PythonProblem } from '../types';
import { buildProblem } from './problemBuilder';

export const PDF1_PROBLEMS: PythonProblem[] = [
  buildProblem({
    id: 'pdf1-kod1',
    sourceLabel: '1-PDF · 5-bo‘lim · Kod 1',
    pdfGroup: 'pdf1',
    title: 'Teskari saralash va indeks yig‘indisi',
    topic: 'Ro‘yxatlar',
    difficulty: 'oson',
    statement: 'Quyidagi Python kodi bajarilganda ekranga qanday natija chiqadi?',
    code: `nums = [4, 7, 1, 9]
nums.sort(reverse=True)
print(nums[1] + nums[-1])`,
    expectedAnswer: '8',
    vocab: [
      { term: 'sort()', meaning: 'Ro‘yxatni o‘z joyida saralaydi' },
      { term: 'reverse=True', meaning: 'Kamayish (teskari) tartibida saralash' },
      { term: 'nums[-1]', meaning: 'Ro‘yxatning eng oxirgi elementi' },
    ],
    strategySteps: [
      '1-qadam: Dastlabki ro‘yxat [4, 7, 1, 9] ni eslab qoling.',
      '2-qadam: sort(reverse=True) ro‘yxatni katta sondan kichik songa qarab tartiblaydi: [9, 7, 4, 1].',
      '3-qadam: Indeks 0 dan boshlanadi, shuning uchun nums[1] = 7, nums[-1] (oxirgi element) = 1.',
      '4-qadam: 7 + 1 = 8 chop etiladi.',
    ],
    commonMistakes: [
      'nums[1] ni birinchi element deb o‘ylash (Python da indeks 0 dan boshlanadi!).',
      'reverse=True ni unutib o‘sish tartibida saralab qo‘yish.',
    ],
    scenes: [
      {
        title: '1. Ro‘yxatni xotirada yaratish',
        narration: 'Keling, 1-PDF dagi birinchi Python masalasini ko‘ramiz. Birinchi qatorda to‘rtta sondan iborat nums ro‘yxati yaratiladi: 4, 7, 1 va 9.',
        activeLineIndex: 0,
        variables: [{ name: 'nums', value: '[4, 7, 1, 9]', changed: true }],
        consoleOutput: [],
        visualNote: 'Ro‘yxat indekslari: 0→4, 1→7, 2→1, 3→9',
      },
      {
        title: '2. Kamayish tartibida saralash',
        narration: 'Ikkinchi qatorda nums nuqta sort reverse teng True buyrug‘i bajariladi. Bu ro‘yxatni eng kattadan eng kichikka qarab o‘z joyida qayta tartiblaydi.',
        activeLineIndex: 1,
        variables: [{ name: 'nums', value: '[9, 7, 4, 1]', changed: true }],
        consoleOutput: [],
        visualNote: 'reverse=True → [9, 7, 4, 1] tartibi hosil bo‘ldi',
      },
      {
        title: '3. Indekslar orqali elementlarni olish',
        narration: 'Endi uchinchi qatorga qaraymiz. nums 1 — bu ikkinchi element, ya’ni 7. nums minus 1 esa eng oxirgi element, ya’ni 1.',
        activeLineIndex: 2,
        variables: [
          { name: 'nums', value: '[9, 7, 4, 1]' },
          { name: 'nums[1]', value: '7', changed: true },
          { name: 'nums[-1]', value: '1', changed: true },
        ],
        consoleOutput: [],
        visualNote: 'nums[1] = 7  va  nums[-1] = 1',
      },
      {
        title: '4. Yig‘indi va yakuniy natija',
        narration: '7 ga 1 ni qo‘shamiz, natija 8 ga teng. print funksiyasi ekranga 8 sonini chop etadi.',
        activeLineIndex: 2,
        variables: [
          { name: 'nums', value: '[9, 7, 4, 1]' },
          { name: 'natija', value: '8', changed: true },
        ],
        consoleOutput: ['8'],
        visualNote: '7 + 1 = 8 → Javob: 8',
      },
    ],
    quizOptions: ['8', '10', '16', '11'],
    quizCorrectIndex: 0,
    quizExplanation: 'Kamayish tartibida [9, 7, 4, 1] hosil bo‘ladi. nums[1] = 7 va nums[-1] = 1, yig‘indi 8.',
    blankPrompt: 'Ro‘yxatni kamayish tartibida saralash uchun sort() ichidagi parametrni to‘ldiring:',
    blankTemplate: `nums = [4, 7, 1, 9]
nums.sort(___BLANK___)
print(nums[1] + nums[-1])`,
    blankOptions: ['reverse=True', 'reverse=False', 'desc=True', 'order=-1'],
    blankAnswer: 'reverse=True',
    blankExplanation: 'Python sort() metodida teskari (kamayish) tartibi reverse=True parametri bilan beriladi.',
    orderPrompt: 'Kod qatorlarini to‘g‘ri bajarilish tartibida joylashtiring:',
    orderDistractor: 'nums.reverse()',
    writePrompt: 'Berilgan ro‘yxatni kamayish tartibida saralab, 2-eng katta va eng kichik element yig‘indisini qaytaruvchi `top_yigindi(nums)` funksiyasini yozing.',
    writeStarter: `def top_yigindi(nums):
    # Ro'yxatni kamayish tartibida saralang
    pass

print(top_yigindi([4, 7, 1, 9]))`,
    writeTests: [
      { input: 'nums = [4, 7, 1, 9]', expectedOutput: '8' },
      { input: 'nums = [10, 2, 5, 8]', expectedOutput: '10' },
    ],
    writeHint: 'nums.sort(reverse=True) yozing va return nums[1] + nums[-1] qaytaring.',
  }),

  buildProblem({
    id: 'pdf1-kod2',
    sourceLabel: '1-PDF · 5-bo‘lim · Kod 2',
    pdfGroup: 'pdf1',
    title: 'Satr kesimi (slicing) va upper()',
    topic: 'Satrlar',
    difficulty: 'oson',
    statement: 'Quyidagi satr amallaridan so‘ng ekranga qanday matn chiqadi?',
    code: `s = "artificial"
print(s[2:6].upper() + str(len(s)))`,
    expectedAnswer: 'TIFI10',
    vocab: [
      { term: 's[2:6]', meaning: '2-indeksdan 5-indeksgacha (6 kirmaydi!) kesib olish' },
      { term: '.upper()', meaning: 'Harflarni bosh harfga o‘tkazish' },
      { term: 'len(s)', meaning: 'Satrdagi belgilar soni' },
    ],
    strategySteps: [
      '"artificial" so‘zining indekslarini yozib chiqing: 0:a, 1:r, 2:t, 3:i, 4:f, 5:i, 6:c, 7:i, 8:a, 9:l.',
      's[2:6] faqat 2, 3, 4, 5-indekslarni oladi: "tifi".',
      '.upper() uni "TIFI" ga aylantiradi.',
      'len(s) = 10, str(10) = "10". Ulash natijasi: "TIFI10".',
    ],
    commonMistakes: [
      '6-indeksdagi "c" harfini ham qo‘shib yuborish (Python kesimida o‘ng chegara kirmaydi!).',
      'str() funksiyasisiz satrga son qo‘shish mumkin deb o‘ylash.',
    ],
    scenes: [
      {
        title: '1. Satrni indekslarga ajratish',
        narration: 's o‘zgaruvchisiga "artificial" so‘zi berildi. Bu so‘zda jami 10 ta harf bor, indekslari 0 dan 9 gacha.',
        activeLineIndex: 0,
        variables: [
          { name: 's', value: '"artificial"', changed: true },
          { name: 'len(s)', value: '10', changed: true },
        ],
        consoleOutput: [],
        visualNote: '0:a 1:r [2:t 3:i 4:f 5:i] 6:c 7:i 8:a 9:l',
      },
      {
        title: '2. s[2:6] kesimini olish',
        narration: 's 2 dan 6 gacha kesimi 2-indeksdan boshlab 5-indeksgacha bo‘lgan harflarni oladi. 6-indeks kirmaydi! Shuning uchun "tifi" ajralib chiqadi.',
        activeLineIndex: 1,
        variables: [
          { name: 's[2:6]', value: '"tifi"', changed: true },
        ],
        consoleOutput: [],
        visualNote: 's[2:6] → t, i, f, i → "tifi"',
      },
      {
        title: '3. Katta harfga o‘tkazish va uzunlikni ulash',
        narration: 'upper metodi "tifi" ni "TIFI" ga aylantiradi. str len s esa 10 sonini "10" matniga o‘giradi va plyus belgisi ularni birlashtiradi.',
        activeLineIndex: 1,
        variables: [
          { name: 's[2:6].upper()', value: '"TIFI"', changed: true },
          { name: 'str(len(s))', value: '"10"', changed: true },
        ],
        consoleOutput: ['TIFI10'],
        visualNote: '"TIFI" + "10" = "TIFI10"',
      },
    ],
    quizOptions: ['TIFI10', 'RTIF10', 'TIFI9', 'TIFIAL10'],
    quizCorrectIndex: 0,
    quizExplanation: 's[2:6] = "tifi", upper() = "TIFI", len(s) = 10. Natija: TIFI10.',
    blankPrompt: 'Satrning 2-dan 5-indeksgacha bo‘lgan qismini katta harfda olish uchun bo‘sh joyni to‘ldiring:',
    blankTemplate: `s = "artificial"
print(s[___BLANK___].upper() + str(len(s)))`,
    blankOptions: ['2:6', '2:5', '1:6', '3:7'],
    blankAnswer: '2:6',
    blankExplanation: '2, 3, 4, 5-indekslarni olish uchun o‘ng chegara 6 bo‘lishi kerak: s[2:6].',
    orderPrompt: 'Satrni qayta ishlash kodini to‘g‘ri tartibda yig‘ing:',
    writePrompt: 'Istalgan `s` satrining 1-dan 4-indeksgacha bo‘lgan qismini katta harfga o‘tkazib, oxiriga satr uzunligini qo‘shuvchi `kesim_yasa(s)` funksiyasini yozing.',
    writeStarter: `def kesim_yasa(s):
    pass

print(kesim_yasa("python"))`,
    writeTests: [
      { input: 's = "python"', expectedOutput: 'YTH6' },
      { input: 's = "artificial"', expectedOutput: 'RTI10' },
    ],
    writeHint: 'return s[1:4].upper() + str(len(s))',
  }),

  buildProblem({
    id: 'pdf1-kod3',
    sourceLabel: '1-PDF · 5-bo‘lim · Kod 3',
    pdfGroup: 'pdf1',
    title: 'Rekursiv ikki qadamli ko‘paytma',
    topic: 'Rekursiya',
    difficulty: 'orta',
    statement: 'Quyidagi rekursiv funksiyaning natijasi nima bo‘ladi?',
    code: `def f(n):
    if n <= 1:
        return 1
    return n * f(n - 2)

print(f(7))`,
    expectedAnswer: '105',
    vocab: [
      { term: 'Rekursiya', meaning: 'Funksiyaning o‘zini o‘zi chaqirishi' },
      { term: 'Base case', meaning: 'To‘xtash sharti (n <= 1)' },
      { term: 'f(n - 2)', meaning: 'Har qadamda n ni 2 ga kamaytirish' },
    ],
    strategySteps: [
      'f(7) → 7 * f(5) ga tayanadi.',
      'f(5) → 5 * f(3), f(3) → 3 * f(1).',
      'n = 1 bo‘lganda if n <= 1 sharti bajarilib, 1 qaytadi.',
      'Orqaga hisoblaymiz: 7 × 5 × 3 × 1 = 105.',
    ],
    commonMistakes: [
      '7 faktorial (5040) bilan adashtirib yuborish — bu yerda n - 1 emas, n - 2 chaqirilgan!',
    ],
    scenes: [
      {
        title: '1. Funksiya chaqiruvi f(7)',
        narration: 'f funksiyasi 7 soni bilan chaqirildi. 7 soni 1 dan katta, shuning uchun funksiya 7 ko‘paytiruv f 5 ni hisoblashga kirishadi.',
        activeLineIndex: 3,
        variables: [{ name: 'n', value: '7', changed: true }, { name: 'chaqiruv', value: '7 * f(5)', changed: true }],
        consoleOutput: [],
        visualNote: 'f(7) = 7 × f(5)',
      },
      {
        title: '2. Zanjir davom etadi: f(5) va f(3)',
        narration: 'f(5) o‘z navbatida 5 ko‘paytiruv f(3) ni, f(3) esa 3 ko‘paytiruv f(1) ni chaqiradi. E’tibor bering, har safar 2 ga kamaymoqda.',
        activeLineIndex: 3,
        variables: [
          { name: 'stek', value: '7 * 5 * 3 * f(1)', changed: true },
        ],
        consoleOutput: [],
        visualNote: 'f(7) → 7 × f(5) → 7 × 5 × f(3) → 7 × 5 × 3 × f(1)',
      },
      {
        title: '3. To‘xtash sharti (n <= 1)',
        narration: 'n = 1 bo‘lganda if n kichik yoki teng 1 sharti rost bo‘ladi va funksiya 1 qiymatini qaytaradi. Rekursiya to‘xtaydi.',
        activeLineIndex: 2,
        variables: [{ name: 'n', value: '1' }, { name: 'f(1)', value: '1', changed: true }],
        consoleOutput: [],
        visualNote: 'Asosiy holat (base case): f(1) = 1',
      },
      {
        title: '4. Qayta ko‘paytirish va natija',
        narration: 'Endi zanjir orqaga yig‘iladi: 3 ko‘paytiruv 1 = 3, 5 ko‘paytiruv 3 = 15, va 7 ko‘paytiruv 15 = 105. Ekranga 105 chiqadi.',
        activeLineIndex: 5,
        variables: [{ name: 'f(7)', value: '105', changed: true }],
        consoleOutput: ['105'],
        visualNote: '7 × 5 × 3 × 1 = 105',
      },
    ],
    quizOptions: ['5040', '105', '35', '21'],
    quizCorrectIndex: 1,
    quizExplanation: 'f(7) = 7 * 5 * 3 * 1 = 105 (toq sonlar ko‘paytmasi, ya’ni juft faktorial).',
    blankPrompt: 'Toq sonlarni ikki qadam pastga ko‘paytiruvchi rekursiyaning qaytish qatorini to‘ldiring:',
    blankTemplate: `def f(n):
    if n <= 1:
        return 1
    return ___BLANK___`,
    blankOptions: ['n * f(n - 2)', 'n * f(n - 1)', 'n + f(n - 2)', 'f(n - 2)'],
    blankAnswer: 'n * f(n - 2)',
    blankExplanation: 'Har qadamda n ni 2 ga kamaytirib ko‘paytirish uchun n * f(n - 2) yoziladi.',
    orderPrompt: 'Rekursiv funksiya qatorlarini to‘g‘ri tartiblang:',
    writePrompt: 'Berilgan musbat `n` uchun `n * (n-2) * (n-4) * ...` qiymatini hisoblaydigan `ikki_qadam(n)` funksiyasini yozing.',
    writeStarter: `def ikki_qadam(n):
    pass

print(ikki_qadam(7))`,
    writeTests: [
      { input: 'n = 7', expectedOutput: '105' },
      { input: 'n = 6', expectedOutput: '48' },
    ],
    writeHint: 'if n <= 1: return 1; aks holda return n * ikki_qadam(n - 2)',
  }),

  buildProblem({
    id: 'pdf1-kod4',
    sourceLabel: '1-PDF · 5-bo‘lim · Kod 4',
    pdfGroup: 'pdf1',
    title: 'NumPy 2D massivda axis=0 bo‘yicha yig‘indi',
    topic: 'NumPy va Pandas',
    difficulty: 'orta',
    statement: 'Ushbu NumPy kodi ekranga qanday massiv chop etadi?',
    code: `import numpy as np
a = np.array([[1, 2, 3], [4, 5, 6]])
print(a.sum(axis=0))`,
    expectedAnswer: '[5 7 9]',
    vocab: [
      { term: 'axis=0', meaning: 'Ustunlar bo‘ylab (yuqoridan pastga) yig‘ish' },
      { term: 'axis=1', meaning: 'Qatorlar bo‘ylab (chapdan o‘ngga) yig‘ish' },
    ],
    strategySteps: [
      '2×3 o‘lchamli matritsani tasavvur qiling: 1-qator [1, 2, 3], 2-qator [4, 5, 6].',
      'axis=0 ustunlar bo‘ylab tushadi (0-o‘q — qatorlar indeksi o‘zgaradi).',
      'Har bir ustunni qo‘shing: 1+4=5, 2+5=7, 3+6=9.',
    ],
    commonMistakes: [
      'axis=0 ni qatorlar yig‘indisi [6, 15] bilan almashtirib qo‘yish.',
    ],
    scenes: [
      {
        title: '1. 2×3 matritsa tuzilishi',
        narration: 'a massivi ikki qator va uch ustundan iborat jadval ko‘rinishida yaratiladi: birinchi qator 1, 2, 3 va ikkinchi qator 4, 5, 6.',
        activeLineIndex: 1,
        variables: [{ name: 'a.shape', value: '(2, 3)', changed: true }],
        consoleOutput: [],
        visualNote: '[[1, 2, 3],\n [4, 5, 6]]',
      },
      {
        title: '2. axis=0 nima degani?',
        narration: 'axis teng 0 degani — yuqoridan pastga, ya’ni har bir ustunni alohida qo‘shib chiqish degani. 1-ustun 1 va 4, 2-ustun 2 va 5, 3-ustun 3 va 6.',
        activeLineIndex: 2,
        variables: [
          { name: '1-ustun', value: '1 + 4 = 5', changed: true },
          { name: '2-ustun', value: '2 + 5 = 7', changed: true },
          { name: '3-ustun', value: '3 + 6 = 9', changed: true },
        ],
        consoleOutput: [],
        visualNote: 'Ustunlar yig‘indisi: [1+4, 2+5, 3+6]',
      },
      {
        title: '3. Natija chop etilishi',
        narration: 'Natijada 3 ta sondan iborat yangi massiv hosil bo‘ladi: 5, 7, 9. NumPy massivni vergulsiz [5 7 9] ko‘rinishida chiqaradi.',
        activeLineIndex: 2,
        variables: [{ name: 'natija', value: '[5 7 9]', changed: true }],
        consoleOutput: ['[5 7 9]'],
        visualNote: 'Javob: [5 7 9]',
      },
    ],
    quizOptions: ['[6 15]', '[5 7 9]', '21', '[[1 2 3] [4 5 6]]'],
    quizCorrectIndex: 1,
    quizExplanation: 'axis=0 ustunlar bo‘ylab qo‘shadi: [1+4, 2+5, 3+6] = [5 7 9].',
    blankPrompt: 'Matritsani ustunlar bo‘ylab qo‘shish uchun sum() parametrini kiriting:',
    blankTemplate: `import numpy as np
a = np.array([[1, 2, 3], [4, 5, 6]])
print(a.sum(___BLANK___))`,
    blankOptions: ['axis=0', 'axis=1', 'axis=-1', 'dim=1'],
    blankAnswer: 'axis=0',
    blankExplanation: 'axis=0 ustunlar bo‘ylab, axis=1 esa qatorlar bo‘ylab yig‘indini hisoblaydi.',
    orderPrompt: 'NumPy ustun yig‘indisi kodini tartiblang:',
    writePrompt: '2 o‘lchamli ro‘yxat (`matrix`) ning har bir ustuni yig‘indisini ro‘yxat sifatida qaytaruvchi `ustun_yigindi(matrix)` funksiyasini sof Python da yozing.',
    writeStarter: `def ustun_yigindi(matrix):
    # Masalan: [[1, 2, 3], [4, 5, 6]] -> [5, 7, 9]
    pass

print(ustun_yigindi([[1, 2, 3], [4, 5, 6]]))`,
    writeTests: [
      { input: '[[1, 2, 3], [4, 5, 6]]', expectedOutput: '[5, 7, 9]' },
      { input: '[[2, 4], [6, 8]]', expectedOutput: '[8, 12]' },
    ],
    writeHint: '[sum(col) for col in zip(*matrix)] yoki ikki qavatli sikl ishlating.',
  }),

  buildProblem({
    id: 'pdf1-kod5',
    sourceLabel: '1-PDF · 5-bo‘lim · Kod 5',
    pdfGroup: 'pdf1',
    title: 'Lug‘atda .get() va qiymatlar yig‘indisi',
    topic: 'Lug‘atlar',
    difficulty: 'oson',
    statement: 'Quyidagi lug‘at (dict) bilan bog‘liq kodning chiqishi nima?',
    code: `d = {"a": 1, "b": 2}
d["c"] = d.get("a", 0) + d.get("z", 10)
print(sum(d.values()))`,
    expectedAnswer: '14',
    vocab: [
      { term: 'd.get(k, def)', meaning: 'Kalit bor bo‘lsa qiymatini, yo‘q bo‘lsa def ni qaytaradi' },
      { term: 'd.values()', meaning: 'Lug‘atdagi barcha qiymatlar ro‘yxati' },
    ],
    strategySteps: [
      'd.get("a", 0) → "a" kaliti bor, qiymati 1.',
      'd.get("z", 10) → "z" kaliti yo‘q, standart 10 qaytadi.',
      'd["c"] = 1 + 10 = 11 bo‘ladi.',
      'Lug‘at qiymatlari 1, 2, 11 — yig‘indisi 14.',
    ],
    commonMistakes: [
      'd.get("z", 10) "z" kalitini lug‘atga qo‘shib qo‘yadi deb o‘ylash (u faqat 10 qaytaradi, lug‘atga qo‘shmaydi!).',
    ],
    scenes: [
      {
        title: '1. Boshlang‘ich lug‘at',
        narration: 'd lug‘atida ikkita kalit bor: a ning qiymati 1, b ning qiymati 2.',
        activeLineIndex: 0,
        variables: [{ name: 'd', value: '{"a": 1, "b": 2}', changed: true }],
        consoleOutput: [],
        visualNote: 'd = {"a": 1, "b": 2}',
      },
      {
        title: '2. .get() metodi bilan xavfsiz o‘qish',
        narration: 'd.get("a", 0) bizga 1 ni beradi, chunki "a" kaliti mavjud. Lekin "z" kaliti yo‘q, shuning uchun d.get("z", 10) xato bermasdan 10 qaytaradi.',
        activeLineIndex: 1,
        variables: [
          { name: 'd.get("a", 0)', value: '1', changed: true },
          { name: 'd.get("z", 10)', value: '10', changed: true },
          { name: 'd["c"]', value: '11', changed: true },
        ],
        consoleOutput: [],
        visualNote: 'd["c"] = 1 + 10 = 11',
      },
      {
        title: '3. Barcha qiymatlar yig‘indisi',
        narration: 'Endi lug‘atda 1, 2 va 11 qiymatlari bor. sum d values ularning yig‘indisini hisoblaydi: 1 + 2 + 11 = 14.',
        activeLineIndex: 2,
        variables: [{ name: 'd', value: '{"a": 1, "b": 2, "c": 11}' }, { name: 'sum', value: '14', changed: true }],
        consoleOutput: ['14'],
        visualNote: '1 + 2 + 11 = 14',
      },
    ],
    quizOptions: ['3', '13', '14', '24'],
    quizCorrectIndex: 2,
    quizExplanation: 'd["c"] = 1 + 10 = 11. Qiymatlar yig‘indisi 1 + 2 + 11 = 14.',
    blankPrompt: 'Kalit topilmasa standart qiymat qaytaradigan metod nomini tanlang:',
    blankTemplate: `d = {"a": 1, "b": 2}
d["c"] = d.___BLANK___("a", 0) + d.___BLANK___("z", 10)
print(sum(d.values()))`,
    blankOptions: ['get', 'pop', 'find', 'fetch'],
    blankAnswer: 'get',
    blankExplanation: 'dict.get(kalit, standart) xavfsiz o‘qish uchun ishlatiladi.',
    orderPrompt: 'Lug‘at kodini to‘g‘ri tartiblang:',
    writePrompt: 'Berilgan `d` lug‘atida `k1` va `k2` kalitlarining qiymatlarini qo‘shib (yo‘q bo‘lsa 0 olib) yangi `"sum"` kalitiga yozuvchi funksiya tuzing.',
    writeStarter: `def lugat_qosh(d, k1, k2):
    pass

print(lugat_qosh({"a": 3, "b": 4}, "a", "x"))`,
    writeTests: [
      { input: '{"a": 3, "b": 4}, "a", "x"', expectedOutput: '10' },
    ],
    writeHint: 'd["sum"] = d.get(k1, 0) + d.get(k2, 0); return sum(d.values())',
  }),

  buildProblem({
    id: 'pdf1-kod6',
    sourceLabel: '1-PDF · 5-bo‘lim · Kod 6',
    pdfGroup: 'pdf1',
    title: 'Pandas DataFrame ni shart bo‘yicha filtrlash',
    topic: 'NumPy va Pandas',
    difficulty: 'orta',
    statement: 'Ushbu Pandas kodi bajarilganda qanday natija chop etiladi?',
    code: `import pandas as pd
df = pd.DataFrame({"x": [1, 2, 3, 4, 5, 6]})
print(df[df["x"] % 3 == 0]["x"].sum())`,
    expectedAnswer: '9',
    vocab: [
      { term: 'df["x"] % 3 == 0', meaning: '3 ga qoldiqsiz bo‘linadigan qatorlarni belgilash' },
      { term: '.sum()', meaning: 'Tanlangan ustun elementlari yig‘indisi' },
    ],
    strategySteps: [
      '"x" ustunidagi sonlar: 1, 2, 3, 4, 5, 6.',
      'df["x"] % 3 == 0 sharti faqat 3 ga bo‘linadiganlarni qoldiradi: 3 va 6.',
      'Ularning yig‘indisi: 3 + 6 = 9.',
    ],
    commonMistakes: [
      '3 ga bo‘linadiganlar sonini (2 ta) yig‘indi (9) bilan almashtirish.',
    ],
    scenes: [
      {
        title: '1. DataFrame jadvalini yaratish',
        narration: 'df jadvalida bitta "x" nomli ustun va 1 dan 6 gacha sonlar mavjud.',
        activeLineIndex: 1,
        variables: [{ name: 'df["x"]', value: '[1, 2, 3, 4, 5, 6]', changed: true }],
        consoleOutput: [],
        visualNote: 'Jadval: x = [1, 2, 3, 4, 5, 6]',
      },
      {
        title: '2. 3 ga bo‘linish shartini tekshirish',
        narration: 'df["x"] foiz 3 teng 0 mantiqiy niqob yaratadi: 3 va 6 sonlarida True, qolganlarida False bo‘ladi.',
        activeLineIndex: 2,
        variables: [{ name: 'filtrlangan', value: '[3, 6]', changed: true }],
        consoleOutput: [],
        visualNote: '1✗ 2✗ 3✓ 4✗ 5✗ 6✓ → [3, 6]',
      },
      {
        title: '3. Yig‘indini hisoblash',
        narration: 'Saralangan 3 va 6 qiymatlarining yig‘indisi sum funksiyasi orqali 9 ni beradi.',
        activeLineIndex: 2,
        variables: [{ name: 'sum', value: '9', changed: true }],
        consoleOutput: ['9'],
        visualNote: '3 + 6 = 9',
      },
    ],
    quizOptions: ['3', '6', '9', '21'],
    quizCorrectIndex: 2,
    quizExplanation: '3 ga qoldiqsiz bo‘linadigan sonlar 3 va 6, yig‘indisi 9.',
    blankPrompt: 'Faqat 3 ga qoldiqsiz bo‘linadigan qiymatlarni ajratish uchun shartni to‘ldiring:',
    blankTemplate: `import pandas as pd
df = pd.DataFrame({"x": [1, 2, 3, 4, 5, 6]})
print(df[df["x"] ___BLANK___ 0]["x"].sum())`,
    blankOptions: ['% 3 ==', '// 3 ==', '/ 3 ==', '% 2 =='],
    blankAnswer: '% 3 ==',
    blankExplanation: 'Qoldiqni tekshirish uchun % operatori ishlatiladi: x % 3 == 0.',
    orderPrompt: 'Pandas filtrlash kodini tartiblang:',
    writePrompt: 'Berilgan `nums` ro‘yxatidan `k` ga bo‘linadigan sonlar yig‘indisini qaytaruvchi `bolinuvchi_yigindi(nums, k)` funksiyasini yozing.',
    writeStarter: `def bolinuvchi_yigindi(nums, k):
    pass

print(bolinuvchi_yigindi([1, 2, 3, 4, 5, 6], 3))`,
    writeTests: [
      { input: '[1, 2, 3, 4, 5, 6], k=3', expectedOutput: '9' },
      { input: '[2, 4, 5, 10], k=5', expectedOutput: '15' },
    ],
    writeHint: 'return sum(x for x in nums if x % k == 0)',
  }),

  buildProblem({
    id: 'pdf1-kod7',
    sourceLabel: '1-PDF · 5-bo‘lim · Kod 7',
    pdfGroup: 'pdf1',
    title: 'Generator funksiyani ikki marta chaqirish',
    topic: 'Generatorlar va Yopilmalar',
    difficulty: 'qiyin',
    statement: 'Quyidagi generator kodining natijasi nima?',
    code: `def gen():
    for i in range(1, 4):
        yield i * i

print(sum(gen()) + max(gen()))`,
    expectedAnswer: '23',
    vocab: [
      { term: 'yield', meaning: 'Qiymatni bittadan qaytarib, holatni saqlab turadi' },
      { term: 'gen()', meaning: 'Har chaqirilganda yangi generator obyekti yaratadi' },
    ],
    strategySteps: [
      'range(1, 4) → 1, 2, 3 sonlarini beradi.',
      'gen() har chaqirilganda 1², 2², 3² ya’ni 1, 4, 9 qiymatlarini generatsiya qiladi.',
      'Birinchi chaqiruv sum(gen()) = 1 + 4 + 9 = 14.',
      'Ikkinchi chaqiruv gen() yana YANGI generator beradi: max(gen()) = 9.',
      '14 + 9 = 23.',
    ],
    commonMistakes: [
      'Generator tugab qoladi deb o‘ylash — bu yerda bitta obyekt emas, gen() funksiyasi ikki marta chaqirilyapti!',
    ],
    scenes: [
      {
        title: '1. Generator funksiyasi nima?',
        narration: 'gen funksiyasi ichida return emas, yield bor. range 1 dan 4 gacha — ya’ni 1, 2 va 3 sonlarining kvadratini bittadan chiqarib beradi: 1, 4, 9.',
        activeLineIndex: 2,
        variables: [{ name: 'qiymatlar', value: '1, 4, 9', changed: true }],
        consoleOutput: [],
        visualNote: 'i = 1→1, 2→4, 3→9',
      },
      {
        title: '2. Birinchi chaqiruv: sum(gen())',
        narration: 'sum ichida gen() birinchi marta chaqiriladi va 1 + 4 + 9 = 14 yig‘indisini hisoblaydi.',
        activeLineIndex: 4,
        variables: [{ name: 'sum(gen())', value: '14', changed: true }],
        consoleOutput: [],
        visualNote: '1-chaqiruv: 1 + 4 + 9 = 14',
      },
      {
        title: '3. Ikkinchi chaqiruv: max(gen())',
        narration: 'Muhim joyi! max ichida gen() qayta chaqirilgani uchun YANGI generator boshlanadi. Undan eng katta qiymat 9 olinadi.',
        activeLineIndex: 4,
        variables: [
          { name: 'sum(gen())', value: '14' },
          { name: 'max(gen())', value: '9', changed: true },
        ],
        consoleOutput: ['23'],
        visualNote: '14 + 9 = 23',
      },
    ],
    quizOptions: ['14', '23', '18', '9'],
    quizCorrectIndex: 1,
    quizExplanation: 'Har bir gen() chaqiruvi 1, 4, 9 beradi: sum = 14, max = 9 → 14 + 9 = 23.',
    blankPrompt: 'Generator funksiyadan qiymatni navbatma-navbat qaytaruvchi kalit so‘zni kiriting:',
    blankTemplate: `def gen():
    for i in range(1, 4):
        ___BLANK___ i * i

print(sum(gen()) + max(gen()))`,
    blankOptions: ['yield', 'return', 'print', 'send'],
    blankAnswer: 'yield',
    blankExplanation: 'yield funksiyani generatorga aylantiradi.',
    orderPrompt: 'Generator kodini tartiblang:',
    writePrompt: '1 dan `n` gacha (n kiradi) sonlarning kvadratlarini generatsiya qiluvchi `kvadrat_gen(n)` generatorini yozing.',
    writeStarter: `def kvadrat_gen(n):
    pass

print(sum(kvadrat_gen(3)))`,
    writeTests: [
      { input: 'n = 3', expectedOutput: '14' },
      { input: 'n = 4', expectedOutput: '30' },
    ],
    writeHint: 'for i in range(1, n + 1): yield i * i',
  }),

  buildProblem({
    id: 'pdf1-kod8',
    sourceLabel: '1-PDF · 5-bo‘lim · Kod 8',
    pdfGroup: 'pdf1',
    title: 'Shartli ro‘yxat generatori (List Comprehension)',
    topic: 'Ro‘yxatlar',
    difficulty: 'oson',
    statement: 'Quyidagi list comprehension natijasi qanday ro‘yxat bo‘ladi?',
    code: `x = [i * 2 for i in range(5) if i % 2 == 0]
print(x)`,
    expectedAnswer: '[0, 4, 8]',
    vocab: [
      { term: 'range(5)', meaning: '0, 1, 2, 3, 4 sonlari ketma-ketligi' },
      { term: 'if i % 2 == 0', meaning: 'Faqat juft i sonlarini tanlash sharti' },
    ],
    strategySteps: [
      'range(5) dan olinadigan i lar: 0, 1, 2, 3, 4.',
      'if i % 2 == 0 shartidan faqat 0, 2, 4 o‘tadi.',
      'Har biri 2 ga ko‘paytiriladi: 0×2=0, 2×2=4, 4×2=8.',
    ],
    commonMistakes: [
      '5 sonini ham range(5) ichiga kiritib yuborish (range(5) 4 da to‘xtaydi).',
    ],
    scenes: [
      {
        title: '1. range(5) qiymatlarini ko‘rib chiqish',
        narration: 'range 5 bizga 0 dan 4 gacha bo‘lgan sonlarni beradi: 0, 1, 2, 3, 4.',
        activeLineIndex: 0,
        variables: [{ name: 'range(5)', value: '0, 1, 2, 3, 4', changed: true }],
        consoleOutput: [],
        visualNote: 'Nomzodlar: 0, 1, 2, 3, 4',
      },
      {
        title: '2. Juftlik sharti (if i % 2 == 0)',
        narration: 'Faqat 2 ga qoldiqsiz bo‘linadigan sonlar saralanadi: 0, 2 va 4. Toq sonlar 1 va 3 tashlab yuboriladi.',
        activeLineIndex: 0,
        variables: [{ name: 'saralangan', value: '0, 2, 4', changed: true }],
        consoleOutput: [],
        visualNote: '0✓ 1✗ 2✓ 3✗ 4✓',
      },
      {
        title: '3. 2 ga ko‘paytirib ro‘yxatga yig‘ish',
        narration: 'Tanlangan sonlarning har birini 2 ga ko‘paytiramiz: 0, 4 va 8. Natija [0, 4, 8] chop etiladi.',
        activeLineIndex: 1,
        variables: [{ name: 'x', value: '[0, 4, 8]', changed: true }],
        consoleOutput: ['[0, 4, 8]'],
        visualNote: '[0*2, 2*2, 4*2] = [0, 4, 8]',
      },
    ],
    quizOptions: ['[0, 2, 4, 6, 8]', '[0, 4, 8]', '[2, 6]', '[0, 2, 4]'],
    quizCorrectIndex: 1,
    quizExplanation: 'Juft i lar (0, 2, 4) ikkiga ko‘paytirilganda [0, 4, 8] chiqadi.',
    blankPrompt: 'Faqat juft sonlarni tanlaydigan list comprehension shartini to‘ldiring:',
    blankTemplate: `x = [i * 2 for i in range(5) ___BLANK___]
print(x)`,
    blankOptions: ['if i % 2 == 0', 'if i % 2 == 1', 'while i % 2 == 0', 'if i // 2 == 0'],
    blankAnswer: 'if i % 2 == 0',
    blankExplanation: 'Juft sonlar 2 ga bo‘lganda 0 qoldiq beradi.',
    orderPrompt: 'Ro‘yxat generatori kodini tartiblang:',
    writePrompt: '0 dan `n` gacha (n kirmaydi) juft sonlarning ikkilangan ro‘yxatini qaytaruvchi `juft_ikki(n)` funksiyasini list comprehension bilan yozing.',
    writeStarter: `def juft_ikki(n):
    pass

print(juft_ikki(5))`,
    writeTests: [
      { input: 'n = 5', expectedOutput: '[0, 4, 8]' },
      { input: 'n = 7', expectedOutput: '[0, 4, 8, 12]' },
    ],
    writeHint: 'return [i * 2 for i in range(n) if i % 2 == 0]',
  }),

  buildProblem({
    id: 'pdf1-kod9',
    sourceLabel: '1-PDF · 5-bo‘lim · Kod 9',
    pdfGroup: 'pdf1',
    title: 'NumPy 2D matritsani qadam bilan kesish',
    topic: 'NumPy va Pandas',
    difficulty: 'qiyin',
    statement: 'Ushbu reshape va slicing amallaridan keyingi yig‘indi nechaga teng?',
    code: `import numpy as np
a = np.arange(12).reshape(3, 4)
print(a[1:, ::2].sum())`,
    expectedAnswer: '28',
    vocab: [
      { term: 'reshape(3, 4)', meaning: '0..11 sonlarini 3 qator, 4 ustunga joylash' },
      { term: 'a[1:, ::2]', meaning: '1-qatordan oxirigacha va har 2-ustundan' },
    ],
    strategySteps: [
      'np.arange(12).reshape(3, 4): 0-qator [0,1,2,3], 1-qator [4,5,6,7], 2-qator [8,9,10,11].',
      '1: qator kesimi 1- va 2-qatorlarni oladi.',
      '::2 ustun kesimi 0- va 2-ustunlarni oladi.',
      'Tanlangan elementlar: 4, 6, 8, 10 → yig‘indi = 28.',
    ],
    commonMistakes: [
      '0-qatorni ham qo‘shib yuborish (1: indeksi 0-qatorni tashlab ketadi).',
    ],
    scenes: [
      {
        title: '1. 3×4 matritsani qurish',
        narration: 'np.arange(12) 0 dan 11 gacha sonlar beradi, reshape(3, 4) esa ularni 3 qator va 4 ustunli jadvalga joylaydi.',
        activeLineIndex: 1,
        variables: [{ name: 'a', value: '[[0,1,2,3], [4,5,6,7], [8,9,10,11]]', changed: true }],
        consoleOutput: [],
        visualNote: '3 qator × 4 ustun hosil bo‘ldi',
      },
      {
        title: '2. Qator va ustun kesimi: a[1:, ::2]',
        narration: '1 ikki nuqta — 1-qatordan oxirigacha, ya’ni 1 va 2-qatorlarni oladi. Ikki nuqta ikki nuqta 2 — 0-ustundan boshlab har 2-ustunni (0 va 2) oladi.',
        activeLineIndex: 2,
        variables: [{ name: 'kesim', value: '[[4, 6], [8, 10]]', changed: true }],
        consoleOutput: [],
        visualNote: '1,2-qatorlar & 0,2-ustunlar → 4, 6, 8, 10',
      },
      {
        title: '3. Yig‘indini hisoblash',
        narration: '4 + 6 + 8 + 10 = 28. Ekranga 28 chop etiladi.',
        activeLineIndex: 2,
        variables: [{ name: 'sum', value: '28', changed: true }],
        consoleOutput: ['28'],
        visualNote: '4 + 6 + 8 + 10 = 28',
      },
    ],
    quizOptions: ['28', '36', '22', '40'],
    quizCorrectIndex: 0,
    quizExplanation: '1- va 2-qatorlarning 0- va 2-ustunlarida 4, 6, 8, 10 joylashgan. Yig‘indi 28.',
    blankPrompt: '1-qatordan oxirigacha va 2 qadamli ustunlarni kesish uchun indeksni to‘ldiring:',
    blankTemplate: `import numpy as np
a = np.arange(12).reshape(3, 4)
print(a[___BLANK___].sum())`,
    blankOptions: ['1:, ::2', '0:, ::2', '1:, 1::2', ':2, ::2'],
    blankAnswer: '1:, ::2',
    blankExplanation: '1: 1-qatordan oxirigacha, ::2 esa 0-ustundan boshlab har 2-ustunni oladi.',
    orderPrompt: 'Matritsa kesish kodini tartiblang:',
    writePrompt: '3×4 matritsada 1-qatordan oxirigacha va juft indeksli ustunlarni yig‘uvchi `kesim_sum()` funksiyasini yozing.',
    writeStarter: `def kesim_sum(mat):
    # mat — 2D ro'yxat
    pass

m = [[0,1,2,3],[4,5,6,7],[8,9,10,11]]
print(kesim_sum(m))`,
    writeTests: [{ input: '3x4 matrix 0..11', expectedOutput: '28' }],
    writeHint: 'return sum(row[c] for row in mat[1:] for c in range(0, len(row), 2))',
  }),

  buildProblem({
    id: 'pdf1-kod10',
    sourceLabel: '1-PDF · 5-bo‘lim · Kod 10',
    pdfGroup: 'pdf1',
    title: 'try / finally va return bajarilish tartibi',
    topic: 'Xatolar va Try/Finally',
    difficulty: 'orta',
    statement: 'try blokida return bo‘lsa, finally bloki qachon ishlaydi? Natijani toping.',
    code: `def g():
    try:
        return "a"
    finally:
        print("b")

print(g())`,
    expectedAnswer: 'b / a',
    vocab: [
      { term: 'finally', meaning: 'Funksiya qaytishidan OLDIN hamisha bajariladigan blok' },
    ],
    strategySteps: [
      'g() chaqiriladi va try ichida "a" qaytarishga tayyorlanadi.',
      'Lekin Python qoidasiga ko‘ra, funksiya chiqib ketishidan oldin finally bloki ALBATTA bajariladi.',
      'Avval finally ichidagi print("b") ishlaydi → ekranga b chiqadi.',
      'Keyin g() "a" ni qaytaradi va tashqi print(g()) ekranga a ni chiqaradi.',
    ],
    commonMistakes: [
      'return "a" bo‘lgani uchun finally ishlamaydi yoki "a" dan keyin chiqadi deb o‘ylash.',
    ],
    scenes: [
      {
        title: '1. g() funksiyasi try blokiga kiradi',
        narration: 'print(g()) chaqirilganda g funksiyasi ishga tushadi va try blokida "a" ni qaytarishga tayyorlanadi.',
        activeLineIndex: 2,
        variables: [{ name: 'kutilayotgan_qaytish', value: '"a"', changed: true }],
        consoleOutput: [],
        visualNote: 'return "a" navbatda turibdi...',
      },
      {
        title: '2. finally avval bajariladi!',
        narration: 'Lekin funksiya chiqishidan oldin finally bloki majburiy bajariladi. Shuning uchun avval print("b") ishlaydi va konsolga b chiqadi.',
        activeLineIndex: 4,
        variables: [{ name: 'kutilayotgan_qaytish', value: '"a"' }],
        consoleOutput: ['b'],
        visualNote: 'finally funksiyadan chiqishdan OLDIN ishlaydi!',
      },
      {
        title: '3. Qaytarilgan "a" chop etiladi',
        narration: 'finally tugagach, g() "a" qiymatini qaytaradi va tashqi print(g()) uni chop etadi. Tartib: avval b, keyin a.',
        activeLineIndex: 6,
        variables: [{ name: 'g()', value: '"a"', changed: true }],
        consoleOutput: ['b', 'a'],
        visualNote: 'Chiqish tartibi: b, so‘ng a',
      },
    ],
    quizOptions: ['a', 'b', 'b / a', 'a / b'],
    quizCorrectIndex: 2,
    quizExplanation: 'finally har doim return dan oldin bajariladi, shuning uchun avval "b", keyin "a" chiqadi.',
    blankPrompt: 'Xato bo‘lsa ham, return bo‘lsa ham har doim bajariladigan blok nomini yozing:',
    blankTemplate: `def g():
    try:
        return "a"
    ___BLANK___:
        print("b")

print(g())`,
    blankOptions: ['finally', 'except', 'else', 'always'],
    blankAnswer: 'finally',
    blankExplanation: 'finally bloki har qanday holatda funksiya tugashidan oldin ishlaydi.',
    orderPrompt: 'try/finally kodini tartiblang:',
    writePrompt: 'Ichida `try: return x` va `finally: print("tugadi")` bo‘lgan `tekshir(x)` funksiyasini yozing.',
    writeStarter: `def tekshir(x):
    pass

print(tekshir(42))`,
    writeTests: [{ input: 'x = 42', expectedOutput: 'tugadi\n42' }],
    writeHint: 'try ichida return x, finally ichida print("tugadi") yozing.',
  }),
];
