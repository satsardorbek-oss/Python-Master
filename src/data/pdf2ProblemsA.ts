import { PythonProblem } from '../types';
import { buildProblem } from './problemBuilder';

export const PDF2_PROBLEMS_A: PythonProblem[] = [
  buildProblem({
    id: 'pdf2-kod1',
    sourceLabel: '2-PDF · Python kod · Kod 1',
    pdfGroup: 'pdf2',
    title: 'Lambda va standart argument (i=i) yopilmasi',
    topic: 'Generatorlar va Yopilmalar',
    difficulty: 'qiyin',
    statement: 'Quyidagi lambda funksiyalar ro‘yxatining natijasi nima?',
    code: `def make_funcs():
    return [lambda x, i=i: x ** i for i in range(1, 4)]

fns = make_funcs()
print(fns[0](2) + fns[1](2) + fns[2](2))`,
    expectedAnswer: '14',
    vocab: [
      { term: 'lambda', meaning: 'Bir qatorli nomsiz funksiya' },
      { term: 'i=i', meaning: 'Siklning joriy qiymatini shu zahoti saqlab qolish' },
    ],
    strategySteps: [
      'range(1, 4) → i = 1, 2, 3.',
      'i=i standart argumenti har bir lambda uchun o‘z i sini muzlatadi: 1, 2, 3.',
      'fns[0](2) = 2¹ = 2, fns[1](2) = 2² = 4, fns[2](2) = 2³ = 8.',
      '2 + 4 + 8 = 14.',
    ],
    commonMistakes: [
      'i=i ni sezmay, hamma lambda oxirgi i=3 ni oladi deb o‘ylash (i=i aynan kechiktirilgan bog‘lanishni hal qiladi!).',
    ],
    scenes: [
      {
        title: '1. Uchta lambda funksiyani yaratish',
        narration: 'make_funcs sikl orqali i = 1, 2, 3 uchun uchta lambda funksiya yaratadi. i teng i yozilgani uchun har bir lambda o‘zining alohida i qiymatini saqlab qoladi.',
        activeLineIndex: 1,
        variables: [
          { name: 'fns[0]', value: 'lambda x, i=1: x**1', changed: true },
          { name: 'fns[1]', value: 'lambda x, i=2: x**2', changed: true },
          { name: 'fns[2]', value: 'lambda x, i=3: x**3', changed: true },
        ],
        consoleOutput: [],
        visualNote: 'i=i har bir lambdada o‘z qiymatini ushlab qoladi',
      },
      {
        title: '2. Har bir funksiyani x=2 bilan chaqirish',
        narration: 'fns 0 ning 2 dagi qiymati 2 ning 1-darajasi ya’ni 2. fns 1 ning qiymati 2 ning kvadrati 4. fns 2 esa 2 ning kubi 8.',
        activeLineIndex: 4,
        variables: [
          { name: 'fns[0](2)', value: '2', changed: true },
          { name: 'fns[1](2)', value: '4', changed: true },
          { name: 'fns[2](2)', value: '8', changed: true },
        ],
        consoleOutput: [],
        visualNote: '2¹ + 2² + 2³ = 2 + 4 + 8',
      },
      {
        title: '3. Yig‘indi chop etilishi',
        narration: '2 + 4 + 8 yig‘indisi 14 ga teng. Ekranga 14 chiqadi.',
        activeLineIndex: 4,
        variables: [{ name: 'natija', value: '14', changed: true }],
        consoleOutput: ['14'],
        visualNote: 'Javob: 14',
      },
    ],
    quizOptions: ['14', '24', '12', '8'],
    quizCorrectIndex: 0,
    quizExplanation: 'i=i har bir lambda ga 1, 2, 3 darajalarini saqlaydi: 2 + 4 + 8 = 14.',
    blankPrompt: 'Lambda sikl o‘zgaruvchisini shu zahoti saqlab qolishi uchun bo‘sh joyni to‘ldiring:',
    blankTemplate: `def make_funcs():
    return [lambda x, ___BLANK___: x ** i for i in range(1, 4)]`,
    blankOptions: ['i=i', 'i=0', 'x=i', 'i'],
    blankAnswer: 'i=i',
    blankExplanation: 'Standart argument i=i har bir iteratsiyada joriy i qiymatini ushlab qoladi.',
    orderPrompt: 'Lambda ro‘yxati kodini tartiblang:',
    writePrompt: '1 dan `k` gacha bo‘lgan darajalarni qaytaruvchi lambda ro‘yxati tuzing va `x` uchun ularning yig‘indisini hisoblang.',
    writeStarter: `def daraja_yigindi(x, k):
    pass

print(daraja_yigindi(2, 3))`,
    writeTests: [{ input: 'x=2, k=3', expectedOutput: '14' }],
    writeHint: 'fns = [lambda v, i=i: v ** i for i in range(1, k + 1)]; return sum(f(x) for f in fns)',
  }),

  buildProblem({
    id: 'pdf2-kod2',
    sourceLabel: '2-PDF · Python kod · Kod 2',
    pdfGroup: 'pdf2',
    title: 'Generatorga .send() bilan qiymat uzatish',
    topic: 'Generatorlar va Yopilmalar',
    difficulty: 'qiyin',
    statement: 'Ushbu accumulator generatori .send() chaqiruvlaridan keyin nimani chop etadi?',
    code: `def accumulator():
    total = 0
    while True:
        val = yield total
        if val is not None:
            total += val

gen = accumulator()
next(gen)
gen.send(10)
gen.send(5)
print(gen.send(3))`,
    expectedAnswer: '18',
    vocab: [
      { term: 'next(gen)', meaning: 'Generatorni birinchi yield gacha ishga tushirish' },
      { term: 'gen.send(x)', meaning: 'yield ga x qiymatini uzatib, keyingi yield gacha davom etish' },
    ],
    strategySteps: [
      'next(gen): total=0 qaytariladi va yield total joyida to‘xtaydi.',
      'gen.send(10): val=10 bo‘ladi → total = 0 + 10 = 10, keyingi yield 10 qaytaradi.',
      'gen.send(5): val=5 → total = 15.',
      'gen.send(3): val=3 → total = 18 va print(18) chiqadi.',
    ],
    commonMistakes: [
      'next(gen) ni unutib birinchi send(10) xato beradi deb o‘ylash — bu yerda next(gen) oldindan chaqirilgan.',
    ],
    scenes: [
      {
        title: '1. Generatorni ishga tushirish: next(gen)',
        narration: 'gen = accumulator() generator yaratadi. next(gen) uni birinchi yield total qatorigacha yurgizadi. total hali 0.',
        activeLineIndex: 8,
        variables: [{ name: 'total', value: '0', changed: true }],
        consoleOutput: [],
        visualNote: 'Boshlang‘ich holat: total = 0',
      },
      {
        title: '2. gen.send(10) va gen.send(5)',
        narration: 'gen.send(10) bilan val 10 ga teng bo‘ladi va total ga qo‘shilib 10 bo‘ladi. Keyin gen.send(5) bilan total 15 ga yetadi.',
        activeLineIndex: 10,
        variables: [
          { name: 'val', value: '5', changed: true },
          { name: 'total', value: '15', changed: true },
        ],
        consoleOutput: [],
        visualNote: '0 + 10 = 10 → 10 + 5 = 15',
      },
      {
        title: '3. print(gen.send(3))',
        narration: 'Oxirgi gen.send(3) 15 ga 3 ni qo‘shadi va total 18 bo‘lib yield orqali qaytadi. Ekranga 18 chop etiladi.',
        activeLineIndex: 11,
        variables: [{ name: 'total', value: '18', changed: true }],
        consoleOutput: ['18'],
        visualNote: '15 + 3 = 18 → Javob: 18',
      },
    ],
    quizOptions: ['18', '15', '10', '3'],
    quizCorrectIndex: 0,
    quizExplanation: '10 + 5 + 3 = 18. Har bir send() qiymati total ga qo‘shilib boradi.',
    blankPrompt: 'Generatorga qiymat yuboruvchi metod nomini tanlang:',
    blankTemplate: `gen = accumulator()
next(gen)
gen.___BLANK___(10)
print(gen.send(8))`,
    blankOptions: ['send', 'push', 'emit', 'next'],
    blankAnswer: 'send',
    blankExplanation: 'Generatorga tashqaridan qiymat uzatish uchun .send() metodi ishlatiladi.',
    orderPrompt: 'Accumulator generatori chaqiruvlarini tartiblang:',
    writePrompt: 'Har safar yuborilgan sonni ko‘paytirib boradigan (boshlang‘ich qiymati 1) `multiplikator()` generatorini yozing.',
    writeStarter: `def multiplikator():
    total = 1
    while True:
        val = yield total
        if val is not None:
            pass

g = multiplikator()
next(g)
g.send(2)
print(g.send(5))`,
    writeTests: [{ input: 'send(2), send(5)', expectedOutput: '10' }],
    writeHint: 'total *= val qatorini yozing.',
  }),

  buildProblem({
    id: 'pdf2-kod3',
    sourceLabel: '2-PDF · Python kod · Kod 3',
    pdfGroup: 'pdf2',
    title: 'Vektor klassida operatorlarni qayta yuklash',
    topic: 'OOP va Klasslar',
    difficulty: 'qiyin',
    statement: 'Quyidagi Vec klassi bilan bajarilgan vektor amallari natijasi nima?',
    code: `class Vec:
    def __init__(self, x, y): self.x=x; self.y=y
    def __add__(self, o): return Vec(self.x+o.x, self.y+o.y)
    def __mul__(self, s): return Vec(self.x*s, self.y*s)
    def dot(self, o): return self.x*o.x + self.y*o.y

v = (Vec(1, 2) + Vec(3, 4)) * 2
print(v.dot(Vec(1, 1)))`,
    expectedAnswer: '20',
    vocab: [
      { term: '__add__', meaning: '+ operatorining xatti-harakatini belgilaydi' },
      { term: '__mul__', meaning: '* operatorining xatti-harakatini belgilaydi' },
      { term: 'dot', meaning: 'Ikki vektorning skalyar ko‘paytmasi' },
    ],
    strategySteps: [
      'Vec(1, 2) + Vec(3, 4) → __add__ ishlaydi → Vec(4, 6).',
      'Vec(4, 6) * 2 → __mul__ ishlaydi → Vec(8, 12).',
      'v.dot(Vec(1, 1)) = 8×1 + 12×1 = 20.',
    ],
    commonMistakes: [
      'Qavs ichidagi qo‘shishni bajarmasdan 2 ga ko‘paytirish.',
    ],
    scenes: [
      {
        title: '1. Vektorlarni qo‘shish: __add__',
        narration: 'Vec(1, 2) + Vec(3, 4) bajarilganda __add__ metodi chaqiriladi: x lar qo‘shiladi 1+3=4, y lar qo‘shiladi 2+4=6.',
        activeLineIndex: 2,
        variables: [{ name: 'sum_vec', value: 'Vec(4, 6)', changed: true }],
        consoleOutput: [],
        visualNote: '(1, 2) + (3, 4) = (4, 6)',
      },
      {
        title: '2. Songa ko‘paytirish: __mul__',
        narration: 'Keyin * 2 amali __mul__ metodini chaqiradi: 4×2=8 va 6×2=12. Demak v = Vec(8, 12).',
        activeLineIndex: 3,
        variables: [{ name: 'v', value: 'Vec(8, 12)', changed: true }],
        consoleOutput: [],
        visualNote: 'Vec(4, 6) * 2 = Vec(8, 12)',
      },
      {
        title: '3. Skalyar ko‘paytma: dot()',
        narration: 'Oxirida v.dot(Vec(1, 1)) chaqiriladi: 8×1 + 12×1 = 20. Natija 20 chop etiladi.',
        activeLineIndex: 7,
        variables: [{ name: 'dot', value: '20', changed: true }],
        consoleOutput: ['20'],
        visualNote: '8*1 + 12*1 = 20',
      },
    ],
    quizOptions: ['20', '10', '14', '24'],
    quizCorrectIndex: 0,
    quizExplanation: 'Vec(4, 6) * 2 = Vec(8, 12); (1, 1) bilan dot = 8 + 12 = 20.',
    blankPrompt: '+ operatorini qo‘llab-quvvatlash uchun maxsus dunder metod nomini tanlang:',
    blankTemplate: `class Vec:
    def __init__(self, x, y): self.x=x; self.y=y
    def ___BLANK___(self, o): return Vec(self.x+o.x, self.y+o.y)`,
    blankOptions: ['__add__', '__plus__', '__sum__', '__concat__'],
    blankAnswer: '__add__',
    blankExplanation: 'Python da + operatori __add__ metodi orqali aniqlanadi.',
    orderPrompt: 'Vec klassi kodini tartiblang:',
    writePrompt: 'Ikki vektor ayirmasi uchun `__sub__` metodini qo‘shing va `Vec(5, 7) - Vec(2, 3)` ning `x + y` yig‘indisini chiqaring.',
    writeStarter: `class Vec:
    def __init__(self, x, y):
        self.x = x
        self.y = y
    def __sub__(self, o):
        pass

r = Vec(5, 7) - Vec(2, 3)
print(r.x + r.y)`,
    writeTests: [{ input: 'Vec(5,7) - Vec(2,3)', expectedOutput: '7' }],
    writeHint: 'return Vec(self.x - o.x, self.y - o.y)',
  }),

  buildProblem({
    id: 'pdf2-kod4',
    sourceLabel: '2-PDF · Python kod · Kod 4',
    pdfGroup: 'pdf2',
    title: 'NumPy matritsa bosh diagonali ko‘paytmasi',
    topic: 'NumPy va Pandas',
    difficulty: 'orta',
    statement: '3×3 matritsa diagonal elementlarining ko‘paytmasi nimaga teng?',
    code: `import numpy as np
a = np.arange(1, 10).reshape(3, 3)
print(int(np.prod(np.diag(a))))`,
    expectedAnswer: '45',
    vocab: [
      { term: 'np.diag(a)', meaning: 'Matritsaning bosh diagonalini oladi' },
      { term: 'np.prod()', meaning: 'Barcha elementlar ko‘paytmasi' },
    ],
    strategySteps: [
      'np.arange(1, 10) → 1 dan 9 gacha sonlar.',
      'reshape(3, 3) → [[1,2,3], [4,5,6], [7,8,9]].',
      'np.diag(a) → [1, 5, 9].',
      'np.prod([1, 5, 9]) = 1 × 5 × 9 = 45.',
    ],
    commonMistakes: [
      'Diagonal yig‘indisini (15) ko‘paytma (45) bilan adashtirish.',
    ],
    scenes: [
      {
        title: '1. 3×3 matritsa hosil qilish',
        narration: '1 dan 9 gacha sonlar 3×3 matritsaga joylanadi: 1-qator 1,2,3; 2-qator 4,5,6; 3-qator 7,8,9.',
        activeLineIndex: 1,
        variables: [{ name: 'a', value: '[[1,2,3],[4,5,6],[7,8,9]]', changed: true }],
        consoleOutput: [],
        visualNote: '3×3 matritsa tayyor',
      },
      {
        title: '2. Bosh diagonalni ajratish: np.diag(a)',
        narration: 'np.diag(a) bosh diagonal elementlarini ajratib oladi: bular 1, 5 va 9.',
        activeLineIndex: 2,
        variables: [{ name: 'diag', value: '[1, 5, 9]', changed: true }],
        consoleOutput: [],
        visualNote: 'Bosh diagonal: 1, 5, 9',
      },
      {
        title: '3. Ko‘paytmani hisoblash',
        narration: 'np.prod 1, 5 va 9 ni ko‘paytiradi: 1 × 5 × 9 = 45.',
        activeLineIndex: 2,
        variables: [{ name: 'prod', value: '45', changed: true }],
        consoleOutput: ['45'],
        visualNote: '1 × 5 × 9 = 45',
      },
    ],
    quizOptions: ['45', '15', '362880', '105'],
    quizCorrectIndex: 0,
    quizExplanation: 'Bosh diagonal elementlari 1, 5, 9. Ko‘paytma 1 * 5 * 9 = 45.',
    blankPrompt: 'Massiv elementlari ko‘paytmasini hisoblaydigan NumPy funksiyasini tanlang:',
    blankTemplate: `import numpy as np
a = np.arange(1, 10).reshape(3, 3)
print(int(np.___BLANK___(np.diag(a))))`,
    blankOptions: ['prod', 'sum', 'mul', 'dot'],
    blankAnswer: 'prod',
    blankExplanation: 'np.prod() barcha elementlarni bir-biriga ko‘paytiradi.',
    orderPrompt: 'NumPy diagonal ko‘paytma kodini tartiblang:',
    writePrompt: 'Kvadrat 2D ro‘yxatning bosh diagonal elementlari ko‘paytmasini topuvchi `diag_kopaytma(mat)` funksiyasini yozing.',
    writeStarter: `def diag_kopaytma(mat):
    pass

print(diag_kopaytma([[1,2,3],[4,5,6],[7,8,9]]))`,
    writeTests: [{ input: '3x3 1..9', expectedOutput: '45' }],
    writeHint: 'res = 1; for i in range(len(mat)): res *= mat[i][i]; return res',
  }),

  buildProblem({
    id: 'pdf2-kod5',
    sourceLabel: '2-PDF · Python kod · Kod 5',
    pdfGroup: 'pdf2',
    title: 'Pandas rolling(3), shift(-1) va dropna()',
    topic: 'NumPy va Pandas',
    difficulty: 'qiyin',
    statement: 'Sirpanuvchi oyna (rolling) va siljitishdan keyingi yig‘indi qancha?',
    code: `import pandas as pd
df = pd.DataFrame({"v": [1, 2, 4, 8, 16]})
result = df["v"].rolling(3).sum().shift(-1).dropna()
print(int(result.sum()))`,
    expectedAnswer: '49',
    vocab: [
      { term: 'rolling(3).sum()', meaning: 'Har 3 ta ketma-ket elementning sirpanuvchi yig‘indisi' },
      { term: 'shift(-1)', meaning: 'Qiymatlarni 1 qator yuqoriga siljitish' },
      { term: 'dropna()', meaning: 'Bo‘sh (NaN) qiymatlarni olib tashlash' },
    ],
    strategySteps: [
      'rolling(3).sum(): [NaN, NaN, 1+2+4=7, 2+4+8=14, 4+8+16=28].',
      'shift(-1): [NaN, 7, 14, 28, NaN].',
      'dropna(): [7, 14, 28] qoladi.',
      'Yig‘indi: 7 + 14 + 28 = 49.',
    ],
    commonMistakes: [
      'shift(-1) ni pastga siljitish deb tushunish — manfiy siljish yuqoriga suradi, lekin baribir NaN lar tashlangach [7, 14, 28] qoladi.',
    ],
    scenes: [
      {
        title: '1. Sirpanuvchi oyna: rolling(3).sum()',
        narration: 'Ketma-ket 3 ta sondan yig‘indilar olinadi: birinchi ikki o‘rinda 3 ta son yetishmagani uchun NaN, keyin 1+2+4=7, 2+4+8=14 va 4+8+16=28 hosil bo‘ladi.',
        activeLineIndex: 2,
        variables: [{ name: 'rolling', value: '[NaN, NaN, 7, 14, 28]', changed: true }],
        consoleOutput: [],
        visualNote: '3 talik oynalar: 7, 14, 28',
      },
      {
        title: '2. shift(-1) va dropna()',
        narration: 'shift(-1) ro‘yxatni 1 pog‘ona yuqoriga suradi, dropna esa barcha NaN qiymatlarni olib tashlaydi. Qolgan sonlar: 7, 14, 28.',
        activeLineIndex: 2,
        variables: [{ name: 'result', value: '[7, 14, 28]', changed: true }],
        consoleOutput: [],
        visualNote: 'NaN lar tozalandi → [7, 14, 28]',
      },
      {
        title: '3. Yakuniy yig‘indi',
        narration: '7 + 14 + 28 = 49. Ekranga 49 chiqadi.',
        activeLineIndex: 3,
        variables: [{ name: 'sum', value: '49', changed: true }],
        consoleOutput: ['49'],
        visualNote: '7 + 14 + 28 = 49',
      },
    ],
    quizOptions: ['49', '31', '42', '28'],
    quizCorrectIndex: 0,
    quizExplanation: 'Sirpanuvchi yig‘indilar 7, 14, 28. Yig‘indisi 49.',
    blankPrompt: 'NaN qiymatlarni o‘chiradigan Pandas metodini tanlang:',
    blankTemplate: `result = df["v"].rolling(3).sum().shift(-1).___BLANK___()
print(int(result.sum()))`,
    blankOptions: ['dropna', 'fillna', 'isnull', 'clear'],
    blankAnswer: 'dropna',
    blankExplanation: 'dropna() bo‘sh (NaN) qatorlarni olib tashlaydi.',
    orderPrompt: 'Pandas rolling kodini tartiblang:',
    writePrompt: 'Berilgan ro‘yxatda har 3 ta ketma-ket element yig‘indisidan iborat ro‘yxat qaytaruvchi `oyna3(nums)` funksiyasini yozing.',
    writeStarter: `def oyna3(nums):
    pass

print(sum(oyna3([1, 2, 4, 8, 16])))`,
    writeTests: [{ input: '[1, 2, 4, 8, 16]', expectedOutput: '49' }],
    writeHint: 'return [sum(nums[i:i+3]) for i in range(len(nums) - 2)]',
  }),

  buildProblem({
    id: 'pdf2-kod6',
    sourceLabel: '2-PDF · Python kod · Kod 6',
    pdfGroup: 'pdf2',
    title: 'O‘zgaruvchan (mutable) standart argument tuzog‘i',
    topic: 'Funksiyalar',
    difficulty: 'qiyin',
    statement: 'Standart ro‘yxat lst=[] berilgan funksiyani 3 marta chaqirganda natija nima bo‘ladi?',
    code: `def append_to(val, lst=[]):
    lst.append(val)
    return len(lst)

append_to(1)
append_to(2)
print(append_to(3))`,
    expectedAnswer: '3',
    vocab: [
      { term: 'Mutable default', meaning: 'Funksiya aniqlanganda faqat 1 marta yaratiladigan standart ro‘yxat' },
    ],
    strategySteps: [
      'Python da lst=[] standart qiymati funksiya chaqirilganda emas, def o‘qilganda BIR MARTA yaratiladi.',
      '1-chaqiruv append_to(1): lst = [1], len = 1.',
      '2-chaqiruv append_to(2): o‘sha lst ga qo‘shiladi → [1, 2], len = 2.',
      '3-chaqiruv append_to(3): lst = [1, 2, 3], len = 3.',
    ],
    commonMistakes: [
      'Har chaqiruvda yangi bo‘sh [] ro‘yxat ochiladi deb 1 javobini belgilash.',
    ],
    scenes: [
      {
        title: '1. Funksiya ta’rifi va yashirin ro‘yxat',
        narration: 'Diqqat! Python def append_to ni o‘qigan paytda xotirada bitta lst ro‘yxatini yaratib qo‘yadi va keyingi chaqiruvlarda ham o‘sha ro‘yxatdan foydalanadi.',
        activeLineIndex: 0,
        variables: [{ name: 'umumiy_lst', value: '[]', changed: true }],
        consoleOutput: [],
        visualNote: 'lst=[] faqat 1 marta yaratiladi!',
      },
      {
        title: '2. Birinchi va ikkinchi chaqiruv',
        narration: 'append_to(1) ro‘yxatga 1 ni qo‘shadi. append_to(2) esa yangi ro‘yxat ochmaydi, balki o‘sha [1] ning oxiriga 2 ni qo‘shadi!',
        activeLineIndex: 5,
        variables: [{ name: 'umumiy_lst', value: '[1, 2]', changed: true }],
        consoleOutput: [],
        visualNote: 'append_to(2) → [1, 2]',
      },
      {
        title: '3. Uchinchi chaqiruv va uzunlik',
        narration: 'append_to(3) ro‘yxatni [1, 2, 3] ga aylantiradi va len(lst) ya’ni 3 ni qaytaradi.',
        activeLineIndex: 6,
        variables: [{ name: 'umumiy_lst', value: '[1, 2, 3]', changed: true }, { name: 'len', value: '3', changed: true }],
        consoleOutput: ['3'],
        visualNote: 'Javob: 3',
      },
    ],
    quizOptions: ['3', '1', '2', 'Xato (Error)'],
    quizCorrectIndex: 0,
    quizExplanation: 'Standart ro‘yxat barcha chaqiruvlar uchun umumiy bo‘lib qoladi: [1, 2, 3], uzunligi 3.',
    blankPrompt: 'Bu tuzoqdan qochish uchun standart qiymat sifatida odatda nima qo‘yiladi?',
    blankTemplate: `def append_to(val, lst=___BLANK___):
    if lst is None:
        lst = []
    lst.append(val)
    return lst`,
    blankOptions: ['None', '[]', '{}', '()'],
    blankAnswer: 'None',
    blankExplanation: 'Har chaqiruvda yangi ro‘yxat ochish uchun lst=None ishlatiladi.',
    orderPrompt: 'Mutable default kodini tartiblang:',
    writePrompt: 'Har safar yangi toza ro‘yxat bilan ishlaydigan to‘g‘ri `xavfsiz_qosh(val, lst=None)` funksiyasini yozing.',
    writeStarter: `def xavfsiz_qosh(val, lst=None):
    pass

print(len(xavfsiz_qosh(1)))
print(len(xavfsiz_qosh(2)))`,
    writeTests: [{ input: 'two calls', expectedOutput: '1\n1' }],
    writeHint: 'if lst is None: lst = []; lst.append(val); return lst',
  }),

  buildProblem({
    id: 'pdf2-kod7',
    sourceLabel: '2-PDF · Python kod · Kod 7',
    pdfGroup: 'pdf2',
    title: 'Ichki funksiya yopilmasi va captured=i',
    topic: 'Generatorlar va Yopilmalar',
    difficulty: 'qiyin',
    statement: 'outer(4) qaytargan funksiyalarga 3 uzatilganda yig‘indi qancha bo‘ladi?',
    code: `def outer(n):
    results = []
    for i in range(n):
        def inner(x, captured=i):
            return x * captured + captured ** 2
        results.append(inner)
    return results

fns = outer(4)
print(sum(f(3) for f in fns))`,
    expectedAnswer: '32',
    vocab: [
      { term: 'Closure', meaning: 'Tashqi muhit o‘zgaruvchilarini eslab qoluvchi ichki funksiya' },
    ],
    strategySteps: [
      'i = 0, 1, 2, 3 uchun 4 ta inner funksiya yaratiladi.',
      'captured=i tufayli har biri o‘z i sini saqlaydi.',
      'x = 3 qo‘yamiz: 3*i + i².',
      'i=0: 0; i=1: 4; i=2: 10; i=3: 18 → 0 + 4 + 10 + 18 = 32.',
    ],
    commonMistakes: [
      'i=3 bilan 4 marta hisoblab qo‘yish (captured=i bu yerda to‘g‘ri ushlab qolgan).',
    ],
    scenes: [
      {
        title: '1. outer(4) ichida 4 ta funksiya yaratish',
        narration: 'outer(4) chaqirilganda i = 0, 1, 2, 3 bo‘ylab sikl aylanadi va har bir qadamda captured=i qiymati bilan inner funksiyasi saqlanadi.',
        activeLineIndex: 3,
        variables: [{ name: 'captured qiymatlari', value: '0, 1, 2, 3', changed: true }],
        consoleOutput: [],
        visualNote: '4 ta funksiya: captured = 0, 1, 2, 3',
      },
      {
        title: '2. Har bir f(3) ni hisoblash',
        narration: 'Formula 3 * captured + captured kvadrat. 0 uchun 0, 1 uchun 3+1=4, 2 uchun 6+4=10, 3 uchun 9+9=18 chiqadi.',
        activeLineIndex: 4,
        variables: [
          { name: 'f0(3), f1(3)', value: '0, 4', changed: true },
          { name: 'f2(3), f3(3)', value: '10, 18', changed: true },
        ],
        consoleOutput: [],
        visualNote: '0 + 4 + 10 + 18',
      },
      {
        title: '3. Yig‘indi: 32',
        narration: '0 + 4 + 10 + 18 = 32. Ekranga 32 chiqadi.',
        activeLineIndex: 9,
        variables: [{ name: 'sum', value: '32', changed: true }],
        consoleOutput: ['32'],
        visualNote: 'Javob: 32',
      },
    ],
    quizOptions: ['32', '72', '18', '28'],
    quizCorrectIndex: 0,
    quizExplanation: '0 + 4 + 10 + 18 = 32.',
    blankPrompt: 'Ichki funksiyada joriy i ni saqlab qolish uchun parametrni to‘ldiring:',
    blankTemplate: `    for i in range(n):
        def inner(x, ___BLANK___):
            return x * captured + captured ** 2`,
    blankOptions: ['captured=i', 'captured=0', 'i=x', 'captured'],
    blankAnswer: 'captured=i',
    blankExplanation: 'captured=i har bir inner funksiyaga joriy i ni nusxalab beradi.',
    orderPrompt: 'Yopilma (closure) kodini tartiblang:',
    writePrompt: 'Har bir i (0..n-1) uchun `x + i*i` ni qaytaruvchi funksiyalar ro‘yxatini yasab, `x=5, n=3` uchun yig‘indini chiqaring.',
    writeStarter: `def tuz_va_yig(x, n):
    pass

print(tuz_va_yig(5, 3))`,
    writeTests: [{ input: 'x=5, n=3', expectedOutput: '20' }],
    writeHint: '0->5, 1->6, 2->9 => 20',
  }),

  buildProblem({
    id: 'pdf2-kod8',
    sourceLabel: '2-PDF · Python kod · Kod 8',
    pdfGroup: 'pdf2',
    title: 'np.einsum("ij,ji->", a, b) matritsa izi',
    topic: 'NumPy va Pandas',
    difficulty: 'qiyin',
    statement: 'Eynshteyn yig‘indisi einsum("ij,ji->", a, b) qanday son beradi?',
    code: `import numpy as np
a = np.array([[1, 2], [3, 4]])
b = np.array([[5, 6], [7, 8]])
print(int(np.einsum('ij,ji->', a, b)))`,
    expectedAnswer: '69',
    vocab: [
      { term: 'einsum("ij,ji->")', meaning: 'a[i,j] * b[j,i] larning barcha i,j bo‘yicha yig‘indisi (trace(a @ b))' },
    ],
    strategySteps: [
      '"ij,ji->" barcha i, j juftliklari uchun a[i,j] * b[j,i] ni qo‘shishni anglatadi.',
      'i=0,j=0: 1*5=5; i=0,j=1: 2*7=14; i=1,j=0: 3*6=18; i=1,j=1: 4*8=32.',
      'Yig‘indi: 5 + 14 + 18 + 32 = 69 (yoki trace(a @ b) = 19 + 50 = 69).',
    ],
    commonMistakes: [
      'Elementma-element ko‘paytirish (ij,ij-> = 70) bilan aralashtirib yuborish.',
    ],
    scenes: [
      {
        title: '1. Indekslar ma’nosi: ij va ji',
        narration: 'ij,ji-> degani a matritsadan i,j elementini, b matritsadan esa j,i ya’ni simmetrik o‘rindagi elementni olib ko‘paytirib qo‘shish deganidir.',
        activeLineIndex: 3,
        variables: [
          { name: 'a', value: '[[1,2],[3,4]]', changed: true },
          { name: 'b', value: '[[5,6],[7,8]]', changed: true },
        ],
        consoleOutput: [],
        visualNote: '∑ a[i,j] * b[j,i]',
      },
      {
        title: '2. To‘rtta ko‘paytmani hisoblash',
        narration: '1×5 = 5, 2×7 = 14, 3×6 = 18 va 4×8 = 32. Bu a ko‘paytiruv b matritsaning diagonal yig‘indisi (19 + 50) bilan bir xil.',
        activeLineIndex: 3,
        variables: [{ name: 'ko‘paytmalar', value: '5, 14, 18, 32', changed: true }],
        consoleOutput: [],
        visualNote: '5 + 14 + 18 + 32',
      },
      {
        title: '3. Yakuniy yig‘indi',
        narration: '5 + 14 + 18 + 32 = 69. Ekranga 69 chiqadi.',
        activeLineIndex: 3,
        variables: [{ name: 'natija', value: '69', changed: true }],
        consoleOutput: ['69'],
        visualNote: 'Javob: 69',
      },
    ],
    quizOptions: ['69', '70', '65', '50'],
    quizCorrectIndex: 0,
    quizExplanation: '1*5 + 2*7 + 3*6 + 4*8 = 5 + 14 + 18 + 32 = 69.',
    blankPrompt: 'a[i,j] * b[j,i] yig‘indisini beruvchi einsum satrini tanlang:',
    blankTemplate: `print(int(np.einsum(___BLANK___, a, b)))`,
    blankOptions: ["'ij,ji->'", "'ij,ij->'", "'ij,jk->ik'", "'i,j->'"],
    blankAnswer: "'ij,ji->'",
    blankExplanation: 'ij va ji indekslarining almashishi a @ b matritsa ko‘paytmasining izini beradi.',
    orderPrompt: 'einsum kodini tartiblang:',
    writePrompt: '2×2 `a` va `b` ro‘yxatlar uchun `sum(a[i][j] * b[j][i])` ni hisoblovchi `iz_hisobla(a, b)` funksiyasini yozing.',
    writeStarter: `def iz_hisobla(a, b):
    pass

print(iz_hisobla([[1,2],[3,4]], [[5,6],[7,8]]))`,
    writeTests: [{ input: '[[1,2],[3,4]], [[5,6],[7,8]]', expectedOutput: '69' }],
    writeHint: 'return sum(a[i][j] * b[j][i] for i in range(2) for j in range(2))',
  }),

  buildProblem({
    id: 'pdf2-kod10',
    sourceLabel: '2-PDF · Python kod · Kod 10',
    pdfGroup: 'pdf2',
    title: 'Pandas pivot jadval va qiymatlar yig‘indisi',
    topic: 'NumPy va Pandas',
    difficulty: 'orta',
    statement: 'DataFrame ni pivot qilgandan so‘ng barcha kataklar yig‘indisi nechaga teng?',
    code: `import pandas as pd
df = pd.DataFrame({
    "row": ["x","x","y","y"],
    "col": ["a","b","a","b"],
    "val": [1, 2, 3, 4]
})
pivot = df.pivot(index="row", columns="col", values="val")
print(int(pivot.values.sum()))`,
    expectedAnswer: '10',
    vocab: [
      { term: 'pivot()', meaning: 'Uzun jadvalni matritsa ko‘rinishiga (index × columns) o‘tkazish' },
    ],
    strategySteps: [
      'pivot jadval x va y qatorlaridan, a va b ustunlaridan iborat bo‘ladi.',
      'Kataklar: (x,a)=1, (x,b)=2, (y,a)=3, (y,b)=4.',
      'Barcha qiymatlar yig‘indisi: 1 + 2 + 3 + 4 = 10.',
    ],
    commonMistakes: ['pivot shaklini o‘zgartirsa ham yig‘indi o‘zgarmasligini unutish.'],
    scenes: [
      {
        title: '1. Dastlabki jadval tuzilishi',
        narration: 'df jadvalida 4 ta qator bor: x-a uchun 1, x-b uchun 2, y-a uchun 3 va y-b uchun 4.',
        activeLineIndex: 1,
        variables: [{ name: 'val', value: '[1, 2, 3, 4]', changed: true }],
        consoleOutput: [],
        visualNote: '4 ta yozuv mavjud',
      },
      {
        title: '2. Pivot jadvalga aylantirish',
        narration: 'df.pivot row ni qator, col ni ustun qilib 2×2 jadval tuzadi: birinchi qator [1, 2], ikkinchi qator [3, 4].',
        activeLineIndex: 6,
        variables: [{ name: 'pivot', value: '[[1, 2], [3, 4]]', changed: true }],
        consoleOutput: [],
        visualNote: '   a  b\nx  1  2\ny  3  4',
      },
      {
        title: '3. Yig‘indi',
        narration: '1 + 2 + 3 + 4 = 10. Ekranga 10 chiqadi.',
        activeLineIndex: 7,
        variables: [{ name: 'sum', value: '10', changed: true }],
        consoleOutput: ['10'],
        visualNote: 'Javob: 10',
      },
    ],
    quizOptions: ['10', '4', '6', '12'],
    quizCorrectIndex: 0,
    quizExplanation: 'Pivot jadval 1, 2, 3, 4 qiymatlarini saqlaydi, yig‘indisi 10.',
    blankPrompt: 'Jadvalni qator va ustunlarga yoyish uchun metod nomini tanlang:',
    blankTemplate: `pivot = df.___BLANK___(index="row", columns="col", values="val")
print(int(pivot.values.sum()))`,
    blankOptions: ['pivot', 'merge', 'sort', 'drop'],
    blankAnswer: 'pivot',
    blankExplanation: 'pivot() qator va ustun nomlari bo‘yicha 2D jadval hosil qiladi.',
    orderPrompt: 'Pivot kodini tartiblang:',
    writePrompt: 'Lug‘atlar ro‘yxatidan `"val"` maydonlari yig‘indisini hisoblovchi `jadval_sum(rows)` funksiyasini yozing.',
    writeStarter: `def jadval_sum(rows):
    pass

print(jadval_sum([{"val": 1}, {"val": 2}, {"val": 3}, {"val": 4}]))`,
    writeTests: [{ input: 'vals 1..4', expectedOutput: '10' }],
    writeHint: 'return sum(r["val"] for r in rows)',
  }),

  buildProblem({
    id: 'pdf2-kod11',
    sourceLabel: '2-PDF · Python kod · Kod 11',
    pdfGroup: 'pdf2',
    title: 'Ichma-ich ro‘yxat chuqurligini rekursiv topish',
    topic: 'Rekursiya',
    difficulty: 'qiyin',
    statement: 'depth([1, [2, [3, [4, [5]]]]]) funksiyasi qanday son qaytaradi?',
    code: `def depth(lst):
    if not isinstance(lst, list): return 0
    if not lst: return 1
    return 1 + max(depth(x) for x in lst)

print(depth([1, [2, [3, [4, [5]]]]]))`,
    expectedAnswer: '5',
    vocab: [
      { term: 'isinstance(x, list)', meaning: 'x ro‘yxat ekanini tekshiradi' },
      { term: 'ichma-ichlik', meaning: 'Ro‘yxat ichida nechta qavat ro‘yxat borligi' },
    ],
    strategySteps: [
      'Eng ichkari [5] ro‘yxat: 1 + max(depth(5)) = 1 + 0 = 1.',
      '[4, [5]]: 1 + max(0, 1) = 2.',
      '[3, [4, [5]]]: 3; [2, [...]]: 4; tashqi ro‘yxat: 5.',
    ],
    commonMistakes: ['Oddiy sonlar (depth=0) bilan bo‘sh ro‘yxat (depth=1) ni aralashtirish.'],
    scenes: [
      {
        title: '1. Eng ichki elementlardan boshlash',
        narration: 'Oddiy sonlar uchun isinstance False beradi va depth 0 qaytadi. Demak [5] ro‘yxatining chuqurligi 1 + 0 = 1.',
        activeLineIndex: 1,
        variables: [{ name: 'depth([5])', value: '1', changed: true }],
        consoleOutput: [],
        visualNote: 'depth(5) = 0 → depth([5]) = 1',
      },
      {
        title: '2. Qavatma-qavat yuqoriga chiqish',
        narration: '[4, [5]] uchun 1 + max(0, 1) = 2. [3, ...] uchun 3. [2, ...] uchun 4 bo‘ladi.',
        activeLineIndex: 3,
        variables: [{ name: 'qavatlar', value: '1 → 2 → 3 → 4', changed: true }],
        consoleOutput: [],
        visualNote: 'Har bir ro‘yxat qavati +1 qo‘shadi',
      },
      {
        title: '3. Tashqi ro‘yxat natijasi: 5',
        narration: 'Eng tashqi qavat [1, [...]] uchun 1 + 4 = 5 qaytadi. Jami 5 ta qavat bor.',
        activeLineIndex: 5,
        variables: [{ name: 'depth', value: '5', changed: true }],
        consoleOutput: ['5'],
        visualNote: 'Javob: 5',
      },
    ],
    quizOptions: ['5', '4', '6', '1'],
    quizCorrectIndex: 0,
    quizExplanation: 'Jami 5 ta ichma-ich ro‘yxat qavati bor, demak depth = 5.',
    blankPrompt: 'Qiymat ro‘yxat ekanini tekshiruvchi funksiyani kiriting:',
    blankTemplate: `def depth(lst):
    if not ___BLANK___(lst, list): return 0
    if not lst: return 1
    return 1 + max(depth(x) for x in lst)`,
    blankOptions: ['isinstance', 'type', 'islist', 'len'],
    blankAnswer: 'isinstance',
    blankExplanation: 'isinstance(obyekt, list) obyekt ro‘yxat ekanini xavfsiz tekshiradi.',
    orderPrompt: 'Chuqurlik funksiyasini tartiblang:',
    writePrompt: 'Ichma-ich ro‘yxatdagi barcha sonlar yig‘indisini topuvchi rekursiv `ichki_sum(lst)` funksiyasini yozing.',
    writeStarter: `def ichki_sum(lst):
    pass

print(ichki_sum([1, [2, [3, [4, [5]]]]]))`,
    writeTests: [{ input: '[1, [2, [3, [4, [5]]]]]', expectedOutput: '15' }],
    writeHint: 'if not isinstance(lst, list): return lst; return sum(ichki_sum(x) for x in lst)',
  }),

  buildProblem({
    id: 'pdf2-kod12',
    sourceLabel: '2-PDF · Python kod · Kod 12',
    pdfGroup: 'pdf2',
    title: 'np.cumsum va np.argmax bilan eng katta prefiks indeksi',
    topic: 'NumPy va Pandas',
    difficulty: 'orta',
    statement: 'cumsum va argmax ketma-ket qo‘llanilganda qanday indeks chiqadi?',
    code: `import numpy as np
a = np.array([3, -1, 4, -1, 5, -9, 2, 6])
print(int(np.argmax(np.cumsum(a))))`,
    expectedAnswer: '4',
    vocab: [
      { term: 'np.cumsum', meaning: 'Jamlanma (prefiks) yig‘indilar massivi' },
      { term: 'np.argmax', meaning: 'Eng katta element turgan indeks (0 dan boshlanadi)' },
    ],
    strategySteps: [
      'cumsum hisoblaymiz: 3, 2, 6, 5, 10, 1, 3, 9.',
      'Eng katta qiymat — 10.',
      '10 soni 4-indeksda turibdi (0:3, 1:2, 2:6, 3:5, 4:10).',
    ],
    commonMistakes: ['Indeks o‘rniga eng katta qiymat 10 ni javob deb olish.'],
    scenes: [
      {
        title: '1. Jamlanma yig‘indi: cumsum(a)',
        narration: 'Har bir element oldingi yig‘indiga qo‘shilib boradi: 3, keyin 3-1=2, 2+4=6, 6-1=5, 5+5=10, 10-9=1, 1+2=3, 3+6=9.',
        activeLineIndex: 2,
        variables: [{ name: 'cumsum', value: '[3, 2, 6, 5, 10, 1, 3, 9]', changed: true }],
        consoleOutput: [],
        visualNote: 'Maksimum qiymat = 10',
      },
      {
        title: '2. argmax() bilan indeksni topish',
        narration: 'argmax eng katta qiymatning o‘zini emas, balki uning indeksini qaytaradi. 10 qiymati 4-indeksda joylashgan.',
        activeLineIndex: 2,
        variables: [{ name: 'argmax', value: '4', changed: true }],
        consoleOutput: ['4'],
        visualNote: '0→3, 1→2, 2→6, 3→5, [4→10]',
      },
    ],
    quizOptions: ['4', '10', '5', '7'],
    quizCorrectIndex: 0,
    quizExplanation: 'cumsum = [3, 2, 6, 5, 10, 1, 3, 9]. Maksimum 10 ning indeksi 4.',
    blankPrompt: 'Eng katta qiymat indeksini qaytaruvchi NumPy funksiyasini kiriting:',
    blankTemplate: `import numpy as np
a = np.array([3, -1, 4, -1, 5, -9, 2, 6])
print(int(np.___BLANK___(np.cumsum(a))))`,
    blankOptions: ['argmax', 'max', 'argsort', 'argmin'],
    blankAnswer: 'argmax',
    blankExplanation: 'argmax eng katta element joylashgan indeksni beradi.',
    orderPrompt: 'cumsum va argmax kodini tartiblang:',
    writePrompt: 'Sonlar ro‘yxatida prefiks yig‘indisi eng katta bo‘ladigan indeksni qaytaruvchi `max_prefiks_idx(nums)` funksiyasini yozing.',
    writeStarter: `def max_prefiks_idx(nums):
    pass

print(max_prefiks_idx([3, -1, 4, -1, 5, -9, 2, 6]))`,
    writeTests: [{ input: '[3, -1, 4, -1, 5, -9, 2, 6]', expectedOutput: '4' }],
    writeHint: 'Joriy yig‘indi va eng katta yig‘indi indeksini siklda kuzatib boring.',
  }),

  buildProblem({
    id: 'pdf2-test1',
    sourceLabel: '2-PDF · Test 1',
    pdfGroup: 'pdf2',
    title: 'Amallar ustuvorligi: qo‘shish va daraja (**)',
    topic: 'Asoslar va Operatorlar',
    difficulty: 'oson',
    statement: 'print(3 + 2 ** 4) kodi ekranga nima chiqaradi?',
    code: `print(3 + 2 ** 4)`,
    expectedAnswer: '19',
    vocab: [
      { term: '**', meaning: 'Darajaga ko‘tarish operatori (qo‘shishdan ustun)' },
    ],
    strategySteps: ['Avval 2 ** 4 = 16 hisoblanadi.', 'Keyin 3 + 16 = 19.'],
    commonMistakes: ['Chapdan o‘ngga (3 + 2) ** 4 = 625 deb hisoblash.'],
    scenes: [
      {
        title: '1. Daraja (**) birinchi bajariladi',
        narration: 'Python da darajaga ko‘tarish qo‘shishdan yuqori ustuvorlikka ega. Shuning uchun avval 2 ning 4-darajasi 16 hisoblanadi.',
        activeLineIndex: 0,
        variables: [{ name: '2 ** 4', value: '16', changed: true }],
        consoleOutput: [],
        visualNote: '3 + (2 ** 4) = 3 + 16',
      },
      {
        title: '2. Qo‘shish',
        narration: 'Endi 3 ga 16 qo‘shiladi va ekranga 19 chiqadi.',
        activeLineIndex: 0,
        variables: [{ name: 'natija', value: '19', changed: true }],
        consoleOutput: ['19'],
        visualNote: 'Javob: 19',
      },
    ],
    quizOptions: ['16', '625', '19', '11'],
    quizCorrectIndex: 2,
    quizExplanation: '2 ** 4 = 16, keyin 3 + 16 = 19.',
    blankPrompt: 'Darajaga ko‘tarish operatorini qo‘ying:',
    blankTemplate: `print(3 + 2 ___BLANK___ 4)  # Natija: 19`,
    blankOptions: ['**', '^', '*', '//'],
    blankAnswer: '**',
    blankExplanation: 'Python da daraja ** bilan yoziladi.',
    orderPrompt: 'Amal qatorini tanlang:',
    writePrompt: '`a + b ** c` ifodasini hisoblaydigan `daraja_qosh(a, b, c)` funksiyasini yozing.',
    writeStarter: `def daraja_qosh(a, b, c):
    pass

print(daraja_qosh(3, 2, 4))`,
    writeTests: [{ input: '3, 2, 4', expectedOutput: '19' }],
    writeHint: 'return a + b ** c',
  }),

  buildProblem({
    id: 'pdf2-test2',
    sourceLabel: '2-PDF · Test 2',
    pdfGroup: 'pdf2',
    title: 'Bo‘sh lug‘at (dictionary) yaratish',
    topic: 'Lug‘atlar',
    difficulty: 'oson',
    statement: 'Quyidagilardan qaysi biri bo‘sh lug‘at (dictionary) yaratadi?',
    code: `d = {}
print(type(d))`,
    expectedAnswer: 'd = {}',
    vocab: [
      { term: '{}', meaning: 'Bo‘sh lug‘at (dict)' },
      { term: 'set()', meaning: 'Bo‘sh to‘plam (set)' },
    ],
    strategySteps: ['() kortej, [] ro‘yxat, {} bo‘sh lug‘at, set() bo‘sh to‘plam yaratadi.'],
    commonMistakes: ['{} ni bo‘sh to‘plam (set) deb o‘ylash.'],
    scenes: [
      {
        title: '1. Qavslar farqi',
        narration: 'Python da oddiy qavslar () kortej, kvadrat qavslar [] ro‘yxat, jingalak qavslar {} esa bo‘sh lug‘at yaratadi.',
        activeLineIndex: 0,
        variables: [{ name: 'd', value: '{} (dict)', changed: true }],
        consoleOutput: [],
        visualNote: '() tuple · [] list · {} dict · set() set',
      },
      {
        title: '2. Turini tekshirish',
        narration: 'type(d) bizga dict sinfini ko‘rsatadi.',
        activeLineIndex: 1,
        variables: [{ name: 'type(d)', value: "<class 'dict'>", changed: true }],
        consoleOutput: ["<class 'dict'>"],
        visualNote: 'Javob: d = {}',
      },
    ],
    quizOptions: ['d = ()', 'd = []', 'd = {}', 'd = set()'],
    quizCorrectIndex: 2,
    quizExplanation: '{} bo‘sh lug‘at yaratadi.',
    blankPrompt: 'Bo‘sh lug‘at yaratish sintaksisini tanlang:',
    blankTemplate: `d = ___BLANK___
d["ism"] = "Ali"`,
    blankOptions: ['{}', '[]', '()', 'set()'],
    blankAnswer: '{}',
    blankExplanation: '{} bo‘sh dict yaratadi.',
    orderPrompt: 'Bo‘sh lug‘at kodini tartiblang:',
    writePrompt: 'Bo‘sh lug‘at yaratib, unga `"til": "Python"` juftligini qo‘shing va chop eting.',
    writeStarter: `# Bo'sh lug'at yarating
d = None
print(d)`,
    writeTests: [{ input: 'none', expectedOutput: "{'til': 'Python'}" }],
    writeHint: 'd = {}; d["til"] = "Python"',
  }),

  buildProblem({
    id: 'pdf2-test3',
    sourceLabel: '2-PDF · Test 3',
    pdfGroup: 'pdf2',
    title: 'Shart operatori (if / else)',
    topic: 'Asoslar va Operatorlar',
    difficulty: 'oson',
    statement: 'Harorat -5 bo‘lganda if/else sharti ekranga nimani chiqaradi?',
    code: `temperature = -5
if temperature < 0:
    print("freezing")
else:
    print("not freezing")`,
    expectedAnswer: 'freezing',
    vocab: [{ term: 'if / else', meaning: 'Agar shart rost bo‘lsa birinchi, aks holda ikkinchi tarmoq' }],
    strategySteps: ['temperature = -5.', '-5 < 0 sharti True.', 'Demak "freezing" chop etiladi.'],
    commonMistakes: ['Manfiy sonlarda < va > ishoralarini chalkashtirish.'],
    scenes: [
      {
        title: '1. Harorat o‘zgaruvchisi',
        narration: 'temperature o‘zgaruvchisiga minus 5 qiymati berildi.',
        activeLineIndex: 0,
        variables: [{ name: 'temperature', value: '-5', changed: true }],
        consoleOutput: [],
        visualNote: 'temperature = -5',
      },
      {
        title: '2. Shartni tekshirish va chop etish',
        narration: 'Minus 5 noldan kichik (True), shuning uchun if tarmog‘i ishlaydi va ekranga freezing chiqadi.',
        activeLineIndex: 2,
        variables: [{ name: 'shart (-5 < 0)', value: 'True', changed: true }],
        consoleOutput: ['freezing'],
        visualNote: 'Javob: freezing',
      },
    ],
    quizOptions: ['not freezing', 'freezing', '-5', 'Error'],
    quizCorrectIndex: 1,
    quizExplanation: '-5 < 0 rost, shuning uchun "freezing" chiqadi.',
    blankPrompt: 'Noldan kichik haroratlarni tekshirish shartini to‘ldiring:',
    blankTemplate: `temperature = -5
if temperature ___BLANK___ 0:
    print("freezing")`,
    blankOptions: ['<', '>', '==', '>='],
    blankAnswer: '<',
    blankExplanation: 'Muzlash harorati 0 dan kichik (<) bo‘ladi.',
    orderPrompt: 'if/else kodini tartiblang:',
    writePrompt: 'Harorat `t <= 0` bo‘lsa `"muz"`, aks holda `"iliq"` qaytaruvchi `holat(t)` funksiyasini yozing.',
    writeStarter: `def holat(t):
    pass

print(holat(-5))`,
    writeTests: [
      { input: 't = -5', expectedOutput: 'muz' },
      { input: 't = 12', expectedOutput: 'iliq' },
    ],
    writeHint: 'return "muz" if t <= 0 else "iliq"',
  }),

  buildProblem({
    id: 'pdf2-test5',
    sourceLabel: '2-PDF · Test 5',
    pdfGroup: 'pdf2',
    title: 'int(7.9) kasr qismini tashlash',
    topic: 'Asoslar va Operatorlar',
    difficulty: 'oson',
    statement: 'int(7.9) funksiyasi qanday son qaytaradi?',
    code: `print(int(7.9))`,
    expectedAnswer: '7',
    vocab: [{ term: 'int(x)', meaning: 'Yaxlitlamaydi, kasr qismini kesib tashlaydi' }],
    strategySteps: ['int(7.9) 8 ga yaxlitlamaydi, balki .9 qismini tashlab 7 qaytaradi.'],
    commonMistakes: ['round(7.9) bilan adashtirib 8 deb o‘ylash.'],
    scenes: [
      {
        title: '1. Kasr qismini kesib tashlash',
        narration: 'int funksiyasi sonni yaxlitlamaydi! U 7.9 ning kasr qismini shunchaki tashlab yuboradi va 7 qaytaradi.',
        activeLineIndex: 0,
        variables: [{ name: 'int(7.9)', value: '7', changed: true }],
        consoleOutput: ['7'],
        visualNote: 'int(7.9) = 7 (round(7.9) = 8)',
      },
    ],
    quizOptions: ['8', '-7', '7.9', '7'],
    quizCorrectIndex: 3,
    quizExplanation: 'int() 0 tomonga qarab kasr qismini kesadi: 7.',
    blankPrompt: 'Kasr sondan faqat butun qismini oluvchi funksiyani kiriting:',
    blankTemplate: `print(___BLANK___(7.9))  # Natija: 7`,
    blankOptions: ['int', 'round', 'float', 'abs'],
    blankAnswer: 'int',
    blankExplanation: 'int() kasr qismini kesib tashlaydi.',
    orderPrompt: 'Buyruqni tasdiqlang:',
    writePrompt: 'Ikkita kasr sonning butun qismlari yig‘indisini qaytaruvchi `butun_qosh(a, b)` funksiyasini yozing.',
    writeStarter: `def butun_qosh(a, b):
    pass

print(butun_qosh(7.9, 2.8))`,
    writeTests: [{ input: '7.9, 2.8', expectedOutput: '9' }],
    writeHint: 'return int(a) + int(b)',
  }),

  buildProblem({
    id: 'pdf2-test6',
    sourceLabel: '2-PDF · Test 6',
    pdfGroup: 'pdf2',
    title: 'range(10, 55, 5) sikli nechta son chiqaradi?',
    topic: 'Asoslar va Operatorlar',
    difficulty: 'oson',
    statement: 'Quyidagi for sikli nechta son chop etadi?',
    code: `for i in range(10, 55, 5):
    print(i)`,
    expectedAnswer: '9',
    vocab: [{ term: 'range(start, stop, step)', meaning: 'stop qiymati kirmaydi!' }],
    strategySteps: [
      '10 dan boshlab 5 qadam bilan 55 gacha (55 kirmaydi): 10, 15, 20, 25, 30, 35, 40, 45, 50.',
      'Jami 9 ta son.',
    ],
    commonMistakes: ['55 ni ham qo‘shib 10 ta deb sanash.'],
    scenes: [
      {
        title: '1. range(10, 55, 5) sonlari',
        narration: 'Boshlanish 10, qadam 5, tugash chegarasi 55. 55 kirmagani uchun oxirgi son 50 bo‘ladi: 10, 15, 20, 25, 30, 35, 40, 45, 50.',
        activeLineIndex: 0,
        variables: [{ name: 'sonlar', value: '10, 15, ..., 50', changed: true }],
        consoleOutput: ['10', '15', '...', '50'],
        visualNote: 'Jami 9 ta son chop etiladi',
      },
    ],
    quizOptions: ['10', '45', '8', '9'],
    quizCorrectIndex: 3,
    quizExplanation: '10 dan 50 gacha 5 qadamda 9 ta son bor.',
    blankPrompt: '10 dan 50 gacha 5 qadam bilan yuruvchi range qadamini to‘ldiring:',
    blankTemplate: `for i in range(10, 55, ___BLANK___):
    print(i)`,
    blankOptions: ['5', '10', '1', '4'],
    blankAnswer: '5',
    blankExplanation: '3-argument qadam (step) hisoblanadi.',
    orderPrompt: 'for siklini tartiblang:',
    writePrompt: '`range(10, 55, 5)` ichidagi sonlar sonini qaytaruvchi kod yozing.',
    writeStarter: `def sanash():
    pass

print(sanash())`,
    writeTests: [{ input: 'range(10, 55, 5)', expectedOutput: '9' }],
    writeHint: 'return len(list(range(10, 55, 5)))',
  }),

  buildProblem({
    id: 'pdf2-test7',
    sourceLabel: '2-PDF · Test 7',
    pdfGroup: 'pdf2',
    title: 'Satr metodlari zanjiri: lower().replace()',
    topic: 'Satrlar',
    difficulty: 'oson',
    statement: '"PYTHON".lower().replace("y", "i") natijasi nima?',
    code: `print("PYTHON".lower().replace("y", "i"))`,
    expectedAnswer: '"pithon"',
    vocab: [
      { term: '.lower()', meaning: 'Kichik harflarga o‘tkazish' },
      { term: '.replace(a, b)', meaning: 'a ni b ga almashtirish' },
    ],
    strategySteps: ['"PYTHON".lower() = "python".', '"y" ni "i" ga almashtirsak "pithon".'],
    commonMistakes: ['Katta-kichik harfni unutib replace("y", "i") ishlamaydi deb o‘ylash.'],
    scenes: [
      {
        title: '1. Kichik harfga o‘tkazish va almashtirish',
        narration: 'Avval lower() "PYTHON" ni kichik "python" ga aylantiradi. So‘ng replace("y", "i") natijasida "pithon" hosil bo‘ladi.',
        activeLineIndex: 0,
        variables: [
          { name: 'lower()', value: '"python"', changed: true },
          { name: 'replace', value: '"pithon"', changed: true },
        ],
        consoleOutput: ['pithon'],
        visualNote: '"PYTHON" → "python" → "pithon"',
      },
    ],
    quizOptions: ['"pithon"', '"python"', '"PYTHON"', '"pYTHON"'],
    quizCorrectIndex: 0,
    quizExplanation: 'Avval "python", so‘ng "y" -> "i" = "pithon".',
    blankPrompt: 'Satrni kichik harflarga o‘tkazuvchi metodni tanlang:',
    blankTemplate: `print("PYTHON".___BLANK___().replace("y", "i"))`,
    blankOptions: ['lower', 'upper', 'title', 'strip'],
    blankAnswer: 'lower',
    blankExplanation: '.lower() barcha harflarni kichiklashtiradi.',
    orderPrompt: 'Buyruqni tasdiqlang:',
    writePrompt: 'Satrni kichik harfga o‘tkazib, barcha bo‘shliqlarni `"_"` ga almashtiruvchi `tozala(s)` funksiyasini yozing.',
    writeStarter: `def tozala(s):
    pass

print(tozala("Salom Dunyo"))`,
    writeTests: [{ input: '"Salom Dunyo"', expectedOutput: 'salom_dunyo' }],
    writeHint: 'return s.lower().replace(" ", "_")',
  }),

  buildProblem({
    id: 'pdf2-test8',
    sourceLabel: '2-PDF · Test 8',
    pdfGroup: 'pdf2',
    title: 'Ro‘yxatga .insert(index, value) bilan joylash',
    topic: 'Ro‘yxatlar',
    difficulty: 'oson',
    statement: 'x.insert(2, 99) bajarilgandan keyin x ro‘yxati qanday ko‘rinishda bo‘ladi?',
    code: `x = [5, 6, 7]
x.insert(2, 99)
print(x)`,
    expectedAnswer: '[5, 6, 99, 7]',
    vocab: [{ term: 'insert(idx, val)', meaning: 'Berilgan indeks o‘rniga yangi element qo‘yish' }],
    strategySteps: ['Indekslar: 0→5, 1→6, 2→7.', '2-indeksga 99 qo‘yiladi, 7 o‘ngga suriladi: [5, 6, 99, 7].'],
    commonMistakes: ['99 ni 2-element (1-indeks) o‘rniga qo‘yib yuborish.'],
    scenes: [
      {
        title: '1. Boshlang‘ich ro‘yxat',
        narration: 'x ro‘yxatida 5, 6, 7 bor: 0-indeksda 5, 1-indeksda 6, 2-indeksda 7.',
        activeLineIndex: 0,
        variables: [{ name: 'x', value: '[5, 6, 7]', changed: true }],
        consoleOutput: [],
        visualNote: '0:5, 1:6, 2:7',
      },
      {
        title: '2. 2-indeksga 99 joylash',
        narration: 'insert(2, 99) 2-indeksga 99 ni kiritadi va 7 ni o‘ngga suradi. Natija: [5, 6, 99, 7].',
        activeLineIndex: 1,
        variables: [{ name: 'x', value: '[5, 6, 99, 7]', changed: true }],
        consoleOutput: ['[5, 6, 99, 7]'],
        visualNote: 'Javob: [5, 6, 99, 7]',
      },
    ],
    quizOptions: ['[5, 6, 99, 7]', '[99, 5, 6, 7]', '[5, 6, 7, 99]', '[5, 99, 6, 7]'],
    quizCorrectIndex: 0,
    quizExplanation: 'insert(2, 99) 99 ni 2-indeksga joylashtiradi: [5, 6, 99, 7].',
    blankPrompt: '99 ni 2-indeksga joylashtirish metodini tanlang:',
    blankTemplate: `x = [5, 6, 7]
x.___BLANK___(2, 99)
print(x)`,
    blankOptions: ['insert', 'append', 'extend', 'add'],
    blankAnswer: 'insert',
    blankExplanation: 'insert(indeks, qiymat) ma’lum o‘ringa element qo‘shadi.',
    orderPrompt: 'insert kodini tartiblang:',
    writePrompt: 'Ro‘yxatning o‘rtasiga `0` sonini joylashtiruvchi `ortaga_nol(lst)` funksiyasini yozing.',
    writeStarter: `def ortaga_nol(lst):
    pass

print(ortaga_nol([1, 2, 3, 4]))`,
    writeTests: [{ input: '[1, 2, 3, 4]', expectedOutput: '[1, 2, 0, 3, 4]' }],
    writeHint: 'lst.insert(len(lst) // 2, 0); return lst',
  }),

  buildProblem({
    id: 'pdf2-test9',
    sourceLabel: '2-PDF · Test 9',
    pdfGroup: 'pdf2',
    title: 'NumPy mantiqiy niqob (boolean mask) a <= 20',
    topic: 'NumPy va Pandas',
    difficulty: 'oson',
    statement: 'a[a <= 20] ekranga qanday massiv chiqaradi?',
    code: `import numpy as np
a = np.array([10, 20, 30, 40])
print(a[a <= 20])`,
    expectedAnswer: '[10 20]',
    vocab: [{ term: 'Boolean mask', meaning: 'True/False shartiga ko‘ra elementlarni saralash' }],
    strategySteps: ['a <= 20 → [True, True, False, False].', 'Faqat True o‘rindagi 10 va 20 tanlanadi.'],
    commonMistakes: ['Mantiqiy [True, True, False, False] massivining o‘zini chop etiladi deb o‘ylash.'],
    scenes: [
      {
        title: '1. Mantiqiy niqob yaratish',
        narration: 'a <= 20 sharti har bir elementni tekshiradi: 10 va 20 uchun True, 30 va 40 uchun False.',
        activeLineIndex: 2,
        variables: [{ name: 'niqob', value: '[True, True, False, False]', changed: true }],
        consoleOutput: [],
        visualNote: '10✓ 20✓ 30✗ 40✗',
      },
      {
        title: '2. Elementlarni ajratish',
        narration: 'a[niqob] faqat True turgan qiymatlarni oladi: [10 20].',
        activeLineIndex: 2,
        variables: [{ name: 'natija', value: '[10 20]', changed: true }],
        consoleOutput: ['[10 20]'],
        visualNote: 'Javob: [10 20]',
      },
    ],
    quizOptions: ['[30 40]', '[False False True True]', '[10 20]', 'Error'],
    quizCorrectIndex: 2,
    quizExplanation: '20 dan kichik yoki teng elementlar: 10 va 20.',
    blankPrompt: '20 dan kichik yoki teng elementlarni tanlash shartini yozing:',
    blankTemplate: `a = np.array([10, 20, 30, 40])
print(a[___BLANK___])`,
    blankOptions: ['a <= 20', 'a < 20', 'a >= 20', 'a == 20'],
    blankAnswer: 'a <= 20',
    blankExplanation: '20 ning o‘zi ham kirishi uchun <= operatori kerak.',
    orderPrompt: 'NumPy mask kodini tartiblang:',
    writePrompt: 'Ro‘yxatdan `chegara` dan katta bo‘lmagan sonlarni qaytaruvchi `sarala(nums, chegara)` funksiyasini yozing.',
    writeStarter: `def sarala(nums, chegara):
    pass

print(sarala([10, 20, 30, 40], 20))`,
    writeTests: [{ input: '[10, 20, 30, 40], 20', expectedOutput: '[10, 20]' }],
    writeHint: 'return [x for x in nums if x <= chegara]',
  }),

  buildProblem({
    id: 'pdf2-test10',
    sourceLabel: '2-PDF · Test 10',
    pdfGroup: 'pdf2',
    title: 'Pandas DataFrame da toq sonlar yig‘indisi',
    topic: 'NumPy va Pandas',
    difficulty: 'orta',
    statement: 'df["val"] % 2 != 0 sharti bilan tanlangan sonlar yig‘indisi nima?',
    code: `import pandas as pd
df = pd.DataFrame({"val": [1, 2, 3, 4, 5]})
print(df[df["val"] % 2 != 0]["val"].sum())`,
    expectedAnswer: '9',
    vocab: [{ term: '% 2 != 0', meaning: 'Toq sonlarni aniqlash sharti' }],
    strategySteps: ['[1, 2, 3, 4, 5] dan toq sonlar: 1, 3, 5.', '1 + 3 + 5 = 9.'],
    commonMistakes: ['Juft sonlarni (2 + 4 = 6) qo‘shib qo‘yish.'],
    scenes: [
      {
        title: '1. Toq sonlarni filtrlash',
        narration: 'df["val"] % 2 != 0 sharti 2 ga bo‘lganda qoldig‘i 0 ga teng bo‘lmagan, ya’ni toq sonlarni tanlaydi: 1, 3 va 5.',
        activeLineIndex: 2,
        variables: [{ name: 'toqlar', value: '[1, 3, 5]', changed: true }],
        consoleOutput: [],
        visualNote: '1✓ 2✗ 3✓ 4✗ 5✓',
      },
      {
        title: '2. Yig‘indi',
        narration: '1 + 3 + 5 = 9. Ekranga 9 chiqadi.',
        activeLineIndex: 2,
        variables: [{ name: 'sum', value: '9', changed: true }],
        consoleOutput: ['9'],
        visualNote: 'Javob: 9',
      },
    ],
    quizOptions: ['15', '6', '12', '9'],
    quizCorrectIndex: 3,
    quizExplanation: 'Toq sonlar 1, 3, 5; yig‘indisi 9.',
    blankPrompt: 'Toq sonlarni ajratish shartini to‘ldiring:',
    blankTemplate: `print(df[df["val"] % 2 ___BLANK___ 0]["val"].sum())`,
    blankOptions: ['!=', '==', '<', '<='],
    blankAnswer: '!=',
    blankExplanation: '2 ga bo‘lganda qoldiq 0 bo‘lmasa (!= 0), son toq hisoblanadi.',
    orderPrompt: 'Pandas toq sonlar kodini tartiblang:',
    writePrompt: 'Ro‘yxatdagi barcha toq sonlar yig‘indisini qaytaruvchi `toq_yigindi(nums)` funksiyasini yozing.',
    writeStarter: `def toq_yigindi(nums):
    pass

print(toq_yigindi([1, 2, 3, 4, 5]))`,
    writeTests: [{ input: '[1, 2, 3, 4, 5]', expectedOutput: '9' }],
    writeHint: 'return sum(x for x in nums if x % 2 != 0)',
  }),

  buildProblem({
    id: 'pdf2-test11',
    sourceLabel: '2-PDF · Test 11',
    pdfGroup: 'pdf2',
    title: 'Kublar yig‘indisi (list comprehension)',
    topic: 'Ro‘yxatlar',
    difficulty: 'oson',
    statement: '[x ** 3 for x in range(1, 4)] yig‘indisi nechaga teng?',
    code: `result = [x ** 3 for x in range(1, 4)]
print(sum(result))`,
    expectedAnswer: '36',
    vocab: [{ term: 'x ** 3', meaning: 'x ning 3-darajasi (kubi)' }],
    strategySteps: ['x = 1, 2, 3.', 'Kublari: 1, 8, 27.', 'Yig‘indi: 1 + 8 + 27 = 36.'],
    commonMistakes: ['range(1, 4) ga 4 ni ham kiritib yuborish (4³ = 64 → 100 chiqib qoladi).'],
    scenes: [
      {
        title: '1. Kublar ro‘yxatini yasash',
        narration: 'range(1, 4) dan 1, 2, 3 olinadi. Ularning kublari: 1, 8 va 27.',
        activeLineIndex: 0,
        variables: [{ name: 'result', value: '[1, 8, 27]', changed: true }],
        consoleOutput: [],
        visualNote: '1³=1, 2³=8, 3³=27',
      },
      {
        title: '2. Yig‘indini hisoblash',
        narration: '1 + 8 + 27 = 36 chop etiladi.',
        activeLineIndex: 1,
        variables: [{ name: 'sum', value: '36', changed: true }],
        consoleOutput: ['36'],
        visualNote: 'Javob: 36',
      },
    ],
    quizOptions: ['36', '6', '14', '100'],
    quizCorrectIndex: 0,
    quizExplanation: '1³ + 2³ + 3³ = 1 + 8 + 27 = 36.',
    blankPrompt: 'Sonning kubini hisoblaydigan ifodani to‘ldiring:',
    blankTemplate: `result = [___BLANK___ for x in range(1, 4)]
print(sum(result))`,
    blankOptions: ['x ** 3', 'x ** 2', 'x * 3', '3 ** x'],
    blankAnswer: 'x ** 3',
    blankExplanation: 'x ning kubi x ** 3 tarzida yoziladi.',
    orderPrompt: 'Kublar yig‘indisi kodini tartiblang:',
    writePrompt: '1 dan `n` gacha sonlar kublari yig‘indisini hisoblovchi `kub_sum(n)` funksiyasini yozing.',
    writeStarter: `def kub_sum(n):
    pass

print(kub_sum(3))`,
    writeTests: [{ input: 'n = 3', expectedOutput: '36' }],
    writeHint: 'return sum(x ** 3 for x in range(1, n + 1))',
  }),

  buildProblem({
    id: 'pdf2-test12',
    sourceLabel: '2-PDF · Test 12',
    pdfGroup: 'pdf2',
    title: 'Lug‘atda mavjud va mavjud bo‘lmagan kalit',
    topic: 'Lug‘atlar',
    difficulty: 'oson',
    statement: 'Ushbu ikki print() qatori ekranga nima chiqaradi?',
    code: `d = {"active": True, "count": 0}
print(d.get("active", "missing"))
print(d.get("name", "missing"))`,
    expectedAnswer: 'True / missing',
    vocab: [{ term: 'd.get(k, default)', meaning: 'Kalit bo‘lsa qiymatini, bo‘lmasa default ni qaytaradi' }],
    strategySteps: ['"active" lug‘atda bor → True.', '"name" lug‘atda yo‘q → "missing".'],
    commonMistakes: ['"count": 0 ni False bilan adashtirish.'],
    scenes: [
      {
        title: '1. Mavjud kalitni o‘qish',
        narration: '"active" kaliti lug‘atda bor va uning qiymati True. Birinchi print True chiqaradi.',
        activeLineIndex: 1,
        variables: [{ name: 'active', value: 'True', changed: true }],
        consoleOutput: ['True'],
        visualNote: '"active" topildi → True',
      },
      {
        title: '2. Yo‘q kalit uchun standart qiymat',
        narration: '"name" kaliti lug‘atda yo‘q, shuning uchun get() ikkinchi argument — "missing" matnini qaytaradi.',
        activeLineIndex: 2,
        variables: [{ name: 'name', value: '"missing"', changed: true }],
        consoleOutput: ['True', 'missing'],
        visualNote: 'Javob: True / missing',
      },
    ],
    quizOptions: ['missing / missing', 'True / missing', 'True / 0', 'False / missing'],
    quizCorrectIndex: 1,
    quizExplanation: '"active" mavjud (True), "name" yo‘q ("missing").',
    blankPrompt: 'Kalit topilmasa "missing" qaytarish uchun metodni tanlang:',
    blankTemplate: `d = {"active": True, "count": 0}
print(d.___BLANK___("name", "missing"))`,
    blankOptions: ['get', 'keys', 'items', 'pop'],
    blankAnswer: 'get',
    blankExplanation: 'd.get(kalit, standart) xavfsiz qidiradi.',
    orderPrompt: 'Lug‘at kodini tartiblang:',
    writePrompt: 'Lug‘atdan `kalit` ni olib, topilmasa `"topilmadi"` qaytaruvchi `xavfsiz_ol(d, kalit)` funksiyasini yozing.',
    writeStarter: `def xavfsiz_ol(d, kalit):
    pass

print(xavfsiz_ol({"a": 1}, "b"))`,
    writeTests: [{ input: '{"a": 1}, "b"', expectedOutput: 'topilmadi' }],
    writeHint: 'return d.get(kalit, "topilmadi")',
  }),

  buildProblem({
    id: 'pdf2-test13',
    sourceLabel: '2-PDF · Test 13',
    pdfGroup: 'pdf2',
    title: 'Counter klassi, // bo‘lish va metod chaqiruvlari',
    topic: 'OOP va Klasslar',
    difficulty: 'orta',
    statement: 'Counter(15) yaratilib, increment() ikki marta chaqirilganda c.value nima bo‘ladi?',
    code: `class Counter:
    def __init__(self, start):
        self.value = start // 3
    def increment(self):
        self.value += 2

c = Counter(15)
c.increment()
c.increment()
print(c.value)`,
    expectedAnswer: '9',
    vocab: [
      { term: '//', meaning: 'Butun sonli bo‘lish' },
      { term: 'self.value', meaning: 'Obyektning ichki qiymati' },
    ],
    strategySteps: ['Counter(15): value = 15 // 3 = 5.', '1-increment: 5 + 2 = 7.', '2-increment: 7 + 2 = 9.'],
    commonMistakes: ['increment() 1 qo‘shadi deb o‘ylash (+= 2 yozilgan!).'],
    scenes: [
      {
        title: '1. Obyektni yaratish: Counter(15)',
        narration: 'Konstruktor start=15 ni 3 ga butun bo‘ladi: 15 // 3 = 5. Demak c.value boshida 5.',
        activeLineIndex: 6,
        variables: [{ name: 'c.value', value: '5', changed: true }],
        consoleOutput: [],
        visualNote: '15 // 3 = 5',
      },
      {
        title: '2. Ikki marta increment() chaqirish',
        narration: 'Birinchi increment value ni 2 ga oshirib 7 qiladi. Ikkinchisi esa 7 ga 2 qo‘shib 9 qiladi.',
        activeLineIndex: 8,
        variables: [{ name: 'c.value', value: '9', changed: true }],
        consoleOutput: ['9'],
        visualNote: '5 → 7 → 9',
      },
    ],
    quizOptions: ['5', '7', '9', '11'],
    quizCorrectIndex: 2,
    quizExplanation: '15 // 3 = 5; 5 + 2 + 2 = 9.',
    blankPrompt: 'Qiymatni 2 ga oshiruvchi qatorni to‘ldiring:',
    blankTemplate: `    def increment(self):
        self.value ___BLANK___ 2`,
    blankOptions: ['+=', '=', '*=', '//='],
    blankAnswer: '+=',
    blankExplanation: '+= 2 joriy qiymatga 2 ni qo‘shadi.',
    orderPrompt: 'Counter klassi kodini tartiblang:',
    writePrompt: '`Counter` klassiga qiymatni 1 ga kamaytiradigan `decrement(self)` metodini qo‘shing.',
    writeStarter: `class Counter:
    def __init__(self, start):
        self.value = start // 3
    def increment(self):
        self.value += 2
    def decrement(self):
        pass

c = Counter(15)
c.decrement()
print(c.value)`,
    writeTests: [{ input: 'Counter(15) -> decrement()', expectedOutput: '4' }],
    writeHint: 'self.value -= 1',
  }),

  buildProblem({
    id: 'pdf2-test14',
    sourceLabel: '2-PDF · Test 14',
    pdfGroup: 'pdf2',
    title: 'Standart parametrli funksiya mystery(a, b=3)',
    topic: 'Funksiyalar',
    difficulty: 'oson',
    statement: 'mystery(2) va mystery(2, 4) qanday natija qaytaradi?',
    code: `def mystery(a, b=3):
    return a ** b

print(mystery(2))
print(mystery(2, 4))`,
    expectedAnswer: '8 / 16',
    vocab: [{ term: 'b=3', meaning: 'Agar b berilmasa, standart 3 olinadi' }],
    strategySteps: ['mystery(2): b=3 olinadi → 2³ = 8.', 'mystery(2, 4): b=4 olinadi → 2⁴ = 16.'],
    commonMistakes: ['2 ** 3 ni 2 * 3 = 6 deb hisoblash.'],
    scenes: [
      {
        title: '1. mystery(2) — standart b=3',
        narration: 'Ikkinchi argument berilmagani uchun b avtomatik 3 bo‘ladi. 2 ning kubi — 8 chiqadi.',
        activeLineIndex: 3,
        variables: [{ name: 'a, b', value: '2, 3', changed: true }],
        consoleOutput: ['8'],
        visualNote: '2 ** 3 = 8',
      },
      {
        title: '2. mystery(2, 4) — yangi b=4',
        narration: 'Endi b ga 4 berildi. 2 ning 4-darajasi — 16 chop etiladi.',
        activeLineIndex: 4,
        variables: [{ name: 'a, b', value: '2, 4', changed: true }],
        consoleOutput: ['8', '16'],
        visualNote: 'Javob: 8 / 16',
      },
    ],
    quizOptions: ['6 / 8', '8 / 16', '8 / 8', '9 / 16'],
    quizCorrectIndex: 1,
    quizExplanation: '2³ = 8 va 2⁴ = 16.',
    blankPrompt: 'Standart daraja parametri b=3 ni belgilang:',
    blankTemplate: `def mystery(a, ___BLANK___):
    return a ** b`,
    blankOptions: ['b=3', 'b:3', 'b==3', 'default b=3'],
    blankAnswer: 'b=3',
    blankExplanation: 'Standart qiymat funksiya sarlavhasida b=3 ko‘rinishida beriladi.',
    orderPrompt: 'mystery funksiyasi kodini tartiblang:',
    writePrompt: 'Sonni berilgan darajaga (standart 2) ko‘taruvchi `daraja(x, p=2)` funksiyasini yozing.',
    writeStarter: `def daraja(x, p=2):
    pass

print(daraja(5), daraja(5, 3))`,
    writeTests: [{ input: 'daraja(5), daraja(5,3)', expectedOutput: '25 125' }],
    writeHint: 'return x ** p',
  }),

  buildProblem({
    id: 'pdf2-test15',
    sourceLabel: '2-PDF · Test 15',
    pdfGroup: 'pdf2',
    title: 'except Exception va except ValueError tartibi',
    topic: 'Xatolar va Try/Finally',
    difficulty: 'orta',
    statement: 'int("abc") ValueError chiqarganda qaysi except bloki ishlaydi?',
    code: `try:
    result = int("abc")
    print("ok")
except Exception:
    print("some exception")
except ValueError:
    print("value error")`,
    expectedAnswer: 'some exception',
    vocab: [{ term: 'Exception', meaning: 'Barcha oddiy xatolarning (shu jumladan ValueError) ota klassi' }],
    strategySteps: [
      'int("abc") ValueError chiqaradi.',
      'Python except bloklarini yuqoridan pastga tekshiradi.',
      'ValueError ham Exception hisoblanadi, shuning uchun BIRINCHI mos blok (except Exception) uni ushlab oladi!',
    ],
    commonMistakes: ['Aniqroq ValueError bloki pastda tursa ham birinchi ishlaydi deb o‘ylash.'],
    scenes: [
      {
        title: '1. ValueError yuzaga kelishi',
        narration: '"abc" matnini butun songa aylantirib bo‘lmaydi, shuning uchun try blokida ValueError xatosi yuz beradi va print("ok") bajarilmaydi.',
        activeLineIndex: 1,
        variables: [{ name: 'xato', value: 'ValueError', changed: true }],
        consoleOutput: [],
        visualNote: 'int("abc") → ValueError!',
      },
      {
        title: '2. Birinchi mos except bloki g‘olib bo‘ladi',
        narration: 'Python yuqoridan pastga tekshiradi. Exception barcha xatolarni qamrab oladi, shuning uchun except Exception birinchi bo‘lib ushlaydi va "some exception" chop etiladi!',
        activeLineIndex: 4,
        variables: [{ name: 'ushlagan_blok', value: 'Exception', changed: true }],
        consoleOutput: ['some exception'],
        visualNote: 'Yuqoridagi umumiy Exception pastdagi ValueError ni to‘sib qo‘ydi',
      },
    ],
    quizOptions: ['ok', 'value error', 'some exception', 'some exception then value error'],
    quizCorrectIndex: 2,
    quizExplanation: 'Birinchi mos keladigan except Exception bloki ValueError ni ushlaydi.',
    blankPrompt: 'Har qanday oddiy xatoni tutadigan umumiy klass nomini tanlang:',
    blankTemplate: `try:
    int("abc")
except ___BLANK___:
    print("some exception")`,
    blankOptions: ['Exception', 'TypeError', 'KeyError', 'SyntaxError'],
    blankAnswer: 'Exception',
    blankExplanation: 'Exception ValueError ning ota klassidir.',
    orderPrompt: 'try/except kodini tartiblang:',
    writePrompt: 'Matnni int() ga o‘girib, xato bo‘lsa `-1` qaytaruvchi `xavfsiz_int(s)` funksiyasini yozing.',
    writeStarter: `def xavfsiz_int(s):
    pass

print(xavfsiz_int("abc"))`,
    writeTests: [
      { input: '"abc"', expectedOutput: '-1' },
      { input: '"42"', expectedOutput: '42' },
    ],
    writeHint: 'try: return int(s) except ValueError: return -1',
  }),
];
