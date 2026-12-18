import { PythonProblem, RoadmapStage } from '../types';
import { buildProblem } from './problemBuilder';

export const FOUNDATION_PROBLEMS: PythonProblem[] = [
  buildProblem({
    id: 'foundation-01',
    sourceLabel: '0-bosqich · Noldan dars 1',
    pdfGroup: 'foundation',
    chapterNumber: 1,
    title: 'O‘zgaruvchi, print() va oddiy hisoblash',
    topic: 'Asoslar va Operatorlar',
    difficulty: 'oson',
    statement:
      'Python dasturlash noldan: o‘zgaruvchi yaratamiz, ikkita sonni qo‘shamiz, butun bo‘lamiz (//) va natijani ekranga chiqaramiz.',
    code: `a = 10\nb = 3\nyigindi = a + b\nbutun = a // b\nprint(yigindi, butun)`,
    expectedAnswer: '13 3',
    vocab: [
      { term: 'o‘zgaruvchi (variable)', meaning: 'Ma’lumot saqlaydigan nomlangan quti (masalan, a = 10)' },
      { term: 'print(...)', meaning: 'Natijani ekranga chiqaradigan asosiy funksiya' },
      { term: '// (butun bo‘lish)', meaning: 'Bo‘lganda faqat butun qismini oladi: 10 // 3 = 3' },
    ],
    strategySteps: [
      'Kod har doim yuqoridan pastga qator-baqator bajariladi.',
      '= belgisi tenglik emas, qiymat yuklash (saqlash) amalidir.',
      'a // b oddiy bo‘lishdan (/) farqli o‘laroq kasr qismini tashlab yuboradi.',
    ],
    commonMistakes: [
      '10 / 3 natijasi 3.333... (float), 10 // 3 esa 3 (int) bo‘lishini adashtirish.',
      'Matnni qo‘shtirnoqsiz yozish (sonlar qo‘shtirnoqsiz, matn esa "..." ichida yoziladi).',
    ],
    scenes: [
      {
        title: '1. O‘zgaruvchilarga qiymat berish',
        narration:
          'Pythonda dastur yozish quticha yaratishdan boshlanadi. a qutisiga 10 sonini, b qutisiga 3 sonini joylaymiz.',
        activeLineIndex: 0,
        variables: [
          { name: 'a', value: '10', changed: true },
          { name: 'b', value: '3', changed: true },
        ],
        consoleOutput: [],
        visualNote: 'a = 10  |  b = 3  (xotirada 2 ta son saqlandi)',
      },
      {
        title: '2. Qo‘shish (+) va butun bo‘lish (//)',
        narration:
          'Endi a va b ni qo‘shib yigindi ga 13 ni saqlaymiz. Keyin 10 ni 3 ga butun bo‘lsak, 3.33 emas, faqat butun 3 chiqadi.',
        activeLineIndex: 3,
        variables: [
          { name: 'a', value: '10' },
          { name: 'b', value: '3' },
          { name: 'yigindi', value: '13', changed: true },
          { name: 'butun', value: '3', changed: true },
        ],
        consoleOutput: [],
        visualNote: '10 + 3 = 13  |  10 // 3 = 3 (qoldiq tashlanadi)',
      },
      {
        title: '3. print() bilan ekranga chiqarish',
        narration:
          'Oxirgi qatorda print() vergul bilan ajratilgan ikkita qiymatni orasiga bo‘sh joy qo‘yib ekranga chiqaradi: 13 3.',
        activeLineIndex: 4,
        variables: [
          { name: 'yigindi', value: '13' },
          { name: 'butun', value: '3' },
        ],
        consoleOutput: ['13 3'],
        visualNote: 'Chiqish: 13 3',
      },
    ],
    quizOptions: ['13 3', '13 3.33', '10 3', '13, 3'],
    quizCorrectIndex: 0,
    quizExplanation: 'yigindi = 13, butun = 10 // 3 = 3. print() ularni bo‘sh joy bilan chiqaradi: 13 3.',
    blankPrompt: '10 ni 3 ga bo‘lganda faqat butun qismini (3) olish uchun qaysi belgi qo‘yiladi?',
    blankTemplate: `a = 10\nb = 3\nprint(a ___BLANK___ b)`,
    blankOptions: ['//', '/', '%', '**'],
    blankAnswer: '//',
    blankExplanation: '// operatori butun bo‘lishni bajaradi va kasr qismini olib tashlaydi.',
    orderPrompt: 'Avval o‘zgaruvchilarni e’lon qilib, so‘ng yig‘indini chiqaruvchi dasturni yig‘ing:',
    orderDistractor: 'print(x + y)  # oldin chiqarib bo‘lmaydi',
    writePrompt:
      'a = 14 va b = 4 o‘zgaruvchilarini yarating, a // b va a % b (qoldiq) natijalarini ekranga chiqaring.',
    writeStarter: `a = 14\nb = 4\n# bu yerga print yozing\n`,
    writeTests: [{ input: 'a=14, b=4', expectedOutput: '3 2' }],
    writeHint: 'print(a // b, a % b) deb yozing.',
  }),

  buildProblem({
    id: 'foundation-02',
    sourceLabel: '0-bosqich · Noldan dars 2',
    pdfGroup: 'foundation',
    chapterNumber: 2,
    title: 'Satrlar (Matn), indeks va kesish [start:stop]',
    topic: 'Satrlar',
    difficulty: 'oson',
    statement:
      'Pythonda matn harflari 0 dan boshlab raqamlanadi. Kesish [1:4] yordamida matndan bo‘lak ajratib olamiz va katta harfga o‘tkazamiz.',
    code: `soz = "python"\nbolak = soz[1:4]\nprint(bolak.upper())`,
    expectedAnswer: 'YTH',
    vocab: [
      { term: 'indeks (index)', meaning: 'Harfning tartib raqami — Pythonda doim 0 dan boshlanadi!' },
      { term: 's[a:b] (kesim / slice)', meaning: 'a-indeksdan boshlab b-indeksgacha (b kirmaydi!) oladi' },
      { term: '.upper() / .lower()', meaning: 'Matnni hammasi KATTA yoki kichik harflarga aylantiradi' },
    ],
    strategySteps: [
      'Har bir harf ostiga indeks yozing: p(0), y(1), t(2), h(3), o(4), n(5).',
      'soz[1:4] da 1-indeks kiradi (y), 4-indeks kirmaydi (o olinmaydi): 1, 2, 3 -> "yth".',
      '.upper() barcha harflarni katta qiladi -> "YTH".',
    ],
    commonMistakes: [
      'Birinchi harf indeksini 1 deb sanab yuborish (aslida 0!).',
      'Oxirgi chegara (4) ham kiradi deb o‘ylash — Pythonda oxirgi chegara HECH QACHON kirmaydi.',
    ],
    scenes: [
      {
        title: '1. Harflarni 0 dan raqamlash',
        narration:
          '"python" so‘zi 6 ta harfdan iborat. Pythonda sanash 0 dan boshlanadi: p nol, y bir, t ikki, h uch, o to‘rt, n besh.',
        activeLineIndex: 0,
        variables: [{ name: 'soz', value: '"python"', changed: true }],
        consoleOutput: [],
        visualNote: 'p[0]  y[1]  t[2]  h[3]  o[4]  n[5]',
      },
      {
        title: '2. [1:4] kesimini olish',
        narration:
          'soz[1:4] buyrug‘i 1-indeksdan 4-indeksgacha oladi, lekin 4 ning o‘zi kirmaydi. Demak y, t, h harflari ajralib "yth" bo‘ladi.',
        activeLineIndex: 1,
        variables: [
          { name: 'soz', value: '"python"' },
          { name: 'bolak', value: '"yth"', changed: true },
        ],
        consoleOutput: [],
        visualNote: 'indekslar 1, 2, 3 -> "yth" (4 kirmaydi)',
      },
      {
        title: '3. Katta harfga o‘tkazib chiqarish',
        narration:
          'bolak.upper() metodi kichik harflarni kattaga aylantiradi va ekranga YTH chiqadi.',
        activeLineIndex: 2,
        variables: [{ name: 'bolak.upper()', value: '"YTH"', changed: true }],
        consoleOutput: ['YTH'],
        visualNote: 'Chiqish: YTH',
      },
    ],
    quizOptions: ['YTH', 'YTHO', 'PYT', 'yth'],
    quizCorrectIndex: 0,
    quizExplanation: '1, 2, 3-indekslar "y", "t", "h" harflaridir. .upper() esa "YTH" qaytaradi.',
    blankPrompt: '"salom" so‘zidan "alo" qismini olish uchun to‘g‘ri kesimni tanlang:',
    blankTemplate: `s = "salom"\nprint(s[___BLANK___])`,
    blankOptions: ['1:4', '1:3', '2:4', '0:3'],
    blankAnswer: '1:4',
    blankExplanation: 's[0]="s", s[1]="a", s[2]="l", s[3]="o". Demak 1:4 kesimi "alo" beradi.',
    orderPrompt: 'Matnni kesib kichik harfga o‘tkazuvchi dastur qatorlarini tartiblang:',
    writePrompt: 's = "OLIMPIADA" matnidan dastlabki 4 ta harfni kichik harflarda ("olim") chop eting.',
    writeStarter: `s = "OLIMPIADA"\n# bu yerga yozing\n`,
    writeTests: [{ input: 's="OLIMPIADA"', expectedOutput: 'olim' }],
    writeHint: 'print(s[0:4].lower()) yozing.',
  }),

  buildProblem({
    id: 'foundation-03',
    sourceLabel: '0-bosqich · Noldan dars 3',
    pdfGroup: 'foundation',
    chapterNumber: 3,
    title: 'Ro‘yxatlar (list), manfiy indeks va qo‘shish',
    topic: 'Ro‘yxatlar',
    difficulty: 'oson',
    statement:
      'Ro‘yxat [] qavs ichida bir nechta qiymat saqlaydi. append() oxiriga qo‘shadi, [-1] esa oxirgi elementni oladi.',
    code: `sonlar = [10, 20, 30]\nsonlar.append(40)\nprint(sonlar[0] + sonlar[-1])`,
    expectedAnswer: '50',
    vocab: [
      { term: 'list [...] (ro‘yxat)', meaning: 'Tartiblangan va o‘zgartirilishi mumkin bo‘lgan elementlar to‘plami' },
      { term: '.append(x)', meaning: 'Ro‘yxatning oxiriga yangi element qo‘shadi' },
      { term: 'sonlar[-1]', meaning: 'Ro‘yxatning eng oxirgi elementini oladi (-2 oxiridan ikkinchi)' },
    ],
    strategySteps: [
      'Boshida sonlar = [10, 20, 30].',
      '.append(40) oxiriga 40 qo‘shadi: [10, 20, 30, 40].',
      'sonlar[0] birinchi element (10), sonlar[-1] oxirgi element (40). Yig‘indi: 50.',
    ],
    commonMistakes: [
      'append(40) dan keyin ro‘yxat uzunligi 3 dan 4 ga oshishini unutish.',
      'Manfiy indeks -1 birinchi emas, OXIRGI element ekanini unutish.',
    ],
    scenes: [
      {
        title: '1. Ro‘yxat yaratish',
        narration: 'Kvadrat qavslar yordamida uchta sondan iborat ro‘yxat yaratamiz: 10, 20 va 30.',
        activeLineIndex: 0,
        variables: [{ name: 'sonlar', value: '[10, 20, 30]', changed: true }],
        consoleOutput: [],
        visualNote: 'indekslar: 0->10, 1->20, 2->30',
      },
      {
        title: '2. append(40) bilan oxiriga qo‘shish',
        narration:
          'append(40) metodi ro‘yxatning oxiriga 40 sonini qo‘shadi. Endi oxirgi element 30 emas, 40 bo‘ldi.',
        activeLineIndex: 1,
        variables: [{ name: 'sonlar', value: '[10, 20, 30, 40]', changed: true }],
        consoleOutput: [],
        visualNote: 'sonlar[0] = 10  |  sonlar[-1] = 40',
      },
      {
        title: '3. Birinchi va oxirgi elementni qo‘shish',
        narration:
          'sonlar[0] ya’ni 10 ga sonlar[-1] ya’ni 40 ni qo‘shamiz. Ekranga 50 chiqadi.',
        activeLineIndex: 2,
        variables: [{ name: 'natija', value: '50', changed: true }],
        consoleOutput: ['50'],
        visualNote: '10 + 40 = 50',
      },
    ],
    quizOptions: ['50', '40', '60', '30'],
    quizCorrectIndex: 0,
    quizExplanation: 'append(40) dan keyin birinchi element 10, oxirgi element (-1) 40 bo‘ladi. 10 + 40 = 50.',
    blankPrompt: 'Ro‘yxatning eng oxirgi elementini olish uchun qaysi indeks yoziladi?',
    blankTemplate: `a = [5, 8, 12]\nprint(a[___BLANK___])  # 12 chiqishi kerak`,
    blankOptions: ['-1', '0', '3', '-2'],
    blankAnswer: '-1',
    blankExplanation: 'Pythonda -1 har doim oxirgi elementga murojaat qiladi.',
    orderPrompt: 'Ro‘yxatga element qo‘shib oxirgisini chiqaruvchi dasturni yig‘ing:',
    writePrompt: 'nums = [2, 4] ro‘yxatiga 6 sonini qo‘shing va ro‘yxat yig‘indisini sum(nums) bilan chop eting.',
    writeStarter: `nums = [2, 4]\n# 6 ni qo'shing va yig'indini chop eting\n`,
    writeTests: [{ input: 'nums=[2, 4]', expectedOutput: '12' }],
    writeHint: 'nums.append(6) va print(sum(nums)) yozing.',
  }),

  buildProblem({
    id: 'foundation-04',
    sourceLabel: '0-bosqich · Noldan dars 4',
    pdfGroup: 'foundation',
    chapterNumber: 4,
    title: 'Lug‘atlar (dict): kalit-qiymat va .get() usuli',
    topic: 'Lug‘atlar',
    difficulty: 'oson',
    statement:
      'Lug‘at (dictionary) {} ichida kalit: qiymat juftliklarini saqlaydi. .get(kalit, standart) kalit topilmasa xato bermasdan standart qiymat qaytaradi.',
    code: `narx = {"olma": 5000, "banan": 8000}\na = narx.get("olma", 0)\nb = narx.get("uzum", 1000)\nprint(a + b)`,
    expectedAnswer: '6000',
    vocab: [
      { term: 'dict {...}', meaning: 'Kalit va qiymat juftliklarini saqlaydigan lug‘at tuzilmasi' },
      { term: '.get(kalit, 0)', meaning: 'Kalit bor bo‘lsa qiymatini, yo‘q bo‘lsa 0 ni qaytaradi (KeyError bermaydi)' },
    ],
    strategySteps: [
      '"olma" lug‘atda bor -> qiymati 5000 qaytadi.',
      '"uzum" lug‘atda yo‘q -> standart qiymat 1000 qaytadi.',
      '5000 + 1000 = 6000.',
    ],
    commonMistakes: [
      'Kalit yo‘q bo‘lsa d["uzum"] deb yozish dasturni to‘xtatadi (KeyError), .get() esa xavfsiz!',
    ],
    scenes: [
      {
        title: '1. Lug‘at yaratish',
        narration:
          'Lug‘at telefoningizdagi kontaktlarga o‘xshaydi: ism kalit, raqam esa qiymat. Bu yerda olma 5000, banan 8000.',
        activeLineIndex: 0,
        variables: [{ name: 'narx', value: '{"olma": 5000, "banan": 8000}', changed: true }],
        consoleOutput: [],
        visualNote: 'Kalitlar: "olma", "banan"',
      },
      {
        title: '2. Mavjud va mavjud bo‘lmagan kalitni .get() bilan olish',
        narration:
          '"olma" lug‘atda bor, shuning uchun a = 5000. "uzum" esa lug‘atda yo‘q, shuning uchun .get() ikkinchi qiymat 1000 ni beradi.',
        activeLineIndex: 2,
        variables: [
          { name: 'a', value: '5000', changed: true },
          { name: 'b', value: '1000', changed: true },
        ],
        consoleOutput: [],
        visualNote: '"uzum" topilmadi -> standart 1000 qaytdi',
      },
      {
        title: '3. Natijani chiqarish',
        narration: 'a + b = 5000 + 1000 = 6000 ekranga chop etiladi.',
        activeLineIndex: 3,
        variables: [{ name: 'a + b', value: '6000', changed: true }],
        consoleOutput: ['6000'],
        visualNote: 'Chiqish: 6000',
      },
    ],
    quizOptions: ['6000', '5000', '13000', 'Error'],
    quizCorrectIndex: 0,
    quizExplanation: '"olma" 5000 beradi, "uzum" yo‘qligi sababli standart 1000 qaytadi. Jami 6000.',
    blankPrompt: 'Kalit topilmasa 0 qaytaradigan xavfsiz metodni tanlang:',
    blankTemplate: `d = {"x": 5}\nprint(d.___BLANK___("y", 0))`,
    blankOptions: ['get', 'find', 'append', 'pop'],
    blankAnswer: 'get',
    blankExplanation: 'd.get(kalit, standart) kalit mavjud bo‘lmaganda standart qiymatni qaytaradi.',
    orderPrompt: 'Lug‘atdan xavfsiz qiymat olib chiqaruvchi kodni tartiblang:',
    writePrompt: 'ball = {"ali": 80} lug‘atiga "vali": 95 kalitini qo‘shing va barcha qiymatlar yig‘indisini chiqaring.',
    writeStarter: `ball = {"ali": 80}\n# "vali" ni qo'shib sum(ball.values()) ni chop eting\n`,
    writeTests: [{ input: 'ball={"ali": 80}', expectedOutput: '175' }],
    writeHint: 'ball["vali"] = 95 va print(sum(ball.values())) yozing.',
  }),

  buildProblem({
    id: 'foundation-05',
    sourceLabel: '0-bosqich · Noldan dars 5',
    pdfGroup: 'foundation',
    chapterNumber: 7,
    title: 'Funksiyalar (def) va return kalit so‘zi',
    topic: 'Funksiyalar',
    difficulty: 'oson',
    statement:
      'def yordamida qayta ishlatiladigan funksiya yaratamiz. Standart parametr (b=2) argument berilmaganda avtomatik ishlatiladi.',
    code: `def kopaytir(a, b=2):\n    return a * b\n\nprint(kopaytir(5) + kopaytir(3, 4))`,
    expectedAnswer: '22',
    vocab: [
      { term: 'def nom(...):', meaning: 'Yangi funksiya yaratish kalit so‘zi' },
      { term: 'return', meaning: 'Funksiyadan hisoblangan natijani tashqariga qaytaradi' },
      { term: 'b=2 (standart parametr)', meaning: 'Ikkinchi qiymat berilmasa b avtomatik 2 bo‘ladi' },
    ],
    strategySteps: [
      'kopaytir(5) da b berilmagan, demak b=2 -> 5 * 2 = 10.',
      'kopaytir(3, 4) da b=4 berilgan -> 3 * 4 = 12.',
      '10 + 12 = 22.',
    ],
    commonMistakes: [
      'return o‘rniga print yozib, keyin + bilan qo‘shmoqchi bo‘lganda TypeError (None) olish.',
    ],
    scenes: [
      {
        title: '1. Funksiyani e’lon qilish',
        narration:
          'def kopaytir(a, b=2) qatori ikkita sonni ko‘paytiradigan qolip yaratadi. Agar b berilmasa u 2 deb olinadi.',
        activeLineIndex: 0,
        variables: [{ name: 'kopaytir', value: 'funksiya(a, b=2)', changed: true }],
        consoleOutput: [],
        visualNote: 'def — funksiyani saqlaydi, lekin hali bajarmaydi',
      },
      {
        title: '2. Birinchi chaqiruv: kopaytir(5)',
        narration:
          'kopaytir(5) chaqirilganda a=5, b esa standart 2 bo‘ladi. 5 * 2 = 10 qiymati qaytadi.',
        activeLineIndex: 1,
        variables: [
          { name: 'kopaytir(5)', value: '10', changed: true },
          { name: 'kopaytir(3, 4)', value: '12', changed: true },
        ],
        consoleOutput: [],
        visualNote: '10 + 12 hisoblanmoqda',
      },
      {
        title: '3. Natijani chiqarish',
        narration: '10 va 12 qo‘shilib ekranga 22 chiqadi.',
        activeLineIndex: 3,
        variables: [{ name: 'natija', value: '22', changed: true }],
        consoleOutput: ['22'],
        visualNote: 'Chiqish: 22',
      },
    ],
    quizOptions: ['22', '10', '17', 'Error'],
    quizCorrectIndex: 0,
    quizExplanation: 'kopaytir(5) = 5*2 = 10; kopaytir(3, 4) = 3*4 = 12; jami 22.',
    blankPrompt: 'Funksiyadan qiymatni tashqariga qaytarish uchun qaysi so‘z yoziladi?',
    blankTemplate: `def kvadrat(x):\n    ___BLANK___ x * x`,
    blankOptions: ['return', 'print', 'yield', 'break'],
    blankAnswer: 'return',
    blankExplanation: 'return natijani chaqiruvchiga qaytaradi, shunda uni boshqa amallarda ishlatish mumkin.',
    orderPrompt: 'Funksiya yozib uni chaqiradigan kodni tartiblang:',
    writePrompt: 'ikki_baravar(x) funksiyasini yozing va ikki_baravar(7) natijasini chop eting.',
    writeStarter: `def ikki_baravar(x):\n    # return yozing\n\nprint(ikki_baravar(7))\n`,
    writeTests: [{ input: 'x=7', expectedOutput: '14' }],
    writeHint: 'Funksiya ichiga return x * 2 deb yozing.',
  }),

  buildProblem({
    id: 'foundation-06',
    sourceLabel: '0-bosqich · Noldan dars 6',
    pdfGroup: 'foundation',
    chapterNumber: 7,
    title: 'Rekursiya: funksiya o‘zini chaqirganda',
    topic: 'Rekursiya',
    difficulty: 'orta',
    statement:
      'Rekursiv funksiya katta masalani kichikroq nusxasiga bo‘ladi va to‘xtash sharti (base case) ga yetganda orqaga qaytib hisoblaydi.',
    code: `def yigindi(n):\n    if n <= 1:\n        return n\n    return n + yigindi(n - 1)\n\nprint(yigindi(4))`,
    expectedAnswer: '10',
    vocab: [
      { term: 'base case (to‘xtash sharti)', meaning: 'Rekursiya cheksiz aylanib qolmasligi uchun to‘xtash sharti (n <= 1)' },
      { term: 'rekursiv chaqiruv', meaning: 'Funksiya ichidan o‘zini kichikroq qiymat bilan qayta chaqirish' },
    ],
    strategySteps: [
      'yigindi(4) = 4 + yigindi(3)',
      'yigindi(3) = 3 + yigindi(2), yigindi(2) = 2 + yigindi(1)',
      'yigindi(1) = 1 (to‘xtash sharti!). Orqaga qaytamiz: 4 + 3 + 2 + 1 = 10.',
    ],
    commonMistakes: [
      'To‘xtash sharti (if n <= 1) ni unutish — RecursionError ga olib keladi.',
    ],
    scenes: [
      {
        title: '1. Pastga tushish (chaqiruvlar zanjiri)',
        narration:
          'yigindi(4) darhol javob bera olmaydi, chunki u 4 + yigindi(3) ni kutadi. Shu tariqa yigindi(2) va yigindi(1) gacha tushamiz.',
        activeLineIndex: 3,
        variables: [{ name: 'zanjir', value: '4 + (3 + (2 + yigindi(1)))', changed: true }],
        consoleOutput: [],
        visualNote: 'yigindi(4) -> yigindi(3) -> yigindi(2) -> yigindi(1)',
      },
      {
        title: '2. To‘xtash sharti (n = 1)',
        narration:
          'n = 1 bo‘lganda if n <= 1 sharti bajariladi va funksiya 1 qaytarib pastga tushishni to‘xtatadi.',
        activeLineIndex: 2,
        variables: [{ name: 'yigindi(1)', value: '1', changed: true }],
        consoleOutput: [],
        visualNote: 'Base case bajarildi: 1 qaytdi!',
      },
      {
        title: '3. Yuqoriga qaytib qo‘shish',
        narration:
          'Endi barcha kutib turgan qo‘shishlar bajariladi: 1+2=3, 3+3=6, 6+4=10. Ekranga 10 chiqadi.',
        activeLineIndex: 5,
        variables: [{ name: 'yigindi(4)', value: '10', changed: true }],
        consoleOutput: ['10'],
        visualNote: '4 + 3 + 2 + 1 = 10',
      },
    ],
    quizOptions: ['10', '4', '6', '24'],
    quizCorrectIndex: 0,
    quizExplanation: '4 + 3 + 2 + 1 = 10.',
    blankPrompt: 'Rekursiya n == 0 bo‘lganda cheksiz ketmasligi uchun nima qaytarishi kerak?',
    blankTemplate: `def fact(n):\n    if n <= 1:\n        return ___BLANK___\n    return n * fact(n - 1)`,
    blankOptions: ['1', '0', 'n - 1', 'None'],
    blankAnswer: '1',
    blankExplanation: 'Ko‘paytma 0 ga aylanib ketmasligi uchun 1 qaytariladi.',
    orderPrompt: '1 dan n gacha yig‘indini topadigan rekursiv funksiyani yig‘ing:',
    writePrompt: 'Rekursiv f(n) funksiyasini yozing: n <= 1 bo‘lsa 1, aks holda n * f(n - 1) qaytarsin. f(4) ni chop eting.',
    writeStarter: `def f(n):\n    # bu yerga yozing\n\nprint(f(4))\n`,
    writeTests: [{ input: 'n=4', expectedOutput: '24' }],
    writeHint: 'if n <= 1: return 1 va return n * f(n - 1).',
  }),

  buildProblem({
    id: 'foundation-07',
    sourceLabel: '0-bosqich · Noldan dars 7',
    pdfGroup: 'foundation',
    chapterNumber: 11,
    title: 'Xatolarni ushlash: try / except / finally',
    topic: 'Xatolar va Try/Finally',
    difficulty: 'orta',
    statement:
      'try ichida xato chiqsa dastur qulamaydi va except blokiga o‘tadi. finally bloki esa xato chiqsa ham, chiqmasa ham HAR DOIM bajariladi.',
    code: `try:\n    x = int("salom")\nexcept ValueError:\n    print("Xato ushlandi")\nfinally:\n    print("Tugadi")`,
    expectedAnswer: 'Xato ushlandi / Tugadi',
    vocab: [
      { term: 'try', meaning: 'Xato chiqishi mumkin bo‘lgan xavfli kod bloki' },
      { term: 'except ValueError', meaning: 'Qiymat xatosi chiqqanda ishga tushadigan himoya bloki' },
      { term: 'finally', meaning: 'Har qanday holatda (hatto return oldidan ham!) albatta bajariladigan blok' },
    ],
    strategySteps: [
      'int("salom") bajarilmaydi — ValueError yuz beradi.',
      'except ValueError blokiga sakrab "Xato ushlandi" chop etiladi.',
      'Oxirida finally bloki baribir ishlaydi va "Tugadi" chiqadi.',
    ],
    commonMistakes: [
      'finally faqat xato bo‘lmaganda ishlaydi deb o‘ylash (u HAR DOIM ishlaydi).',
    ],
    scenes: [
      {
        title: '1. try ichida xato yuzaga kelishi',
        narration:
          '"salom" so‘zini int() bilan butun songa aylantirib bo‘lmaydi. Python ValueError xatosini chiqaradi.',
        activeLineIndex: 1,
        variables: [{ name: 'holat', value: 'ValueError yuz berdi', changed: true }],
        consoleOutput: [],
        visualNote: 'int("salom") -> xato! Keyingi try qatorlari o‘tkazib yuboriladi',
      },
      {
        title: '2. except bloki xatoni ushlaydi',
        narration:
          'Dastur to‘xtab qolmaydi, darhol except ValueError blokiga o‘tadi va "Xato ushlandi" yozuvini chiqaradi.',
        activeLineIndex: 3,
        variables: [{ name: 'holat', value: 'Xato boshqarildi', changed: true }],
        consoleOutput: ['Xato ushlandi'],
        visualNote: 'except ishladi',
      },
      {
        title: '3. finally har doim bajariladi',
        narration:
          'Oxirida finally bloki ishlaydi va "Tugadi" chop etiladi.',
        activeLineIndex: 5,
        variables: [{ name: 'holat', value: 'Yakunlandi' }],
        consoleOutput: ['Xato ushlandi', 'Tugadi'],
        visualNote: 'Natija: Xato ushlandi, keyin Tugadi',
      },
    ],
    quizOptions: ['Xato ushlandi / Tugadi', 'Faqat Xato ushlandi', 'Faqat Tugadi', 'Dastur to‘xtaydi'],
    quizCorrectIndex: 0,
    quizExplanation: 'except xatoni ushlab birinchi qatorni, finally esa ikkinchi qatorni chop etadi.',
    blankPrompt: 'Xato chiqish-chiqmasligidan qat’i nazar har doim ishlaydigan blok nomi:',
    blankTemplate: `try:\n    a = 10 / 2\n___BLANK___:\n    print("Doim ishlaydi")`,
    blankOptions: ['finally', 'except', 'else', 'always'],
    blankAnswer: 'finally',
    blankExplanation: 'finally bloki har doim bajarilishi kafolatlangan blokdir.',
    orderPrompt: 'Xavfsiz bo‘lish try / except / finally blokini tartiblang:',
    writePrompt: '10 ni 0 ga bo‘lishga urining; ZeroDivisionError chiqsa "Nol" chop etadigan try/except yozing.',
    writeStarter: `try:\n    print(10 / 0)\n# except qo'shing\n`,
    writeTests: [{ input: '10 / 0', expectedOutput: 'Nol' }],
    writeHint: 'except ZeroDivisionError: print("Nol") deb yozing.',
  }),

  buildProblem({
    id: 'foundation-08',
    sourceLabel: '0-bosqich · Noldan dars 8',
    pdfGroup: 'foundation',
    chapterNumber: 10,
    title: 'OOP: class, __init__ va self nima?',
    topic: 'OOP va Klasslar',
    difficulty: 'orta',
    statement:
      'class — obyekt yasash uchun chizma (qolip). __init__ obyekt yaratilganda birinchi ishga tushib, self ichiga uning xususiyatlarini saqlaydi.',
    code: `class Talaba:\n    def __init__(self, ism, ball):\n        self.ism = ism\n        self.ball = ball\n    def info(self):\n        return f"{self.ism}: {self.ball}"\n\nt = Talaba("Ali", 95)\nprint(t.info())`,
    expectedAnswer: 'Ali: 95',
    vocab: [
      { term: 'class', meaning: 'Obyektlar uchun qolip / shablon' },
      { term: '__init__', meaning: 'Konstruktor — yangi obyekt yaratilganda avtomatik chaqiriladi' },
      { term: 'self', meaning: 'Yaratilgan aynan o‘sha obyektning o‘ziga ishora' },
    ],
    strategySteps: [
      'Talaba("Ali", 95) chaqirilganda __init__ ishga tushadi.',
      't.ism = "Ali", t.ball = 95 sifatida obyekt ichiga saqlanadi.',
      't.info() f-string orqali "Ali: 95" qaytaradi.',
    ],
    commonMistakes: [
      'Metod parametrida birinchi self ni yozishni unutish.',
      'f"..." oldidagi f harfini unutish — aks holda {self.ism} matn bo‘lib qoladi.',
    ],
    scenes: [
      {
        title: '1. Obyekt yaratish: Talaba("Ali", 95)',
        narration:
          'Talaba("Ali", 95) chaqirilganda __init__ metodi avtomatik ishlaydi va yangi t obyektiga ism hamda ball ni yozadi.',
        activeLineIndex: 7,
        variables: [
          { name: 't.ism', value: '"Ali"', changed: true },
          { name: 't.ball', value: '95', changed: true },
        ],
        consoleOutput: [],
        visualNote: 'self = t obyekti',
      },
      {
        title: '2. t.info() metodini chaqirish',
        narration:
          't.info() obyekt ichidagi self.ism va self.ball qiymatlarini olib "Ali: 95" matnini qaytaradi.',
        activeLineIndex: 5,
        variables: [
          { name: 't.ism', value: '"Ali"' },
          { name: 't.ball', value: '95' },
        ],
        consoleOutput: ['Ali: 95'],
        visualNote: 'Chiqish: Ali: 95',
      },
    ],
    quizOptions: ['Ali: 95', '{self.ism}: {self.ball}', 'Talaba', 'Error'],
    quizCorrectIndex: 0,
    quizExplanation: 'f-string self.ism va self.ball qiymatlarini joylashtiradi: "Ali: 95".',
    blankPrompt: 'Obyekt yaratilganda avtomatik ishlaydigan konstruktor metod nomi nima?',
    blankTemplate: `class Avto:\n    def ___BLANK___(self, rang):\n        self.rang = rang`,
    blankOptions: ['__init__', '__start__', 'init', '__str__'],
    blankAnswer: '__init__',
    blankExplanation: 'Pythonda konstruktor nomi ikki pastki chiziqli __init__ bo‘ladi.',
    orderPrompt: 'Oddiy class yaratib uning qiymatini chiqaradigan dasturni yig‘ing:',
    writePrompt: 'Box klassini yozing: __init__(self, v) da self.v = v saqlansin, b = Box(7) yaratib b.v * 2 ni chop eting.',
    writeStarter: `class Box:\n    def __init__(self, v):\n        # saqlang\n\nb = Box(7)\nprint(b.v * 2)\n`,
    writeTests: [{ input: 'Box(7)', expectedOutput: '14' }],
    writeHint: 'self.v = v deb yozing.',
  }),

  buildProblem({
    id: 'foundation-09',
    sourceLabel: '0-bosqich · Noldan dars 9',
    pdfGroup: 'foundation',
    chapterNumber: 9,
    title: 'Lambda va Generator (yield / next)',
    topic: 'Generatorlar va Yopilmalar',
    difficulty: 'orta',
    statement:
      'lambda — bir qatorli nomsiz funksiya. yield esa return dan farqli ravishda qiymat berib, funksiyani xotirada pauzada ushlab turadi.',
    code: `kv = lambda x: x * x\ndef juftlar():\n    yield 2\n    yield 4\n\ng = juftlar()\nprint(kv(next(g)) + next(g))`,
    expectedAnswer: '8',
    vocab: [
      { term: 'lambda x: ...', meaning: 'def yozmasdan bir qatorli tezkor funksiya yaratadi' },
      { term: 'yield', meaning: 'Qiymat qaytarib, keyingisi chaqirilguncha joyida kutib turadi' },
      { term: 'next(g)', meaning: 'Generatordan navbatdagi bitta qiymatni oladi' },
    ],
    strategySteps: [
      'Birinchi next(g) -> 2 ni beradi.',
      'kv(2) = 2 * 2 = 4.',
      'Ikkinchi next(g) -> 4 ni beradi. 4 + 4 = 8.',
    ],
    commonMistakes: [
      'Generator tugagach yana next() chaqirish (StopIteration xatosi beradi).',
      'juftlar() ni chaqirmasdan next(juftlar) deb yozish.',
    ],
    scenes: [
      {
        title: '1. Lambda va generator obyekti',
        narration:
          'kv kichik funksiya, g = juftlar() esa generator yaratadi, lekin hali ichidagi yield ishlamagan.',
        activeLineIndex: 5,
        variables: [{ name: 'g', value: 'generator (boshlanmagan)', changed: true }],
        consoleOutput: [],
        visualNote: 'Generator navbatdagi next() ni kutmoqda',
      },
      {
        title: '2. Birinchi va ikkinchi next(g)',
        narration:
          'Birinchi next(g) 2 beradi, kv(2) esa 4 bo‘ladi. Ikkinchi next(g) davom etib 4 beradi. 4 + 4 = 8 chiqadi.',
        activeLineIndex: 6,
        variables: [
          { name: '1-next(g)', value: '2 -> kv(2)=4', changed: true },
          { name: '2-next(g)', value: '4', changed: true },
        ],
        consoleOutput: ['8'],
        visualNote: '4 + 4 = 8',
      },
    ],
    quizOptions: ['8', '6', '18', '20'],
    quizCorrectIndex: 0,
    quizExplanation: '1-next(g)=2 -> kv(2)=4; 2-next(g)=4. Jami 4 + 4 = 8.',
    blankPrompt: 'Generator funksiyada qiymat qaytarib pauza qilish kalit so‘zi nima?',
    blankTemplate: `def sanoq():\n    ___BLANK___ 10\n    ___BLANK___ 20`,
    blankOptions: ['yield', 'return', 'next', 'send'],
    blankAnswer: 'yield',
    blankExplanation: 'yield funksiyani generatorga aylantiradi va qiymatlarni ketma-ket uzatadi.',
    orderPrompt: 'Lambda yordamida sonni 3 ga ko‘paytirib chiqaruvchi kodni tartiblang:',
    writePrompt: 'uch_baravar = lambda x: x * 3 yozing va uch_baravar(5) ni chop eting.',
    writeStarter: `uch_baravar = lambda x: x * 3\n# chop eting\n`,
    writeTests: [{ input: 'x=5', expectedOutput: '15' }],
    writeHint: 'print(uch_baravar(5)) yozing.',
  }),

  buildProblem({
    id: 'foundation-10',
    sourceLabel: '0-bosqich · Noldan dars 10',
    pdfGroup: 'foundation',
    chapterNumber: 12,
    title: 'NumPy massivlari va Pandas DataFrame asoslari',
    topic: 'NumPy va Pandas',
    difficulty: 'orta',
    statement:
      'IOAI imtihonining eng muhim qismi! NumPy massivda butun ro‘yxatga birdan amal bajaradi, Pandas esa jadvallar bilan ishlaydi.',
    code: `import numpy as np\na = np.array([10, 20, 30, 40])\nfiltr = a[a > 15]\nprint(filtr.sum())`,
    expectedAnswer: '90',
    vocab: [
      { term: 'np.array([...])', meaning: 'Tezkor matematik hisoblar uchun NumPy massivi' },
      { term: 'a[a > 15]', meaning: 'Mantiqiy niqob (boolean mask): faqat 15 dan katta sonlarni oladi' },
      { term: '.sum() / .mean()', meaning: 'Massiv yoki jadval ustunining yig‘indisi va o‘rtachasi' },
    ],
    strategySteps: [
      'a = [10, 20, 30, 40].',
      'a > 15 sharti [False, True, True, True] niqobini beradi.',
      'a[a > 15] faqat True o‘rinlarni oladi: [20, 30, 40]. Yig‘indi = 90.',
    ],
    commonMistakes: [
      'Oddiy Python ro‘yxatiga [10, 20] > 15 yozib bo‘lmasligini unutish — bu faqat NumPy/Pandas da ishlaydi!',
    ],
    scenes: [
      {
        title: '1. NumPy massiv yaratish',
        narration:
          'np.array([10, 20, 30, 40]) oddiy ro‘yxatdan farqli ravishda bir vaqtning o‘zida barcha elementlarni tekshira oladi.',
        activeLineIndex: 1,
        variables: [{ name: 'a', value: 'array([10, 20, 30, 40])', changed: true }],
        consoleOutput: [],
        visualNote: '4 ta elementdan iborat massiv',
      },
      {
        title: '2. Mantiqiy niqob (a > 15)',
        narration:
          'a > 15 har bir sonni tekshiradi: 10 yo‘q, 20 ha, 30 ha, 40 ha. Natijada [20, 30, 40] saralanib olinadi.',
        activeLineIndex: 2,
        variables: [{ name: 'filtr', value: 'array([20, 30, 40])', changed: true }],
        consoleOutput: [],
        visualNote: '10 chiqib ketdi, qolganlari saqlandi',
      },
      {
        title: '3. Yig‘indini hisoblash',
        narration: '20 + 30 + 40 = 90 ekranga chiqadi.',
        activeLineIndex: 3,
        variables: [{ name: 'filtr.sum()', value: '90', changed: true }],
        consoleOutput: ['90'],
        visualNote: 'Chiqish: 90',
      },
    ],
    quizOptions: ['90', '100', '3', '[20 30 40]'],
    quizCorrectIndex: 0,
    quizExplanation: '15 dan katta sonlar 20, 30, 40; ularning yig‘indisi 90.',
    blankPrompt: 'Massivdan 25 dan kichik elementlarni ajratib olish uchun to‘g‘ri ifodani tanlang:',
    blankTemplate: `import numpy as np\na = np.array([10, 25, 30])\nprint(a[___BLANK___])`,
    blankOptions: ['a < 25', 'a.filter(25)', 'for a < 25', '25'],
    blankAnswer: 'a < 25',
    blankExplanation: 'NumPy da mantiqiy niqob kvadrat qavs ichiga yoziladi: a[a < 25].',
    orderPrompt: 'NumPy massiv yaratib uni filtrlash dasturini tartiblang:',
    writePrompt: 'a = np.array([2, 5, 8, 1]) massivida 3 dan katta sonlar yig‘indisini chop eting.',
    writeStarter: `import numpy as np\na = np.array([2, 5, 8, 1])\n# yig'indini chop eting\n`,
    writeTests: [{ input: 'a=[2,5,8,1]', expectedOutput: '13' }],
    writeHint: 'print(a[a > 3].sum()) yozing.',
  }),
];

const PDF_CHAPTER_MAP: Record<string, number> = {
  // 1-bob: Python asoslari
  'pdf2-test1': 1,
  'pdf2-test5': 1,
  'pdf2-test22': 1,
  'pdf2-test37': 1,
  'pdf2-test39': 1,
  // 2-bob: Satrlar
  'pdf1-kod2': 2,
  'pdf2-test7': 2,
  // 3-bob: Ro'yxatlar
  'pdf1-kod1': 3,
  'pdf2-test8': 3,
  'pdf2-test38': 3,
  // 4-bob: Kortej, to'plam va lug'at
  'pdf1-kod5': 4,
  'pdf2-test2': 4,
  'pdf2-test12': 4,
  'pdf2-test23': 4,
  // 5-bob: Shartlar va sikllar
  'pdf2-test3': 5,
  'pdf2-test6': 5,
  'pdf2-test25': 5,
  // 6-bob: Comprehension
  'pdf1-kod8': 6,
  'pdf2-test11': 6,
  'pdf2-test31': 6,
  // 7-bob: Funksiyalar va Rekursiya
  'pdf1-kod3': 7,
  'pdf2-kod6': 7,
  'pdf2-kod11': 7,
  'pdf2-test14': 7,
  // 8-bob: Closure va dekoratorlar
  'pdf2-kod1': 8,
  'pdf2-kod7': 8,
  'pdf2-test33': 8,
  // 9-bob: Generatorlar va iteratorlar
  'pdf1-kod7': 9,
  'pdf2-kod2': 9,
  'pdf2-test35': 9,
  'pdf2-test48': 9,
  // 10-bob: Sinflar va OOP
  'pdf2-kod3': 10,
  'pdf2-test13': 10,
  'pdf2-test29': 10,
  // 11-bob: Xatolar (try/except)
  'pdf1-kod10': 11,
  'pdf2-test15': 11,
  'pdf2-test45': 11,
  // 12-bob: NumPy
  'pdf1-kod4': 12,
  'pdf1-kod9': 12,
  'pdf2-kod4': 12,
  'pdf2-kod8': 12,
  'pdf2-kod12': 12,
  'pdf2-test9': 12,
  'pdf2-test17': 12,
  'pdf2-test27': 12,
  'pdf2-test42': 12,
  // 13-bob: Pandas
  'pdf1-kod6': 13,
  'pdf2-kod5': 13,
  'pdf2-kod10': 13,
  'pdf2-test10': 13,
  'pdf2-test21': 13,
  'pdf2-test36': 13,
  'pdf2-test46': 13,
  'pdf2-test49': 13,
};

export function getProblemChapter(problem: PythonProblem): number {
  if (
    typeof problem.chapterNumber === 'number' &&
    problem.chapterNumber >= 1 &&
    problem.chapterNumber <= 15
  ) {
    return problem.chapterNumber;
  }
  if (PDF_CHAPTER_MAP[problem.id]) {
    return PDF_CHAPTER_MAP[problem.id];
  }
  const t = problem.topic.toLowerCase();
  if (t.includes('asos')) return 1;
  if (t.includes('satr')) return 2;
  if (t.includes('ro‘yxat') || t.includes("ro'yxat")) return 3;
  if (t.includes('lug‘at') || t.includes("lug'at") || t.includes('kortej') || t.includes('to‘plam')) return 4;
  if (t.includes('shart') || t.includes('sikl')) return 5;
  if (t.includes('comprehension')) return 6;
  if (t.includes('funksiya') || t.includes('rekursiya')) return 7;
  if (t.includes('dekorator') || t.includes('yopilma') || t.includes('closure')) return 8;
  if (t.includes('generator') || t.includes('iterator')) return 9;
  if (t.includes('oop') || t.includes('klass') || t.includes('sinf')) return 10;
  if (t.includes('xato') || t.includes('try')) return 11;
  if (t.includes('pandas')) return 13;
  if (t.includes('numpy')) return 12;
  if (t.includes('ml') || t.includes('mashinaviy')) return 14;
  if (t.includes('ehtimol') || t.includes('kombinatorika')) return 15;
  return 1;
}

export const ROADMAP_STAGES: RoadmapStage[] = [
  {
    id: 'stage-1',
    order: 1,
    chapterNumber: 1,
    topic: 'Asoslar va Operatorlar',
    title: '1-bob: Python asoslari: turlar va amallar',
    subtitle: 'int, float, str, bool, None, //, %, **, ustuvorlik, round() va f-satrlar',
    levelLabel: 'Mutlaqo noldan',
    goalUz: 'Kod qanday o‘qilishini, manfiy // va % tuzog‘ini, amallar ustuvorligini va f-satrlarni o‘zlashtirasiz.',
    foundationProblemIds: ['foundation-01'],
    rules: [
      {
        title: 'Manfiy butun bo‘lish (//) va qoldiq (%)',
        codeSnippet: '-7 // 2  # -4 (pastga yaxlitlanadi)\n-7 % 3   # 2  (bo‘luvchi ishorasida)',
        explanationUz: '// nol tomon emas, pastga (-cheksizlik tomon) yaxlitlaydi. Qoldiq bo‘luvchi bilan bir xil ishorada bo‘ladi.',
      },
      {
        title: 'Amallar ustuvorligi (** o‘ngdan chapga)',
        codeSnippet: '2 ** 3 ** 2  # 2 ** 9 = 512\n3 + 2 ** 4   # 3 + 16 = 19',
        explanationUz: 'Daraja ** o‘ngdan chapga bajariladi va * / // % + - dan yuqori ustuvorlikka ega.',
      },
      {
        title: 'int(), round() va kasr aniqligi',
        codeSnippet: 'int(-7.9)  # -7 (kesadi)\nround(2.5) # 2  (juftga yaqinlashtiradi)',
        explanationUz: 'round() .5 holatida juft songa yaqinlashtiradi; float sonlarni == bilan solishtirmang.',
      },
    ],
  },
  {
    id: 'stage-2',
    order: 2,
    chapterNumber: 2,
    topic: 'Satrlar',
    title: '2-bob: Satrlar (str)',
    subtitle: 'Indeks, kesish [start:stop:step], metodlar zanjiri, immutability va ord/chr',
    levelLabel: 'Boshlang‘ich',
    goalUz: '0 dan indekslash, manfiy qadam [::-1], split/join/replace zanjirlari va satr o‘zgarmasligini bilib olasiz.',
    foundationProblemIds: ['foundation-02'],
    rules: [
      {
        title: 'Kesish s[start:stop:step]',
        codeSnippet: '"artificial"[2:6]  # "tifi" (6 kirmaydi)\n"level"[::-1]      # "level"',
        explanationUz: 'start kiradi, stop kirmaydi. Qadam -1 bo‘lsa satr teskarisiga o‘qiladi.',
      },
      {
        title: 'Metodlar zanjiri va ord()',
        codeSnippet: '"PYTHON".lower().replace("y", "i")  # "pithon"\nord("c") - 96  # 3',
        explanationUz: 'Metodlar yangi satr qaytaradi. ord("a")=97 bo‘lgani uchun ord(c)-96 alifbo o‘rnini beradi.',
      },
    ],
  },
  {
    id: 'stage-3',
    order: 3,
    chapterNumber: 3,
    topic: 'Ro‘yxatlar',
    title: '3-bob: Ro‘yxatlar (list)',
    subtitle: 'append, insert, pop, sort() vs sorted(), alias (b = a) vs copy(), zip',
    levelLabel: 'Boshlang‘ich',
    goalUz: 'Ro‘yxat metodlari, b = a havola tuzog‘i va sort() None qaytarishini amaliy mashqlarda yechasiz.',
    foundationProblemIds: ['foundation-03'],
    rules: [
      {
        title: 'sort() vs sorted()',
        codeSnippet: 'x = a.sort()     # x = None!\nb = sorted(a)    # yangi saralangan ro‘yxat',
        explanationUz: 'list.sort() joyida saralaydi va None qaytaradi. Yangi ro‘yxat kerak bo‘lsa sorted() ishlating.',
      },
      {
        title: 'Alias (b = a) vs nusxa (a.copy())',
        codeSnippet: 'b = a; b.append(4)  # a ham o‘zgaradi!\nc = a.copy()        # mustaqil nusxa',
        explanationUz: 'b = a bir xil obyektga ishora qiladi; haqiqiy nusxa uchun .copy() yoki [:] kerak.',
      },
    ],
  },
  {
    id: 'stage-4',
    order: 4,
    chapterNumber: 4,
    topic: 'Lug‘atlar',
    title: '4-bob: Kortej, to‘plam va lug‘at',
    subtitle: 'tuple (5,) tuzog‘i, set amallari (| & - ^), bo‘sh {} vs set() va dict.get()',
    levelLabel: 'Asosiy tuzilmalar',
    goalUz: 'Bitta elementli kortej (5,), set operatorlari va lug‘atda xavfsiz .get() ishlashini o‘rganasiz.',
    foundationProblemIds: ['foundation-04'],
    rules: [
      {
        title: 'Bo‘sh {} va bitta elementli kortej',
        codeSnippet: 'type({})     # dict\ntype(set())  # set\ntype((5,))   # tuple (vergul shart!)',
        explanationUz: 'Bo‘sh to‘plam uchun set() yoziladi; bitta elementli kortejda esa vergul (5,) bo‘lishi shart.',
      },
      {
        title: 'Lug‘atda xavfsiz .get()',
        codeSnippet: 'd.get("kalit", 0)  # yo‘q bo‘lsa KeyError bermaydi',
        explanationUz: 'd[kalit] xato chiqarishi mumkin, .get(kalit, standart) esa xavfsiz.',
      },
    ],
  },
  {
    id: 'stage-5',
    order: 5,
    chapterNumber: 5,
    topic: 'Shartlar va sikllar',
    title: '5-bob: Shartlar va sikllar',
    subtitle: 'if/elif/else, range() off-by-one tuzog‘i, break/continue va for...else',
    levelLabel: 'Asosiy mantiq',
    goalUz: 'range() chegaralari, while/break/continue oqimi va for...else qachon ishlashini aniq hisoblaysiz.',
    foundationProblemIds: [],
    rules: [
      {
        title: 'range(start, stop, step) chegarasi',
        codeSnippet: 'len(range(10, 55, 5))  # 9 ta son (55 kirmaydi)',
        explanationUz: 'stop qiymati hech qachon kirmaydi — off-by-one xatolaridan saqlaning.',
      },
      {
        title: 'for ... else qoidasi',
        codeSnippet: 'for i in range(3): pass\nelse: print("break bo‘lmadi")',
        explanationUz: 'Sikl ichida break ishlamasa, oxirida else bloki bajariladi.',
      },
    ],
  },
  {
    id: 'stage-6',
    order: 6,
    chapterNumber: 6,
    topic: 'Comprehension',
    title: '6-bob: Comprehension (ixcham yozuvlar)',
    subtitle: 'List, dict, set, generator ifodalar, filtr if vs A if shart else B tuzog‘i',
    levelLabel: 'O‘rta daraja',
    goalUz: 'Bir qatorli list/dict/set comprehension ifodalarini o‘qish va ikki xil if o‘rnini ajratishni o‘rganasiz.',
    foundationProblemIds: [],
    rules: [
      {
        title: 'Filtr if vs Ternary (A if ... else B)',
        codeSnippet: '[x*2 for x in range(5) if x%2==0]       # [0, 4, 8]\n[x if x>2 else 0 for x in [1,2,3,4]]    # [0, 0, 3, 4]',
        explanationUz: 'Oxiridagi if elementlarni saralaydi; for dan oldingi A if ... else B esa qiymat tanlaydi.',
      },
    ],
  },
  {
    id: 'stage-7',
    order: 7,
    chapterNumber: 7,
    topic: 'Funksiyalar',
    title: '7-bob: Funksiyalar va Rekursiya',
    subtitle: '*args/**kwargs, lst=[] xotira tuzog‘i, scope, rekursiya va lambda/map/filter',
    levelLabel: 'O‘rta daraja',
    goalUz: 'Standart o‘zgaruvchan argument (lst=[]) tuzog‘i va rekursiv funksiyalarni qo‘lda tracing qilishni o‘rganasiz.',
    foundationProblemIds: ['foundation-05', 'foundation-06'],
    rules: [
      {
        title: 'O‘zgaruvchan standart argument lst=[]',
        codeSnippet: 'def append_to(val, lst=[]):\n    lst.append(val)  # chaqiruvlar orasida umumiy!',
        explanationUz: 'Standart ro‘yxat funksiya e’lon qilinganda bir marta yaratiladi. Xavfsiz usul: lst=None.',
      },
      {
        title: 'Rekursiya va to‘xtash sharti (base case)',
        codeSnippet: 'def f(n):\n    if n <= 1: return 1\n    return n * f(n - 2)',
        explanationUz: 'Har bir chaqiruvni oxiridan boshiga qarab zanjirlab hisoblang: f(7)=7*5*3*1=105.',
      },
    ],
  },
  {
    id: 'stage-8',
    order: 8,
    chapterNumber: 8,
    topic: 'Closure va dekoratorlar',
    title: '8-bob: Closure va dekoratorlar',
    subtitle: 'Yopilma, late binding (i=i) tuzog‘i, nonlocal, @decorator va @memoize',
    levelLabel: 'Ilg‘or (IOAI)',
    goalUz: 'Sikl ichidagi lambda late binding tuzog‘ini va @decorator / @memoize qanday ishlashini o‘zlashtirasiz.',
    foundationProblemIds: [],
    rules: [
      {
        title: 'Late binding tuzog‘i vs i=i yechimi',
        codeSnippet: 'fs = [lambda: i for i in range(3)]       # [2, 2, 2]\nfs2 = [lambda i=i: i for i in range(3)]  # [0, 1, 2]',
        explanationUz: 'Closure qiymatni emas, o‘zgaruvchi nomini eslab qoladi. i=i qiymatni qotirib qo‘yadi.',
      },
      {
        title: '@dekorator yozuvi',
        codeSnippet: '@dbl\ndef add(a, b): return a + b  # add = dbl(add)',
        explanationUz: 'Dekorator funksiyani wrapper bilan o‘rab, unga qo‘shimcha amal qo‘shadi.',
      },
    ],
  },
  {
    id: 'stage-9',
    order: 9,
    chapterNumber: 9,
    topic: 'Generatorlar va Yopilmalar',
    title: '9-bob: Generatorlar va iteratorlar',
    subtitle: 'yield, next(), StopIteration, bir martalik iste’mol, islice va send()',
    levelLabel: 'Ilg‘or (IOAI)',
    goalUz: 'Generator faqat bir marta o‘qilishi, cheksiz generatorlar va .send() korutinalarini yechasiz.',
    foundationProblemIds: ['foundation-09'],
    rules: [
      {
        title: 'Bir martalik generator tuzog‘i',
        codeSnippet: 'g = (x*x for x in range(4))\nlist(g)  # [0, 1, 4, 9]\nlist(g)  # [] (bo‘sh!)',
        explanationUz: 'Generator bir marta tugagach bo‘shab qoladi; qayta o‘qish uchun funksiyani yana chaqiring.',
      },
      {
        title: 'val = yield total va .send(x)',
        codeSnippet: 'next(acc)       # birinchi yield gacha\nacc.send(10)    # val = 10 beradi',
        explanationUz: 'send() dan oldin bir marta next() chaqirish shart.',
      },
    ],
  },
  {
    id: 'stage-10',
    order: 10,
    chapterNumber: 10,
    topic: 'OOP va Klasslar',
    title: '10-bob: Sinflar va OOP',
    subtitle: 'class, __init__, self, sinf vs obyekt atributi, vorislik va dunder metodlar',
    levelLabel: 'O‘rta+',
    goalUz: 'Vorislik, sinf atributi overriding hamda __add__, __mul__, __eq__, __len__ metodlarini o‘rganasiz.',
    foundationProblemIds: ['foundation-08'],
    rules: [
      {
        title: 'Sinf atributi vs voris sinf atributi',
        codeSnippet: 'class A: x = 1\nclass B(A): pass\nB.x = 5  # A.x o‘zgarmaydi (1 qoladi)',
        explanationUz: 'B.x = 5 faqat B sinfida yangi atribut yaratadi, ota sinf A ga ta’sir qilmaydi.',
      },
      {
        title: 'Maxsus (dunder) metodlar',
        codeSnippet: '__add__ (+), __mul__ (*), __eq__ (==), __len__ (len)',
        explanationUz: '== operatorida __eq__ chaqiriladi, is esa obyektlar manzilini tekshiradi.',
      },
    ],
  },
  {
    id: 'stage-11',
    order: 11,
    chapterNumber: 11,
    topic: 'Xatolar va Try/Finally',
    title: '11-bob: Xatolarni boshqarish (try / except)',
    subtitle: 'finally va return tartibi, except Exception tuzog‘i, xato turlari, else va raise',
    levelLabel: 'O‘rta+',
    goalUz: 'try/except/else/finally bajarilish tartibi va finally ichidagi return qoidasini to‘liq o‘zlashtirasiz.',
    foundationProblemIds: ['foundation-07'],
    rules: [
      {
        title: 'finally har doim return dan oldin ishlaydi',
        codeSnippet: 'try: return 1\nfinally: print("b")  # "b" avval chiqadi!',
        explanationUz: 'Agar finally ichida ham return bo‘lsa, u try dagi return ni bekor qiladi.',
      },
      {
        title: 'Birinchi mos except g‘olib bo‘ladi',
        codeSnippet: 'except Exception: ...  # ValueError ham shu yerga tushadi',
        explanationUz: 'Aniq xato turlarini (ValueError, IndexError) umumiy Exception dan yuqorida yozing.',
      },
    ],
  },
  {
    id: 'stage-12',
    order: 12,
    chapterNumber: 12,
    topic: 'NumPy',
    title: '12-bob: NumPy: massivlar bilan ishlash',
    subtitle: 'arange/linspace, reshape/2D slicing, boolean mask, axis=0/1, cumsum, A @ B',
    levelLabel: 'IOAI Pro',
    goalUz: 'NumPy o‘qlari (axis=0 vs axis=1), einsum, cumsum/argmax va A * B vs A @ B farqini mukammal bilasiz.',
    foundationProblemIds: ['foundation-10'],
    rules: [
      {
        title: 'axis=0 (ustunlar) vs axis=1 (qatorlar)',
        codeSnippet: 'm.sum(axis=0)  # yuqoridan pastga (ustunlar yig‘indisi)\nm.sum(axis=1)  # chapdan o‘ngga (qatorlar yig‘indisi)',
        explanationUz: '"Axis yo‘qoladi": axis=0 qatorlar o‘qini yig‘ib, har ustun uchun bitta natija beradi.',
      },
      {
        title: 'Matritsa ko‘paytmasi va einsum',
        codeSnippet: 'A * B  # element-ma-element\nA @ B  # matritsa ko‘paytmasi\nnp.einsum("ij,ji->", A, B)  # trace(A @ B)',
        explanationUz: 'cumsum jamlanma yig‘indi, argmax esa eng katta qiymatning 0-asosli indeksini qaytaradi.',
      },
    ],
  },
  {
    id: 'stage-13',
    order: 13,
    chapterNumber: 13,
    topic: 'Pandas',
    title: '13-bob: Pandas: jadval ma’lumotlari',
    subtitle: 'loc/iloc, (&)/(|) qavs tuzog‘i, groupby, fillna/dropna, merge, rolling/pivot',
    levelLabel: 'IOAI Pro',
    goalUz: 'DataFrame filtrlash, groupby agg, fillna imputatsiyasi, inner merge va rolling/shift/rank/pivot masalalarini yechasiz.',
    foundationProblemIds: [],
    rules: [
      {
        title: 'Pandas filtrlashda qavs va & / | shart!',
        codeSnippet: 'df[(df["a"] > 1) & (df["b"] < 5)]',
        explanationUz: 'Pandasda and/or ishlamaydi — & va | yozing hamda har bir shartni qavs ichiga oling.',
      },
      {
        title: 'groupby, fillna va merge',
        codeSnippet: 'df.groupby("g")["v"].sum()\npd.merge(a, b, on="id", how="inner")',
        explanationUz: 'inner merge faqat ikkala jadvalda bor kalitlarni qoldiradi; fillna(0) NaN ni almashtiradi.',
      },
    ],
  },
  {
    id: 'stage-14',
    order: 14,
    chapterNumber: 14,
    topic: 'ML formulalari Python‘da',
    title: '14-bob: Mashinaviy o‘qitish formulalari Python‘da',
    subtitle: 'Min-Max, Z-score, Stratified split, Precision/Recall/F1, MSE, ReLU, Gradient Descent',
    levelLabel: 'IOAI ML',
    goalUz: 'IOAI ML masalalaridagi barcha formulalarni Python va NumPy da tez hisoblashni o‘rganasiz.',
    foundationProblemIds: [],
    rules: [
      {
        title: 'Min-Max, Stratified va Precision',
        codeSnippet: '(x - x.min()) / (x.max() - x.min())\nprec = TP / (TP + FP)',
        explanationUz: 'Min-Max [0, 1] oralig‘iga o‘tkazadi; Stratified split har bir sinf ulushini saqlaydi.',
      },
      {
        title: 'ReLU va Gradient Tushish',
        codeSnippet: 'np.maximum(0, x)  # ReLU\nw_new = w - lr * grad',
        explanationUz: 'ReLU manfiy qiymatlarni 0 qiladi; Gradient descent esa vaznni -lr * grad ga kamaytiradi.',
      },
    ],
  },
  {
    id: 'stage-15',
    order: 15,
    chapterNumber: 15,
    topic: 'Ehtimollik va Kombinatorika',
    title: '15-bob: Ehtimollik va kombinatorika Python‘da',
    subtitle: 'math.comb/perm, itertools, Fraction, shartli ehtimollik, Bayes, Monte-Karlo',
    levelLabel: 'IOAI Matematika',
    goalUz: 'Kombinatorika va ehtimollik masalalarini qo‘lda yechish bilan birga Python va Fraction orqali aniq tekshirasiz.',
    foundationProblemIds: [],
    rules: [
      {
        title: 'math.comb vs math.perm va itertools',
        codeSnippet: 'math.comb(8, 3)  # tartib muhim emas (56)\nlen(set(permutations("LEVEL")))  # 30',
        explanationUz: 'permutations barcha tartiblashlarni, set() esa takrorlanuvchi harflar dublikatini olib tashlaydi.',
      },
      {
        title: 'Aniq kasr (Fraction) va product',
        codeSnippet: 'Fraction(1, 6) + Fraction(1, 3)  # 1/2',
        explanationUz: 'itertools.product(..., repeat=2) ikki kubikning barcha 36 ta natijasini soniyada sanaydi.',
      },
    ],
  },
];

