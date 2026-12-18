import { BookChapter, GlossaryItem, TrapItem } from '../types';

export const BOOK_CHAPTERS: BookChapter[] = [
  {
    number: 1,
    title: 'Python asoslari: turlar va amallar',
    subtitle: 'int, float, str, bool, None, //, %, **, ustuvorlik, round() va f-satrlar',
    introUz:
      "Har bir IOAI test savolining poydevori — oddiy hisob-kitob. Bu bobda o'zgaruvchilar, ma'lumot turlari, arifmetik va mantiqiy amallar hamda ularning bajarilish tartibi (ustuvorlik) bilan tanishasiz. Savollarda eng ko'p uchraydigan tuzoq — aynan shu yerdan chiqadi: //, %, ** va yaxlitlash.",
    pageRange: '4–6-betlar',
    exerciseIds: ['book-1-1', 'book-1-2', 'book-1-3', 'book-1-4', 'book-1-5'],
    sections: [
      {
        id: 'ch1-s1',
        heading: "O'zgaruvchilar va asosiy turlar",
        proseUz:
          "Python'da o'zgaruvchi turini oldindan yozmaysiz: qiymat berganingizda Python turini o'zi aniqlaydi. Eng ko'p ishlatiladigan turlar: int (butun son), float (kasr son), str (satr), bool (True/False) va None (qiymat yo'q).",
        example: {
          id: 'ex-1-1',
          title: 'Asosiy ma’lumot turlarini tekshirish',
          code: `a = 7\nb = 2.5\nc = "salom"\nd = True\ne = None\nprint(type(a), type(b), type(c), type(d), type(e))`,
          actualOutput: `<class 'int'> <class 'float'> <class 'str'> <class 'bool'> <class 'NoneType'>`,
          explanationUz:
            "type() funksiyasi har bir o'zgaruvchining sinfini (turini) qaytaradi: butun son -> int, o'nli kasr -> float, matn -> str, mantiqiy qiymat -> bool, bo'sh qiymat -> NoneType.",
        },
      },
      {
        id: 'ch1-s2',
        heading: 'Arifmetik amallar va manfiy // tuzog‘i',
        proseUz:
          "Oddiy bo'lish (/) har doim kasr (float) qaytaradi, // esa natijani pastga (minus cheksizlik tomon) yaxlitlaydi. % qoldiq operatori esa bo'luvchi bilan bir xil ishorada natija beradi.",
        table: {
          title: 'Arifmetik amallar jadvali',
          headers: ['Amal', 'Nomi', 'Misol', 'Natija'],
          rows: [
            ['+ - *', "qo'shish, ayirish, ko'paytirish", '7 * 2', '14'],
            ['/', "oddiy bo'lish (doim float)", '7 / 2', '3.5'],
            ['//', "butun bo'lish (pastga yaxlitlaydi)", '7 // 2', '3'],
            ['%', "bo'lishdan qoldiq", '7 % 2', '1'],
            ['**', "darajaga ko'tarish", '2 ** 5', '32'],
          ],
        },
        example: {
          id: 'ex-1-2',
          title: 'Musbat va manfiy sonlarda /, //, %, **',
          code: `print(7 / 2, 7 // 2, 7 % 2, 2 ** 5)\nprint(-7 // 2, -7 % 3)`,
          actualOutput: `3.5 3 1 32\n-4 2`,
          explanationUz:
            "-7 / 2 = -3.5 bo'lib, undan kichik eng katta butun son -4 dir! Qoldiq esa -7 = 3 * (-3) + 2 ko'rinishida 2 ga teng bo'ladi.",
        },
        callout: {
          type: 'trap',
          title: 'Tuzoq! Manfiy butun bo‘lish',
          text: "// natijani pastga (minus cheksizlik tomon) yaxlitlaydi, nolga emas! Shuning uchun -7 // 2 = -4, -7 % 3 = 2. Qoldiq doim bo'luvchi bilan bir xil ishoraga ega bo'ladi.",
        },
      },
      {
        id: 'ch1-s3',
        heading: 'Amallar ustuvorligi',
        proseUz:
          "Python amallarni quyidagi tartibda bajaradi (yuqoridan pastga): qavslar (), daraja **, unar minus, * / // %, + -, taqqoslashlar, not, and, or. Bir xil ustuvorlikdagilar chapdan o'ngga bajariladi, faqat ** o'ngdan chapga.",
        example: {
          id: 'ex-1-3',
          title: 'Ustuvorlik va o‘ngdan-chapga daraja (**)',
          code: `print(3 + 2 ** 4)\nprint((3 + 2) ** 4)\nprint(15 // 4 * 2 + 15 % 4)\nprint(5 ** 3 % 7)\nprint(2 ** 3 ** 2)`,
          actualOutput: `19\n625\n9\n6\n512`,
          explanationUz:
            "2 ** 3 ** 2 ifodasida avval o'ngdagi 3 ** 2 = 9 bajariladi, so'ng 2 ** 9 = 512 hisoblanadi!",
        },
        callout: {
          type: 'remember',
          title: 'Eslab qoling',
          text: "Shubha tug'ilsa, qavs qo'ying — natija o'zgarmaydi, lekin o'qish osonlashadi. Test savolida esa qavs yo'q bo'lsa, ustuvorlik jadvaliga tayaning.",
        },
      },
      {
        id: 'ch1-s4',
        heading: "Turlarni o'zgartirish va yaxlitlash",
        proseUz:
          "int() kasr qismini nol tomon kesib tashlaydi, round() esa .5 holatida eng yaqin JUFT songa yaxlitlaydi (bankir yaxlitlashi). Ikkita kasr (float) sonni == bilan solishtirish xavfli.",
        example: {
          id: 'ex-1-4',
          title: 'int(), round() va float aniqligi',
          code: `print(int(7.9), int(-7.9), float(3), int("42"), str(3.0), bool(0), bool("a"))\nprint(round(2.5), round(3.5), round(3.14159, 2))\nprint(0.1 + 0.2 == 0.3, abs(0.1 + 0.2 - 0.3) < 1e-9)`,
          actualOutput: `7 -7 3.0 42 3.0 False True\n2 4 3.14\nFalse True`,
          explanationUz:
            "round(2.5) -> 2 (juft), round(3.5) -> 4 (juft). Ikkilik sanoq tizimida 0.1 + 0.2 = 0.30000000000000004 bo'lgani uchun == False beradi.",
        },
        callout: {
          type: 'trap',
          title: 'Tuzoq! int(), round() va 0.1 + 0.2',
          text: "int() kasr qismini tashlab yuboradi (int(-7.9) = -7). round() esa juft songa yaqinlashtiradi: round(2.5) = 2, round(3.5) = 4. Kasr sonlarni == bilan solishtirmang: 0.1 + 0.2 != 0.3.",
        },
      },
      {
        id: 'ch1-s5',
        heading: 'Taqqoslash, mantiqiy amallar va f-satrlar',
        proseUz:
          "bool aslida int ning bir turi: True = 1, False = 0. Shuning uchun True + True = 2. f-satrlar ichida :.1f, ,.2f va :.1% formatlash belgilari sonlarni chiroyli chiqaradi.",
        example: {
          id: 'ex-1-5',
          title: 'Mantiqiy ifodalar va f-string formatlash',
          code: `x = 10\nprint(x > 5 and x < 8, x > 5 or x < 8, not x > 5)\nprint(1 < x < 20)\nprint(3 == 3.0, "a" == "A", True + True + 3)\nname = "Ali"\nscore = 91.456\nprint(f"{name} balli: {score:.1f}, ikki baravari: {score * 2:.2f}")\nprint(f"{7/3:.3f} {12345.6789:,.2f} {0.256:.1%}")`,
          actualOutput: `False True False\nTrue\nTrue False 5\nAli balli: 91.5, ikki baravari: 182.91\n2.333 12,345.68 25.6%`,
          explanationUz:
            "Zanjirli taqqoslash 1 < x < 20 ishlaydi; True + True + 3 = 1 + 1 + 3 = 5. f-satrda :.1% sonni 100 ga ko'paytirib % qo'shadi.",
        },
      },
    ],
  },
  {
    number: 2,
    title: 'Satrlar (str)',
    subtitle: 'Indeks, kesish [start:stop:step], metodlar zanjiri, immutability va ord/chr',
    introUz:
      "Satr — belgilar ketma-ketligi. IOAI testlarida satrlar bilan kesish (slice), almashtirish va hisoblash tez-tez so'raladi. Eng muhimi — indekslar 0 dan boshlanishi va satrlar o'zgarmas (immutable) ekanini unutmaslik.",
    pageRange: '7–8-betlar',
    exerciseIds: ['book-2-1', 'book-2-2', 'book-2-3', 'book-2-4', 'book-2-5'],
    sections: [
      {
        id: 'ch2-s1',
        heading: 'Indeks va kesish (slice)',
        proseUz:
          "s[i] — i-belgi, s[-1] — oxirgi belgi. Kesish: s[start:stop:step] — start kiradi, stop kirmaydi. Qadam manfiy bo'lsa, satr teskari o'qiladi.",
        example: {
          id: 'ex-2-1',
          title: 'Kesish va teskari aylantirish [::-1]',
          code: `s = "Artificial Intelligence"\nprint(len(s), s[0], s[-1])\nprint(s[11:], s[:10], s[::2])\nprint(s[::-1])`,
          actualOutput: `23 A e\nIntelligence Artificial Atfca nelgne\necnegilletnI laicifitrA`,
          explanationUz:
            "s[11:] 11-indeksdan oxirigacha, s[:10] 0..9 indekslarni, s[::2] har ikkinchi belgini, s[::-1] butun matnni teskarisiga oladi.",
        },
        callout: {
          type: 'remember',
          title: 'Eslab qoling',
          text: "Kesishning uzunligi doim stop - start (qadam 1 bo'lsa). s[2:6] — 4 ta belgi: 2, 3, 4, 5-indekslar.",
        },
      },
      {
        id: 'ch2-s2',
        heading: 'Eng foydali satr metodlari',
        proseUz:
          "Metodlar zanjirlab chaqiriladi: \"PYTHON\".lower().replace(\"y\", \"i\") — avval lower, natijaga replace qo'llanadi. Metodlar yangi satr qaytaradi, eskisini o'zgartirmaydi.",
        example: {
          id: 'ex-2-2',
          title: 'strip, split, join, count, find va replace zanjiri',
          code: `t = "  Python, Pandas, NumPy  "\nprint(t.strip())\nprint(t.strip().lower())\nprint(t.strip().split(", "))\nprint("-".join(["a", "b", "c"]))\nprint("banana".count("a"), "banana".find("n"), "banana".replace("a", "o"))\nprint("python".startswith("py"), "Python".isalpha(), "123".isdigit())\nprint("PYTHON".lower().replace("y", "i"))`,
          actualOutput: `Python, Pandas, NumPy\npython, pandas, numpy\n['Python', 'Pandas', 'NumPy']\na-b-c\n3 2 bonono\nTrue True True\npithon`,
          explanationUz:
            "\"banana\".find(\"n\") birinchi uchragan 'n' indeksini (2) beradi. Zanjirlangan metodlar chapdan o'ngga bajariladi.",
        },
      },
      {
        id: 'ch2-s3',
        heading: "Satrlar o'zgarmas (immutable) va kodlash",
        proseUz:
          "Satrning biror harfini s[0] = 'H' deb to'g'ridan-to'g'ri o'zgartirib bo'lmaydi (TypeError beradi). Buning o'rniga yangi satr yig'ish kerak. Shifrlash savollarida ord() va chr() juda qo'l keladi.",
        example: {
          id: 'ex-2-3',
          title: "O'zgarmaslik xatosi, ulash va ASCII kodlari",
          code: `s = "hello"\ntry:\n    s[0] = "H"\nexcept TypeError as e:\n    print("Xato:", e)\ns = "H" + s[1:]\nprint(s)\nprint("ab" * 3 + "-" * 5)\nprint("a" < "b", "apple" < "banana", "Z" < "a")\nprint(ord("a"), chr(100), ord("c") - 96)`,
          actualOutput: `Xato: 'str' object does not support item assignment\nHello\nababab-----\nTrue True True\n97 d 3`,
          explanationUz:
            "Katta harflarning ASCII kodi kichik harflarnikidan kichik (masalan, 'Z'=90 < 'a'=97). Sezar shifrida harflar ord() bilan songa o'tkaziladi.",
        },
        callout: {
          type: 'remember',
          title: 'Eslab qoling',
          text: "Harflarni raqamga aylantirish: ord('a') = 97. Shu sababli ord(c) - 96 harfning alifbodagi o'rnini beradi (a=1, b=2, ...). Shifrlash (Sezar) savollarida shu kerak bo'ladi.",
        },
      },
    ],
  },
  {
    number: 3,
    title: "Ro'yxatlar (list)",
    subtitle: 'append, insert, pop, sort() vs sorted(), alias (b = a) vs copy(), enumerate va zip',
    introUz:
      "Ro'yxat — o'zgaruvchan (mutable) tartiblangan to'plam. Testlardagi eng ko'p xato manbai: ro'yxatlar havola orqali uzatiladi, ya'ni b = a nusxa olmaydi. Bu bobda indekslash, metodlar va nusxalash qoidalarini ko'rasiz.",
    pageRange: '9–11-betlar',
    exerciseIds: ['book-3-1', 'book-3-2', 'book-3-3', 'book-3-4', 'book-3-5'],
    sections: [
      {
        id: 'ch3-s1',
        heading: 'Indeks, kesish va asosiy metodlar',
        proseUz:
          "Ro'yxatga element qo'shish (append, insert, extend), olib tashlash (pop, remove) va tartiblash (sort, reverse) metodlari ro'yxatning o'zini o'zgartiradi.",
        table: {
          title: "Ro'yxatning asosiy metodlari",
          headers: ['Metod', 'Vazifasi'],
          rows: [
            ['append(x)', "oxiriga qo'shadi"],
            ['insert(i, x)', "i-o'ringa qo'yadi"],
            ['extend(lst)', "boshqa ro'yxat elementlarini qo'shadi"],
            ['pop() / pop(i)', 'oxirgi / i-elementni olib tashlab qaytaradi'],
            ['remove(x)', "birinchi uchragan x ni o'chiradi"],
            ['sort() / reverse()', 'joyida saralaydi / teskari aylantiradi'],
            ['index(x) / count(x)', "x ning o'rni / necha marta uchrashi"],
          ],
        },
        example: {
          id: 'ex-3-1',
          title: "append, insert, pop va remove amalda",
          code: `nums = [4, 7, 1, 9, 3]\nprint(nums[0], nums[-1], nums[1:4], nums[::-1], nums[::2])\nnums.append(10)\nnums.insert(2, 99)\nprint(nums)\nprint(nums.pop(), nums.pop(0), nums)\nnums.remove(99)\nprint(nums)`,
          actualOutput: `4 3 [7, 1, 9] [3, 9, 1, 7, 4] [4, 1, 3]\n[4, 7, 99, 1, 9, 3, 10]\n10 4 [7, 99, 1, 9, 3]\n[7, 1, 9, 3]`,
          explanationUz:
            "nums.pop() oxirgi elementni (10), nums.pop(0) birinchi elementni (4) olib tashlab qiymatini qaytaradi.",
        },
      },
      {
        id: 'ch3-s2',
        heading: 'sort() va sorted() hamda alias (b = a) tuzoqlari',
        proseUz:
          "list.sort() hech narsa qaytarmaydi (None), lekin ro'yxatni o'zida saralaydi. b = a esa ikkinchi nom (alias) yaratadi; mustaqil nusxa uchun a.copy() yoki a[:] kerak.",
        example: {
          id: 'ex-3-2',
          title: 'sort() vs sorted() va alias vs copy()',
          code: `a = [5, 2, 8, 1]\nb = sorted(a)\nprint(a, b)\na.sort(reverse=True)\nprint(a)\nprint(sorted(["pear", "fig", "banana"], key=len))\n\nx = [1, 2, 3]\ny = x\nz = x.copy()\ny.append(4)\nprint(x, y, z)\nprint(x is y, x is z)`,
          actualOutput: `[5, 2, 8, 1] [1, 2, 5, 8]\n[8, 5, 2, 1]\n['fig', 'pear', 'banana']\n[1, 2, 3, 4] [1, 2, 3, 4] [1, 2, 3]\nTrue False`,
          explanationUz:
            "y = x qilinganda y.append(4) asl x ni ham o'zgartiradi (x is y -> True). z = x.copy() esa alohida nusxa yaratadi.",
        },
        callout: {
          type: 'trap',
          title: 'Tuzoq! list.sort() None qaytaradi',
          text: "list.sort() ro'yxatni joyida o'zgartiradi va None qaytaradi. x = a.sort() yozsangiz, x = None bo'ladi! Yangi ro'yxat kerak bo'lsa sorted(a) ishlating.",
        },
      },
      {
        id: 'ch3-s3',
        heading: "Ichma-ich ro'yxatlar va foydali funksiyalar",
        proseUz:
          "Matritsa ko'rinishidagi ro'yxatlarda m[qator][ustun] ishlatiladi. sum, min, max, len, enumerate, zip, any va all har kuni kerak bo'ladigan funksiyalardir.",
        example: {
          id: 'ex-3-3',
          title: 'enumerate, zip, any va all bilan ishlash',
          code: `m = [[1, 2, 3], [4, 5, 6]]\nprint(m[1][2], len(m), [row[0] for row in m])\nx = [3, 8, 1]\nprint(sum(x), min(x), max(x), len(x), sum(x) / len(x))\nfor i, v in enumerate(x):\n    print(i, v)\nprint(list(zip([1, 2, 3], "abc")))\nprint(any([0, 0, 1]), all([1, 1, 0]))`,
          actualOutput: `6 2 [1, 4]\n12 1 8 3 4.0\n0 3\n1 8\n2 1\n[(1, 'a'), (2, 'b'), (3, 'c')]\nTrue False`,
          explanationUz:
            "any() kamida bitta rost qiymat bo'lsa True, all() hammasi rost bo'lsagina True qaytaradi.",
        },
        callout: {
          type: 'remember',
          title: 'Eslab qoling',
          text: "enumerate indeks va qiymatni birga beradi; zip ikki ro'yxatni juftlab birlashtiradi. Ikkalasi ham sikllarda juda qulay.",
        },
      },
    ],
  },
  {
    number: 4,
    title: "Kortej, to'plam va lug'at",
    subtitle: 'tuple (5,) tuzog‘i, set amallari (| & - ^), bo‘sh {} vs set() va dict.get()',
    introUz:
      "Bu uchta tuzilma ro'yxatdan farq qiladi: kortej (tuple) o'zgarmas, to'plam (set) takrorlanmaydi va tartibsiz, lug'at (dict) esa kalit-qiymat juftliklarini saqlaydi. Bo'sh {} — lug'at ekanini, bo'sh to'plam esa set() ekanini yodda tuting.",
    pageRange: '12–14-betlar',
    exerciseIds: ['book-4-1', 'book-4-2', 'book-4-3', 'book-4-4', 'book-4-5'],
    sections: [
      {
        id: 'ch4-s1',
        heading: 'Kortej (tuple) va vergul tuzog‘i',
        proseUz:
          "Kortej o'zgarmas ketma-ketlik. Ikki o'zgaruvchini almashtirish (a, b = b, a) ham kortej yordamida bir qatorda bajariladi.",
        example: {
          id: 'ex-4-1',
          title: 'Kortej yaratish, (5,) vs (5) va qiymat almashtirish',
          code: `t = (1, 2, 3)\nprint(t[0], len(t), t + (4,), t[1:])\nsingle = (5,)\nnot_tuple = (5)\nprint(type(single), type(not_tuple))\na, b = 10, 20\na, b = b, a\nprint(a, b)`,
          actualOutput: `1 3 (1, 2, 3, 4) (2, 3)\n<class 'tuple'> <class 'int'>\n20 10`,
          explanationUz:
            "Bitta elementli kortej oxirida albatta vergul bo'lishi shart: (5,). Vergulsiz (5) oddiy qavs ichidagi int hisoblanadi.",
        },
        callout: {
          type: 'trap',
          title: 'Tuzoq! Bitta elementli kortej',
          text: "Bitta elementli kortej vergul bilan yoziladi: (5,). (5) — oddiy butun son. Vergul kortejni yaratadi, qavs emas.",
        },
      },
      {
        id: 'ch4-s2',
        heading: "To'plam (set) va to'plam amallari",
        proseUz:
          "set avtomatik ravishda takroriy elementlarni olib tashlaydi. Matematik to'plam amallari |, &, - va ^ belgilari bilan yoziladi.",
        table: {
          title: "To'plam (set) operatorlari",
          headers: ['Amal', "Ma'nosi"],
          rows: [
            ['x | y', 'birlashma (ikkalasidagi barcha elementlar)'],
            ['x & y', 'kesishma (ikkalasida ham bor)'],
            ['x - y', "ayirma (x da bor, y da yo'q)"],
            ['x ^ y', 'simmetrik ayirma (faqat bittasida bor)'],
          ],
        },
        example: {
          id: 'ex-4-2',
          title: 'Takrorlarni tozalash, | & - ^ va type({})',
          code: `s = {3, 1, 2, 3, 1}\nprint(s, len(s))\nx = {1, 2, 3, 4}\ny = {3, 4, 5}\nprint(x | y, x & y, x - y, x ^ y)\nprint(sorted(set([1, 2, 2, 3, 3, 3])))\nprint(type({}), type(set()), type({1}))`,
          actualOutput: `{1, 2, 3} 3\n{1, 2, 3, 4, 5} {3, 4} {1, 2} {1, 2, 5}\n[1, 2, 3]\n<class 'dict'> <class 'set'> <class 'set'>`,
          explanationUz:
            "type({}) bo'sh lug'at (dict) beradi, {1} esa bitta elementli set yaratadi!",
        },
      },
      {
        id: 'ch4-s3',
        heading: "Lug'at (dict) va sanash namunasi",
        proseUz:
          "Lug'at kalit-qiymat juftliklarini saqlaydi. Matndagi harflarni sanash (chastota lug'ati) IOAI savollarida eng ko'p uchraydigan andozalardan biridir.",
        example: {
          id: 'ex-4-3',
          title: "d.get(), update() va chastota sanash namunasi",
          code: `d = {"ali": 20, "vali": 25}\nd["sami"] = 30\nprint(d["ali"], d.get("zafar"), d.get("zafar", 0))\nd.update({"ali": 21, "dilnoza": 19})\nprint(d)\n\ntext = "banana"\ncount = {}\nfor ch in text:\n    count[ch] = count.get(ch, 0) + 1\nprint(count)\nprint(max(count, key=count.get))`,
          actualOutput: `20 None 0\n{'ali': 21, 'vali': 25, 'sami': 30, 'dilnoza': 19}\n{'b': 1, 'a': 3, 'n': 2}\na`,
          explanationUz:
            "count.get(ch, 0) + 1 kalit hali yo'q bo'lsa 0 dan boshlab 1 qo'shadi. max(count, key=count.get) eng ko'p uchragan kalitni topadi.",
        },
        callout: {
          type: 'remember',
          title: 'Eslab qoling',
          text: "d[key] kalit yo'q bo'lsa KeyError beradi, d.get(key, default) esa xato bermaydi va standart qiymatni qaytaradi. Testlarda get juda ko'p uchraydi.",
        },
      },
    ],
  },
  {
    number: 5,
    title: 'Shartlar va sikllar',
    subtitle: 'if/elif/else, range() off-by-one tuzog‘i, break/continue va for...else',
    introUz:
      "Dastur qaror qabul qilishi (if) va amalni takrorlashi (for, while) kerak. Test savollarida ko'pincha range ning chegaralari va siklning necha marta bajarilishi so'raladi — bu yerda 'bir xato' (off-by-one) tuzog'i bor.",
    pageRange: '15–17-betlar',
    exerciseIds: ['book-5-1', 'book-5-2', 'book-5-3', 'book-5-4', 'book-5-5'],
    sections: [
      {
        id: 'ch5-s1',
        heading: 'if / elif / else va range()',
        proseUz:
          "range(stop), range(start, stop), range(start, stop, step) — stop hech qachon kirmaydi. Elementlar soni: max(0, ceil((stop - start) / step)).",
        example: {
          id: 'ex-5-1',
          title: 'Tarmoqlanish va range chegaralari',
          code: `temp = -5\nif temp < 0:\n    print("muzlagan")\nelif temp < 20:\n    print("salqin")\nelse:\n    print("issiq")\nprint(list(range(5)), list(range(2, 8)))\nprint(list(range(10, 55, 5)), list(range(5, 0, -1)))\nprint(len(range(10, 55, 5)))`,
          actualOutput: `muzlagan\n[0, 1, 2, 3, 4] [2, 3, 4, 5, 6, 7]\n[10, 15, 20, 25, 30, 35, 40, 45, 50] [5, 4, 3, 2, 1]\n9`,
          explanationUz:
            "range(10, 55, 5) 10 dan 50 gacha 5 qadam bilan 9 ta son beradi (55 kirmaydi).",
        },
      },
      {
        id: 'ch5-s2',
        heading: 'while, break va continue',
        proseUz:
          "continue — joriy aylanishni tashlab, keyingisiga o'tadi. break — siklni to'liq to'xtatadi. print(..., end=' ') keyingi qatorga o'tmasdan chiqaradi.",
        example: {
          id: 'ex-5-2',
          title: 'while True siklida continue va break',
          code: `n = 0\nwhile True:\n    n += 1\n    if n % 2 == 0:\n        continue\n    if n > 7:\n        break\n    print(n, end=" ")\nprint()`,
          actualOutput: `1 3 5 7 `,
          explanationUz:
            "Juft sonlarda continue keyingi qatorni o'tkazib yuboradi; n=9 bo'lganda n > 7 rost bo'lib break siklni tugatadi.",
        },
      },
      {
        id: 'ch5-s3',
        heading: 'Ichma-ich sikllar va for ... else',
        proseUz:
          "for ... else tuzilmasida else qismi FAQAT sikl break bilan to'xtatilmasdan tabiiy tugasa bajariladi.",
        example: {
          id: 'ex-5-3',
          title: 'Ichma-ich sikllar soni va for...else',
          code: `cnt = 0\nfor i in range(3):\n    for j in range(3):\n        cnt += 1\nprint(cnt)\nfor k in range(3):\n    pass\nelse:\n    print("sikl break'siz tugadi")\nfor k in range(3):\n    if k == 1:\n        break\nelse:\n    print("bu chiqmaydi")`,
          actualOutput: `9\nsikl break'siz tugadi`,
          explanationUz:
            "Birinchi for siklida break ishlamagani uchun else bajarildi; ikkinchisida k==1 da break bo'lgani uchun else o'tkazildi.",
        },
        callout: {
          type: 'remember',
          title: 'Eslab qoling',
          text: "Ichma-ich sikl necha marta bajarilishini bilish uchun tashqi va ichki aylanishlar sonini ko'paytiring: 3 × 3 = 9.",
        },
      },
    ],
  },
  {
    number: 6,
    title: 'Comprehension (ixcham yozuvlar)',
    subtitle: 'List, dict, set, generator ifodalar, filtr if vs A if shart else B tuzog‘i',
    introUz:
      "List, dict va set comprehension — sikl va shartni bir qatorga sig'dirish usuli. IOAI savollarida [x ** 3 for x in range(1, 4)] kabi ifodalar juda ko'p uchraydi. Ularni 'qanday o'qish'ni o'rganing: avval for qismi, keyin if, oxirida ifoda.",
    pageRange: '18–19-betlar',
    exerciseIds: ['book-6-1', 'book-6-2', 'book-6-3', 'book-6-4', 'book-6-5'],
    sections: [
      {
        id: 'ch6-s1',
        heading: 'List comprehension va ikki xil if tuzog‘i',
        proseUz:
          "Tuzilishi: [ifoda for o'zgaruvchi in ketma-ketlik if shart]. Shart ixtiyoriy. Agar qiymatni shartga qarab almashtirmoqchi bo'lsangiz, ternary if for dan OLDIN yoziladi.",
        example: {
          id: 'ex-6-1',
          title: 'Filtr if va ternary if (A if shart else B)',
          code: `sq = [x ** 2 for x in range(1, 6)]\nev = [x for x in range(10) if x % 2 == 0]\nlab = ["juft" if x % 2 == 0 else "toq" for x in range(4)]\nprint(sq)\nprint(ev)\nprint(lab)`,
          actualOutput: `[1, 4, 9, 16, 25]\n[0, 2, 4, 6, 8]\n['juft', 'toq', 'juft', 'toq']`,
          explanationUz:
            "ev elementlarni saralaydi (5 ta qoldi), lab esa har bir elementni ('juft'/'toq') almashtirib 4 ta elementli ro'yxat qaytaradi.",
        },
        callout: {
          type: 'trap',
          title: 'Tuzoq! Ikki xil ifni adashtirmang',
          text: "Filtr (... for x in ... if shart) elementlarni tashlab yuboradi; ifoda ichidagi A if shart else B esa har bir element uchun qiymat tanlaydi va for dan oldin yoziladi.",
        },
      },
      {
        id: 'ch6-s2',
        heading: 'Dict, set, generator va ikkita sikl',
        proseUz:
          "Xuddi shu sintaksis {} bilan dict yoki set, () bilan esa xotirani tejovchi generator ifoda yaratadi. Ichma-ich comprehensionda sikllar chapdan o'ngga (tashqidan ichkiga) ishlaydi.",
        example: {
          id: 'ex-6-2',
          title: 'Dict, set, generator va 2D ro‘yxatni tekislash',
          code: `d = {x: x ** 3 for x in range(1, 4)}\ns = {x % 3 for x in range(10)}\ng = (x * x for x in range(1, 4))\nprint(d, s, sum(g))\npairs = [(i, j) for i in range(1, 3) for j in range(1, 3)]\nprint(pairs)\nflat = [v for row in [[1, 2], [3, 4]] for v in row]\nprint(flat)`,
          actualOutput: `{1: 1, 2: 8, 3: 27} {0, 1, 2} 14\n[(1, 1), (1, 2), (2, 1), (2, 2)]\n[1, 2, 3, 4]`,
          explanationUz:
            "flat da avval tashqi sikl row=[1,2] ni oladi, keyin ichki sikl v ni aylanadi: natija [1, 2, 3, 4].",
        },
        callout: {
          type: 'remember',
          title: 'Eslab qoling',
          text: "Ichma-ich comprehensionda sikllar yozilgan tartibda bajariladi — xuddi oddiy ichma-ich sikl kabi (tashqi sikl birinchi).",
        },
      },
    ],
  },
  {
    number: 7,
    title: 'Funksiyalar',
    subtitle: 'Standart argumentlar, *args/**kwargs, lst=[] tuzog‘i, scope, rekursiya va lambda',
    introUz:
      "Funksiya — qayta ishlatiladigan kod bo'lagi. Test savollarida standart argumentlar, *args/**kwargs, o'zgaruvchilar ko'lami (scope), rekursiya va lambda eng ko'p uchraydi. Ayniqsa o'zgaruvchan standart argument tuzog'ini yaxshi biling.",
    pageRange: '20–22-betlar',
    exerciseIds: ['book-7-1', 'book-7-2', 'book-7-3', 'book-7-4', 'book-7-5'],
    sections: [
      {
        id: 'ch7-s1',
        heading: 'Standart argument, *args va **kwargs',
        proseUz:
          "*args — ixtiyoriy sondagi pozitsion argumentlarni kortejga, **kwargs — nomli argumentlarni lug'atga yig'adi. Chaqirishda * va ** ro'yxat/lug'atni yoyadi.",
        example: {
          id: 'ex-7-1',
          title: 'Oddiy funksiya, *args va **kwargs',
          code: `def salom(ism, til="uz"):\n    return f"salom {ism} ({til})"\ndef jami(*args):\n    return sum(args)\ndef info(**kw):\n    return kw\nprint(salom("Ali"), salom("Ali", til="en"))\nprint(jami(1, 2, 3), info(a=1, b=2))\nprint(jami(*[4, 5, 6]))`,
          actualOutput: `salom Ali (uz) salom Ali (en)\n6 {'a': 1, 'b': 2}\n15`,
          explanationUz:
            "jami(*[4, 5, 6]) ro'yxatni ochib jami(4, 5, 6) ko'rinishida uzatadi -> 15.",
        },
      },
      {
        id: 'ch7-s2',
        heading: "O'zgaruvchan standart argument (lst=[]) tuzog‘i",
        proseUz:
          "Python funksiya e'lon qilinayotgan paytda standart qiymat obyektini faqat BIR MARTA yaratadi. Agar u bo'sh ro'yxat [] bo'lsa, keyingi chaqiruvlar shu bitta ro'yxatni bo'lishadi!",
        example: {
          id: 'ex-7-2',
          title: 'Noto‘g‘ri lst=[] vs to‘g‘ri lst=None yechimi',
          code: `def add(val, lst=[]):\n    lst.append(val)\n    return lst\nprint(add(1), add(2), add(3))\n\ndef add_ok(val, lst=None):\n    if lst is None:\n        lst = []\n    lst.append(val)\n    return lst\nprint(add_ok(1), add_ok(2))`,
          actualOutput: `[1, 2, 3] [1, 2, 3] [1, 2, 3]\n[1] [2]`,
          explanationUz:
            "add(1), add(2), add(3) uchalasi ham xotiradagi bitta ro'yxatga ishora qilgani uchun oxirida print uch marta [1, 2, 3] chiqaradi!",
        },
        callout: {
          type: 'trap',
          title: 'Tuzoq! lst=[] umumiy bo‘lib qoladi',
          text: "Standart qiymat funksiya e'lon qilinganda bir marta yaratiladi, har chaqiruvda emas. Shuning uchun lst=[] barcha chaqiruvlar o'rtasida umumiy. Yechim: lst=None yozib, ichida [] yarating.",
        },
      },
      {
        id: 'ch7-s3',
        heading: "O'zgaruvchilar ko'lami (scope), rekursiya va lambda/map/filter",
        proseUz:
          "Funksiya ichidagi o'zgaruvchi lokaldir va tashqi x ni o'zgartirmaydi (global yozilmasa). Rekursiyada har doim to'xtash sharti (base case) bo'lishi shart.",
        example: {
          id: 'ex-7-3',
          title: 'global, rekursiya (f2(7)) va sorted(key=...)',
          code: `x = 10\ndef f():\n    x = 5\n    return x\ndef g():\n    global x\n    x = 99\nprint(f(), x)\ng()\nprint(x)\n\ndef f2(n):\n    if n <= 1: return 1\n    return n * f2(n - 2)\nprint(f2(7))\nprint(list(map(lambda v: v * 2, [1, 2, 3])))\nprint(sorted([("a", 3), ("b", 1), ("c", 2)], key=lambda p: p[1]))`,
          actualOutput: `5 10\n99\n105\n[2, 4, 6]\n[('b', 1), ('c', 2), ('a', 3)]`,
          explanationUz:
            "f() tashqi x=10 ga ta'sir qilmaydi; g() esa global x orqali 99 ga o'zgartiradi. f2(7) = 7 * 5 * 3 * 1 = 105.",
        },
      },
    ],
  },
  {
    number: 8,
    title: 'Closure va dekoratorlar',
    subtitle: 'Yopilma, late binding (i=i) tuzog‘i, nonlocal, @decorator va @memoize',
    introUz:
      "Funksiya ichida funksiya yaratsa bo'ladi va ichki funksiya tashqi funksiya o'zgaruvchilarini 'eslab qoladi' — bunga closure (yopilma) deyiladi. Dekoratorlar esa closure ustiga qurilgan. Bu mavzu IOAI savollarida 'qiyin' deb belgilanadi, lekin qoidasi bitta: o'zgaruvchi qiymat bilan emas, nom bilan eslab qolinadi.",
    pageRange: '23–25-betlar',
    exerciseIds: ['book-8-1', 'book-8-2', 'book-8-3', 'book-8-4', 'book-8-5'],
    sections: [
      {
        id: 'ch8-s1',
        heading: 'Closure va kechiktirilgan bog‘lanish (late binding) tuzog‘i',
        proseUz:
          "Sikl ichida lambda yaratilganda i qiymati emas, i o'zgaruvchisi eslab qolinadi. Sikl tugagach i oxirgi qiymatga teng bo'ladi. Tuzatish uchun i=i yoziladi.",
        example: {
          id: 'ex-8-1',
          title: 'make_adder va late binding tuzog‘i',
          code: `def make_adder(n):\n    return lambda x: x + n\nadd5 = make_adder(5)\nadd10 = make_adder(10)\nprint(add5(3), add10(3))\n\nfns = [lambda x: x * i for i in range(3)]\nprint([f(10) for f in fns])\nfns2 = [lambda x, i=i: x * i for i in range(3)]\nprint([f(10) for f in fns2])`,
          actualOutput: `8 13\n[20, 20, 20]\n[0, 10, 20]`,
          explanationUz:
            "Birinchi ro'yxatdagi barcha 3 ta lambda sikl tugagandan keyin i=2 ga qaraydi: 10*2=20. Ikkinchisida i=i standart argument bilan qotirilgan: 0, 10, 20.",
        },
        callout: {
          type: 'trap',
          title: 'Tuzoq! Late binding sikl oxiridagi qiymatni oladi',
          text: "Birinchi holatda uchala lambda ham bitta i ga qaraydi. Funksiyalar chaqirilganda sikl allaqachon tugagan va i = 2 bo'lib qolgan, shuning uchun hammasi x * 2 beradi. Yechim: i=i — qiymatni standart argument sifatida qotirib qo'yish.",
        },
      },
      {
        id: 'ch8-s2',
        heading: 'nonlocal va @dekoratorlar',
        proseUz:
          "nonlocal ichki funksiyaga tashqi (global bo'lmagan) funksiya o'zgaruvchisini o'zgartirish imkonini beradi. @nom yozuvi esa f = nom(f) bilan teng.",
        example: {
          id: 'ex-8-2',
          title: 'nonlocal hisoblagich va @memoize keshlash dekoratori',
          code: `def counter():\n    c = 0\n    def inc():\n        nonlocal c\n        c += 1\n        return c\n    return inc\nnxt = counter()\nprint(nxt(), nxt(), nxt())\n\ndef memoize(func):\n    cache = {}\n    def wrapper(n):\n        if n not in cache:\n            print("hisoblanyapti", n)\n            cache[n] = func(n)\n        return cache[n]\n    return wrapper\n@memoize\ndef square(n): return n * n\nprint(square(4), square(4), square(5))`,
          actualOutput: `1 2 3\nhisoblanyapti 4\nhisoblanyapti 5\n16 16 25`,
          explanationUz:
            "print o'z argumentlarini avval hisoblaydi (square(4), square(4), square(5)), shuning uchun 'hisoblanyapti' yozuvlari 16 16 25 dan OLDIN chiqadi!",
        },
        callout: {
          type: 'remember',
          title: 'Eslab qoling',
          text: "Natijalarda 'hisoblanyapti' ikki marta (4 va 5 uchun) chiqdi, uchinchi chaqiruv square(4) esa keshdan olindi. print o'z argumentlarini avval hisoblaydi, keyin chiqaradi — shuning uchun matn natijalardan oldin ko'rinadi.",
        },
      },
    ],
  },
  {
    number: 9,
    title: 'Generatorlar va iteratorlar',
    subtitle: 'yield, next(), StopIteration, bir martalik xususiyat, islice va send()',
    introUz:
      "Generator qiymatlarni bittadan, kerak bo'lganda hosil qiladi va xotirani tejaydi. yield kalit so'zi funksiyani generatorga aylantiradi. IOAI savollarida next, send, cheksiz generatorlar va generatorning 'bir martalik' ekani so'raladi.",
    pageRange: '26–28-betlar',
    exerciseIds: ['book-9-1', 'book-9-2', 'book-9-3', 'book-9-4', 'book-9-5'],
    sections: [
      {
        id: 'ch9-s1',
        heading: 'yield, next() va generatorning bir martalik tuzog‘i',
        proseUz:
          "yield qiymatni qaytaradi va funksiyani to'xtatib qo'yadi; keyingi next aynan shu joydan davom ettiradi. Qiymatlar tugagach StopIteration ko'tariladi. Generator bir marta tugagach bo'shab qoladi!",
        example: {
          id: 'ex-9-1',
          title: 'sanoq generatori va list(g); list(g) bir martalik tuzog‘i',
          code: `def sanoq(n):\n    i = 1\n    while i <= n:\n        yield i\n        i += 1\ng = sanoq(3)\nprint(next(g), next(g), next(g))\ng2 = (x * x for x in range(4))\nprint(list(g2), list(g2))`,
          actualOutput: `1 2 3\n[0, 1, 4, 9] []`,
          explanationUz:
            "Birinchi list(g2) barcha elementlarni [0, 1, 4, 9] iste'mol qiladi; ikkinchi list(g2) bo'sh [] qaytaradi.",
        },
        callout: {
          type: 'trap',
          title: "Tuzoq! Generator faqat bir marta o'qiladi",
          text: "Generator 'iste'mol qilinadi': birinchi list(g) hammasini oldi, ikkinchisiga hech narsa qolmadi. Qayta kerak bo'lsa, generatorni qaytadan yarating (gen() ni yana chaqiring).",
        },
      },
      {
        id: 'ch9-s2',
        heading: 'Cheksiz generatorlar, islice va send()',
        proseUz:
          "while True bilan cheksiz generatorlar yoziladi va itertools.islice yoki for+_ bilan kerakli qismi olinadi. send(x) esa to'xtab turgan (val = yield total) qismiga qiymat yuboradi.",
        example: {
          id: 'ex-9-2',
          title: 'Fibonachchi, islice, send() va skip/drop namunasi',
          code: `from itertools import islice\ndef fib():\n    a, b = 0, 1\n    while True:\n        yield a\n        a, b = b, a + b\nprint(list(islice(fib(), 10)))\n\ndef accumulator():\n    total = 0\n    while True:\n        val = yield total\n        if val is not None:\n            total += val\nacc = accumulator()\nprint(next(acc))\nprint(acc.send(10), acc.send(5), acc.send(3))`,
          actualOutput: `[0, 1, 1, 2, 3, 5, 8, 13, 21, 34]\n0\n10 15 18`,
          explanationUz:
            "send() ishlatishdan oldin albatta bir marta next(acc) chaqirib generatorni birinchi yield gacha olib borish shart!",
        },
      },
    ],
  },
  {
    number: 10,
    title: 'Sinflar va OOP',
    subtitle: 'class, __init__, self, sinf vs obyekt atributi, vorislik va dunder metodlar',
    introUz:
      "Sinf (class) — ma'lumot (atribut) va xatti-harakat (metod)ni birlashtiruvchi qolip. Obyekt — sinfdan yaratilgan nusxa. IOAI savollarida odatda __init__, vorislik, sinf va obyekt atributlari hamda __add__, __mul__ kabi maxsus metodlar so'raladi.",
    pageRange: '29–31-betlar',
    exerciseIds: ['book-10-1', 'book-10-2', 'book-10-3', 'book-10-4', 'book-10-5'],
    sections: [
      {
        id: 'ch10-s1',
        heading: 'Sinf, obyekt atributlari va vorislik',
        proseUz:
          "Sinf atributi barcha obyektlar uchun umumiy; obyekt atributi (self.ball) har bir obyektda alohida. Python atributni avval obyektdan, so'ng sinfdan, keyin ota-sinfdan qidiradi.",
        example: {
          id: 'ex-10-1',
          title: 'Talaba sinfi va Animal/Dog/Cat vorisligi',
          code: `class Talaba:\n    maktab = "IT Park"\n    def __init__(self, ism, ball):\n        self.ism = ism\n        self.ball = ball\na = Talaba("A", 1)\nb = Talaba("B", 2)\nTalaba.maktab = "Yangi"\na.ball = 100\nprint(a.maktab, b.maktab, a.ball, b.ball)\n\nclass Animal:\n    sound = "..."\n    def speak(self): return f"I say {self.sound}"\nclass Dog(Animal): sound = "woof"\nclass Cat(Animal):\n    def speak(self): return "meow"\nprint(Animal().speak(), Dog().speak(), Cat().speak())`,
          actualOutput: `Yangi Yangi 100 2\nI say ... I say woof meow`,
          explanationUz:
            "Talaba.maktab o'zgarsa a va b ikkalasida ham ko'rinadi, lekin a.ball = 100 faqat a ga ta'sir qiladi.",
        },
        callout: {
          type: 'remember',
          title: 'Eslab qoling',
          text: "Sinf atributi (maktab) barcha obyektlar uchun umumiy; obyekt atributi (ball) har bir obyektda alohida. Atributni qidirishda Python avval obyektni, so'ng sinfni, keyin ota-sinfni tekshiradi.",
        },
      },
      {
        id: 'ch10-s2',
        heading: 'Maxsus (dunder) metodlar, zanjir va super()',
        proseUz:
          "__add__, __mul__, __eq__, __len__, __repr__ metodlari +, *, ==, len(), print() operatorlarini o'zingiz yozgan klasslarga moslashtiradi. return self qaytarish metodlarni zanjirlash imkonini beradi.",
        table: {
          title: 'Asosiy maxsus (dunder) metodlar',
          headers: ['Metod', 'Qachon chaqiriladi'],
          rows: [
            ['__init__', 'obyekt yaratilganda'],
            ['__add__ / __mul__', 'a + b / a * b'],
            ['__eq__', 'a == b'],
            ['__len__', 'len(a)'],
            ['__repr__ / __str__', 'print(a) yoki matnga aylantirishda'],
          ],
        },
        example: {
          id: 'ex-10-2',
          title: 'Vec dunder metodlari, zanjir va super()',
          code: `class Vec:\n    def __init__(self, x, y): self.x, self.y = x, y\n    def __add__(self, o): return Vec(self.x + o.x, self.y + o.y)\n    def __mul__(self, s): return Vec(self.x * s, self.y * s)\n    def dot(self, o): return self.x * o.x + self.y * o.y\n    def __repr__(self): return f"Vec({self.x}, {self.y})"\nv = (Vec(1, 2) + Vec(3, 4)) * 2\nprint(v, v.dot(Vec(1, 1)))\n\nclass Hisob:\n    def __init__(self): self.n = 0\n    def qosh(self, k):\n        self.n += k\n        return self\nprint(Hisob().qosh(2).qosh(3).qosh(4).n)`,
          actualOutput: `Vec(8, 12) 20\n9`,
          explanationUz:
            "(Vec(1,2) + Vec(3,4)) = Vec(4,6); * 2 = Vec(8,12); dot((1,1)) = 8 + 12 = 20. qosh() return self qaytargani uchun ketma-ket chaqiriladi.",
        },
      },
    ],
  },
  {
    number: 11,
    title: 'Xatolarni boshqarish (try / except)',
    subtitle: 'finally va return tartibi, except Exception tuzog‘i, xato turlari, else va raise',
    introUz:
      "Xato (exception) paydo bo'lganda dastur to'xtamasligi uchun try/except ishlatiladi. Savollarda ko'pincha qaysi blok qaysi tartibda bajarilishi so'raladi: except, else, finally. Eng ko'p tuzoq — birinchi mos except ushlab olishi.",
    pageRange: '32–34-betlar',
    exerciseIds: ['book-11-1', 'book-11-2', 'book-11-3', 'book-11-4', 'book-11-5'],
    sections: [
      {
        id: 'ch11-s1',
        heading: 'try / except / finally va return poygasi',
        proseUz:
          "finally har doim bajariladi — hatto try yoki except ichida return bo'lsa ham! U return qiymati tashqariga chiqishidan oldin ishlaydi.",
        example: {
          id: 'ex-11-1',
          title: 'return dan oldin ishlovchi finally',
          code: `def bol(a, b):\n    try:\n        return a / b\n    except ZeroDivisionError:\n        return None\n    finally:\n        print("tugadi")\nprint(bol(10, 2))\nprint(bol(1, 0))`,
          actualOutput: `tugadi\n5.0\ntugadi\nNone`,
          explanationUz:
            "bol(10, 2) 5.0 ni qaytarishdan oldin finally 'tugadi' ni chop etadi; shundan keyingina 5.0 chiqadi.",
        },
        callout: {
          type: 'remember',
          title: 'Eslab qoling',
          text: "finally har doim bajariladi — hatto return bo'lsa ham. U return dan oldin ishlaydi, shuning uchun 'tugadi' natijadan oldin chiqadi.",
        },
      },
      {
        id: 'ch11-s2',
        heading: 'except tartibi va keng tarqalgan xatolar',
        proseUz:
          "Python except bloklarini yuqoridan pastga tekshiradi va birinchi mosini bajaradi. Shuning uchun umumiy Exception birinchi tursa, pastdagi ValueError hech qachon ishlamaydi.",
        example: {
          id: 'ex-11-2',
          title: 'except Exception tuzog‘i va 6 asosiy xato turi',
          code: `try:\n    int("abc")\nexcept Exception:\n    print("umumiy xato")\nexcept ValueError:\n    print("ValueError")\n\nfor kod in ["int('x')", "[1, 2][5]", "{'a': 1}['b']", "1 / 0", "'a' + 1", "undefined_var"]:\n    try:\n        eval(kod)\n    except Exception as e:\n        print(f"{kod:16} -> {type(e).__name__}")`,
          actualOutput: `umumiy xato\nint('x')         -> ValueError\n[1, 2][5]        -> IndexError\n{'a': 1}['b']    -> KeyError\n1 / 0            -> ZeroDivisionError\n'a' + 1          -> TypeError\nundefined_var    -> NameError`,
          explanationUz:
            "Aniq xatolar (ValueError, IndexError, KeyError) doim umumiy Exception dan yuqorida yozilishi kerak.",
        },
        callout: {
          type: 'trap',
          title: 'Tuzoq! Umumiy Exception avval kelsa',
          text: "ValueError — Exception ning avlodi, shuning uchun umumiy Exception birinchi turgan bo'lsa, aniq except ValueError hech qachon ishlamaydi.",
        },
      },
      {
        id: 'ch11-s3',
        heading: 'else va raise',
        proseUz:
          "else bloki faqat try ichida xato chiqmaganda ishlaydi. raise esa dasturchi tomonidan ataylab xato ko'tarish uchun kerak.",
        example: {
          id: 'ex-11-3',
          title: 'try / except / else / finally va raise',
          code: `def t(x):\n    try:\n        r = 10 / x\n    except ZeroDivisionError:\n        print("nol")\n    else:\n        print("xato yo'q", r)\n    finally:\n        print("finally")\nt(2)\nt(0)\n\ndef yosh(n):\n    if n < 0:\n        raise ValueError("yosh manfiy bo'lmaydi")\n    return n\ntry:\n    yosh(-1)\nexcept ValueError as e:\n    print("Xato:", e)`,
          actualOutput: `xato yo'q 5.0\nfinally\nnol\nfinally\nXato: yosh manfiy bo'lmaydi`,
          explanationUz:
            "t(2) da xato yo'q -> else ham, finally ham ishlaydi. t(0) da xato -> except va finally ishlaydi.",
        },
      },
    ],
  },
  {
    number: 12,
    title: 'NumPy: massivlar bilan ishlash',
    subtitle: 'arange/linspace, reshape/2D slicing, mantiqiy niqob, axis=0/1, cumsum, A @ B va normallashtirish',
    introUz:
      "NumPy — sonli hisoblashlar kutubxonasi. Uning asosi ndarray massivi: barcha elementlar bir xil turda, amallar butun massivga birdaniga qo'llanadi (vektorlashtirish). IOAI savollarida reshape, indekslash, axis, mantiqiy niqob va cumsum/argmax ko'p so'raladi.",
    pageRange: '35–37-betlar',
    exerciseIds: ['book-12-1', 'book-12-2', 'book-12-3', 'book-12-4', 'book-12-5'],
    sections: [
      {
        id: 'ch12-s1',
        heading: 'Massiv yaratish, reshape va 2D indekslash',
        proseUz:
          "np.arange(start, stop, step) — stop kirmaydi. np.linspace(a, b, n) da ikkala chegara ham kiradi. 2D massivda m[qator, ustun] ishlatiladi.",
        example: {
          id: 'ex-12-1',
          title: 'arange, linspace, reshape(3, 4) va 2D kesish',
          code: `import numpy as np\nprint(np.arange(0, 1, 0.25), np.linspace(0, 1, 5))\nm = np.arange(12).reshape(3, 4)\nprint(m)\nprint(m.shape, m.ndim, m.size)\nprint(m[1, 2], m[-1], m[:, 1], m[1:, ::2], m[1, -2])`,
          actualOutput: `[0.   0.25 0.5  0.75] [0.   0.25 0.5  0.75 1.  ]\n[[ 0  1  2  3]\n [ 4  5  6  7]\n [ 8  9 10 11]]\n(3, 4) 2 12\n6 [ 8  9 10 11] [1 5 9] [[ 4  6]\n [ 8 10]] 6`,
          explanationUz:
            "m[1:, ::2] 1-qatordan oxirigacha hamda har ikkinchi ustunni (0- va 2-ustunlar) oladi: [[4, 6], [8, 10]].",
        },
        callout: {
          type: 'remember',
          title: 'Eslab qoling',
          text: "2D massivda m[qator, ustun]. Ikki nuqta : — 'hammasi'. m[:, 1] — barcha qatorlarning 1-ustuni; m[1:, ::2] — 1-qatordan boshlab, har ikkinchi ustun.",
        },
      },
      {
        id: 'ch12-s2',
        heading: 'Mantiqiy niqob va axis=0 vs axis=1 tuzog‘i',
        proseUz:
          "axis=0 — ustunlar bo'ylab yuqoridan pastga hisoblaydi (qatorlar o'qi yo'qoladi). axis=1 — qatorlar bo'ylab chapdan o'ngga hisoblaydi.",
        example: {
          id: 'ex-12-2',
          title: 'Boolean mask va axis=0 / axis=1',
          code: `a = np.array([10, 20, 30, 40])\nprint(a[a > 15], a[a <= 20], np.sum(a > 15))\nm = np.array([[1, 2, 3], [4, 5, 6]])\nprint(m.sum(), m.sum(axis=0), m.sum(axis=1))\nprint(m.mean(axis=0), m.max(axis=1))`,
          actualOutput: `[20 30 40] [10 20] 3\n21 [5 7 9] [ 6 15]\n[2.5 3.5 4.5] [3 6]`,
          explanationUz:
            "[[1,2,3],[4,5,6]] da axis=0 ustunlar yig'indisini [1+4, 2+5, 3+6] = [5, 7, 9], axis=1 esa qatorlar yig'indisini [6, 15] beradi.",
        },
        callout: {
          type: 'trap',
          title: "Tuzoq! axis=0 ustunlar bo'ylab yig'adi",
          text: "axis=0 — ustunlar bo'ylab yuqoridan pastga hisoblaydi (har ustun uchun bitta natija). axis=1 — qatorlar bo'ylab. 'Axis yo'qoladi' deb eslab qoling.",
        },
      },
      {
        id: 'ch12-s3',
        heading: 'cumsum, argmax, matritsa amallari va normallashtirish',
        proseUz:
          "A * B — element-ma-element ko'paytma; A @ B — haqiqiy matritsa ko'paytmasi. einsum('ij,ji->', A, B) esa trace(A @ B) ni beradi.",
        example: {
          id: 'ex-12-3',
          title: 'cumsum, einsum, diag va Min-Max / Z-score',
          code: `a = np.array([3, -1, 4, -1, 5, -9, 2, 6])\nprint(np.cumsum(a))\nprint(np.argmax(np.cumsum(a)), np.sort(a)[-3:])\nA = np.array([[1, 2], [3, 4]])\nB = np.array([[5, 6], [7, 8]])\nprint(np.trace(A @ B), np.einsum('ij,ji->', A, B))\nv = np.array([50000, 30000, 70000, 40000, 60000, 80000])\nprint(((v - v.min()) / (v.max() - v.min())).round(2))`,
          actualOutput: `[ 3  2  6  5 10  1  3  9]\n4 [4 5 6]\n69 69\n[0.4 0.  0.8 0.2 0.6 1. ]`,
          explanationUz:
            "cumsum = [3,2,6,5,10,1,3,9], eng katta 10 ning indeksi 4. trace(A @ B) = 19 + 50 = 69.",
        },
      },
    ],
  },
  {
    number: 13,
    title: "Pandas: jadval ma'lumotlari",
    subtitle: 'loc/iloc, (&)/(|) qavs tuzog‘i, groupby, fillna/dropna, merge, rolling/pivot, get_dummies',
    introUz:
      "Pandas — jadval (DataFrame) bilan ishlash kutubxonasi. Ma'lumotni filtrlash, guruhlash, birlashtirish va tozalash — IOAI amaliy topshiriqlarining asosiy qismi. Bu bobda eng ko'p kerak bo'ladigan amallar yig'ilgan.",
    pageRange: '38–41-betlar',
    exerciseIds: ['book-13-1', 'book-13-2', 'book-13-3', 'book-13-4', 'book-13-5'],
    sections: [
      {
        id: 'ch13-s1',
        heading: 'DataFrame, tanlash va (&)/(|) filtrlash tuzog‘i',
        proseUz:
          "df.loc[qator, ustun] nom/shart bo'yicha, df.iloc[i, j] esa sonli indeks bo'yicha tanlaydi. Bir nechta shartda and/or ishlamaydi!",
        table: {
          title: 'Pandas asosiy tanlash usullari',
          headers: ['Yozuv', "Ma'nosi"],
          rows: [
            ["df['col']", 'ustunni tanlash (Series)'],
            ['df[shart]', "qatorlarni shart bo'yicha filtrlash"],
            ['df.loc[qator, ustun]', "nom/shart bo'yicha tanlash"],
            ['df.iloc[i, j]', "tartib raqami bo'yicha tanlash"],
          ],
        },
        example: {
          id: 'ex-13-1',
          title: 'DataFrame yaratish, loc, iloc va qavsli filtrlash',
          code: `import pandas as pd\ndf = pd.DataFrame({\n    "ism": ["Ali", "Vali", "Sami", "Zafar"],\n    "yosh": [20, 25, 22, 30],\n    "shahar": ["Toshkent", "Samarqand", "Toshkent", "Buxoro"],\n    "ball": [90, 75, 82, 60]\n})\nprint(df[(df["shahar"] == "Toshkent") & (df["ball"] > 85)]["ism"].tolist())\nprint(df.loc[df["ism"] == "Sami", "ball"].values[0])\nprint(df.iloc[0, 1], df.iloc[1:3, 0].tolist())`,
          actualOutput: `['Ali']\n82\n20 ['Vali', 'Sami']`,
          explanationUz:
            "iloc[1:3, 0] 1- va 2-qatorlardagi 0-ustun ('ism') qiymatlarini oladi -> ['Vali', 'Sami'].",
        },
        callout: {
          type: 'trap',
          title: 'Tuzoq! Pandas filtrlashda qavs va & / |',
          text: "Pandas'da shartlarni birlashtirish uchun and/or emas, & va | ishlatiladi va har bir shart qavs ichida bo'lishi kerak: (a > 1) & (b < 5).",
        },
      },
      {
        id: 'ch13-s2',
        heading: 'groupby, imputatsiya (fillna) va merge',
        proseUz:
          "groupby ma'lumotlarni guruhlab yig'indi/o'rtacha hisoblaydi. fillna() bo'sh (NaN) joylarni to'ldiradi. merge() jadvallarni umumiy ustun bo'yicha birlashtiradi.",
        example: {
          id: 'ex-13-2',
          title: 'groupby, fillna(mean) va inner vs left merge',
          code: `print(df.groupby("shahar")["ball"].mean().to_dict())\nd = pd.DataFrame({"a": [1, None, 3, None], "b": [4, 5, None, 7]})\nprint(d.isna().sum().to_dict())\nprint(d.dropna())\na = pd.DataFrame({"id": [1, 2, 3], "x": [10, 20, 30]})\nb = pd.DataFrame({"id": [2, 3, 4], "y": [200, 300, 400]})\nprint(len(pd.merge(a, b, on="id", how="inner")), len(pd.merge(a, b, on="id", how="left")))`,
          actualOutput: `{'Buxoro': 60.0, 'Samarqand': 75.0, 'Toshkent': 86.0}\n{'a': 2, 'b': 1}\n     a    b\n0  1.0  4.0\n2 3`,
          explanationUz:
            "inner birlashtirish faqat ikkala jadvalda bor id larni (2, 3 -> 2 qator), left esa chapdagi hamma qatorlarni (1, 2, 3 -> 3 qator) saqlaydi.",
        },
        callout: {
          type: 'remember',
          title: 'Eslab qoling',
          text: "inner — faqat ikkala jadvalda ham bor kalitlar; left — chap jadvaldagi hamma qator (o'ngda topilmasa NaN); outer — barchasi.",
        },
      },
      {
        id: 'ch13-s3',
        heading: 'rolling, shift, rank, pivot va get_dummies',
        proseUz:
          "rolling(k) sirpanuvchi oyna hisoblaydi, shift() ustunni siljitadi, rank() o'rin beradi, pivot() jadvalni qayta shakllantiradi, get_dummies() esa one-hot kodlashni bajaradi.",
        example: {
          id: 'ex-13-3',
          title: 'rolling, shift, rank va pivot',
          code: `s = pd.DataFrame({"v": [1, 2, 4, 8, 16]})\nprint(s["v"].rolling(3).sum().tolist())\nprint(s["v"].shift(1).tolist())\nprint(s["v"].rank(ascending=False).tolist())\np = pd.DataFrame({"row": ["x","x","y","y"], "col": ["a","b","a","b"], "val": [1,2,3,4]})\nprint(int(p.pivot(index="row", columns="col", values="val").values.sum()))`,
          actualOutput: `[nan, nan, 7.0, 14.0, 28.0]\n[nan, 1.0, 2.0, 4.0, 8.0]\n[5.0, 4.0, 3.0, 2.0, 1.0]\n10`,
          explanationUz:
            "rolling(3) dastlabki 2 ta o'rinda 3 ta element yetishmagani uchun NaN beradi; keyin 1+2+4=7, 2+4+8=14, 4+8+16=28.",
        },
      },
    ],
  },
  {
    number: 14,
    title: "Mashinaviy o'qitish formulalari Python'da",
    subtitle: 'Min-Max, Z-score, Stratified split, Accuracy/Precision/Recall/F1, MSE, ReLU, Forward Pass, Gradient Descent',
    introUz:
      "IOAI savollaridagi ML qismi asosan oddiy hisob-kitobga keladi: normallashtirish, o'qitish/validatsiya/test bo'linishi, aniqlik ko'rsatkichlari, xato funksiyalari va gradient tushish. Bu bobda har bir formulaning Python kodi berilgan.",
    pageRange: '42–45-betlar',
    exerciseIds: ['book-14-1', 'book-14-2', 'book-14-3', 'book-14-4', 'book-14-5'],
    sections: [
      {
        id: 'ch14-s1',
        heading: 'Min-Max, Z-score va Stratified split',
        proseUz:
          "Min-Max qiymatlarni [0, 1] oralig'iga keltiradi; Z-score o'rtachasi 0 va std=1 bo'lgan standart taqsimotga o'tkazadi. NumPy std() standart bo'yicha ddof=0 (populyatsiya) hisoblaydi.",
        example: {
          id: 'ex-14-1',
          title: 'minmax(), zscore() va stratified split',
          code: `import numpy as np\ndef minmax(x):\n    x = np.array(x, dtype=float)\n    return (x - x.min()) / (x.max() - x.min())\ndef zscore(x):\n    x = np.array(x, dtype=float)\n    return (x - x.mean()) / x.std()\nprint(minmax([10, 20, 15, 30, 25, 40]).round(3))\nprint(zscore([2, 4, 6, 8]).round(2))\ncounts = {"A": 750, "B": 420, "C": 240, "D": 90}\nfor k, n in counts.items():\n    print(k, "val:", int(n * 0.15))`,
          actualOutput: `[0.    0.333 0.167 0.667 0.5   1.   ]\n[-1.34 -0.45  0.45  1.34]\nA val: 112\nB val: 63\nC val: 36\nD val: 13`,
          explanationUz:
            "Stratified splitda har bir sinf o'z ulushini saqlaydi: masalan C=240 ning 15% validatsiya qismi 240 * 0.15 = 36.",
        },
        callout: {
          type: 'remember',
          title: 'Eslab qoling',
          text: "Min-Max: x' = (x − min)/(max − min) — eng katta qiymat doim 1. Z-score: z = (x − o'rtacha)/std — NumPy std() standart bo'yicha populyatsiya og'ishini hisoblaydi (ddof=0).",
        },
      },
      {
        id: 'ch14-s2',
        heading: "Sinflash ko'rsatkichlari va xato funksiyalari",
        proseUz:
          "Confusion matrix (TP, FP, FN, TN) dan Accuracy, Precision, Recall va F1 hisoblanadi. Regressiyada MSE, MAE va RMSE keng qo'llanadi.",
        table: {
          title: "Sinflash ko'rsatkichlari formulalari",
          headers: ["Ko'rsatkich", 'Formula', 'Savol'],
          rows: [
            ['Accuracy', '(TP+TN)/jami', "hammasidan nechtasi to'g'ri?"],
            ['Precision', 'TP/(TP+FP)', "'musbat' dedik — nechtasi haqiqatan musbat?"],
            ['Recall', 'TP/(TP+FN)', 'haqiqiy musbatlarning nechtasini topdik?'],
            ['F1', '2PR/(P+R)', "precision va recall o'rtasidagi muvozanat"],
          ],
        },
        example: {
          id: 'ex-14-2',
          title: 'Accuracy, Precision, Recall, F1 va MSE/MAE/RMSE',
          code: `TP, FP, FN, TN = 30, 10, 20, 40\nacc = (TP + TN) / (TP + FP + FN + TN)\nprec = TP / (TP + FP)\nrec = TP / (TP + FN)\nf1 = 2 * prec * rec / (prec + rec)\nprint(acc, prec, rec, round(f1, 3))\ny = np.array([3, 5, 7])\np = np.array([2, 5, 10])\nprint(round(np.mean((y - p) ** 2), 2), round(np.sqrt(np.mean((y - p) ** 2)), 3))`,
          actualOutput: `0.7 0.75 0.6 0.667\n3.33 1.826`,
          explanationUz:
            "Precision = 30/40 = 0.75; Recall = 30/50 = 0.6; F1 = 2*0.75*0.6/1.35 = 0.667. MSE = (1+0+9)/3 = 3.33.",
        },
      },
      {
        id: 'ch14-s3',
        heading: 'Aktivatsiya, Forward Pass, Gradient Descent va Epoch/Batch',
        proseUz:
          "Neyron tarmoqda har bir qatlam h = aktivatsiya(W @ x + b) formulasi bilan hisoblanadi. Gradient tushish qoidasi: w_yangi = w - lr * gradient.",
        example: {
          id: 'ex-14-3',
          title: 'ReLU, Forward pass, Gradient descent va iteratsiyalar',
          code: `def relu(x): return np.maximum(0, x)\nx = np.array([2, -1, 1])\nW1 = np.array([[2, -3, 0], [-2, 1, -2]])\nb1 = np.array([2, 2])\nprint(W1 @ x + b1, relu(W1 @ x + b1))\nw, lr = 3.0, 0.1\nfor step in range(3):\n    w = w - lr * (2 * (w - 1))\n    print(step, round(w, 4))\nn, batch, epochs = 1200, 50, 10\nprint(n // batch, (n // batch) * epochs)`,
          actualOutput: `[ 9 -5] [9 0]\n0 2.6\n1 2.28\n2 2.024\n24 240`,
          explanationUz:
            "Birinchi neyron 9 chiqaradi; ikkinchisi -5 -> ReLU uni 0 ga aylantiradi. 1200 namuna, batch=50, 10 epoxa -> 24 * 10 = 240 vazn yangilanishi.",
        },
      },
    ],
  },
  {
    number: 15,
    title: "Ehtimollik va kombinatorika Python'da",
    subtitle: 'math.comb/perm, itertools, Fraction, shartli ehtimollik, Bayes, Monte-Karlo va datetime',
    introUz:
      "Kombinatorika va ehtimollik masalalarini qo'lda yechishdan tashqari, Python bilan tekshirib ham ko'rish mumkin: barcha holatlarni sanash (enumeratsiya), math va itertools funksiyalari, aniq kasrlar uchun Fraction. Bu — o'z javobingizni sinash uchun eng yaxshi usul.",
    pageRange: '46–48-betlar',
    exerciseIds: ['book-15-1', 'book-15-2', 'book-15-3', 'book-15-4', 'book-15-5'],
    sections: [
      {
        id: 'ch15-s1',
        heading: 'math, itertools va aniq kasrlar (Fraction)',
        proseUz:
          "math.perm(n, k) — tartib muhim bo'lganda; math.comb(n, k) — tartib muhim bo'lmaganda. Takrorlanuvchi harfli so'zlar (masalan LEVEL) uchun set(permutations(...)) unikallarni sanaydi.",
        table: {
          title: 'Kombinatorika funksiyalari',
          headers: ['Funksiya', 'Formula', "Ma'nosi"],
          rows: [
            ['math.factorial(n)', 'n!', 'n ta narsani tartiblash'],
            ['math.perm(n, k)', 'n!/(n−k)!', "tartib MUHIM (o'rinlashtirish)"],
            ['math.comb(n, k)', 'n!/(k!(n−k)!)', 'tartib MUHIM EMAS (kombinatsiya)'],
          ],
        },
        example: {
          id: 'ex-15-1',
          title: 'comb, perm, itertools va Fraction',
          code: `import math\nfrom itertools import permutations, product\nfrom fractions import Fraction as F\nprint(math.factorial(5), math.comb(5, 2), math.perm(10, 3))\nprint(len(list(permutations("TIGER", 3))), len(set(permutations("LEVEL"))))\nprint(list(product([0, 1], repeat=2)))\nprint(1 - F(5, 6) ** 3, F(math.comb(6, 3), math.comb(10, 3)))`,
          actualOutput: `120 10 720\n60 30\n[(0, 0), (0, 1), (1, 0), (1, 1)]\n91/216 1/6`,
          explanationUz:
            "Fraction suzuvchi vergul xatolarisiz aniq kasr (91/216, 1/6) ko'rinishida hisoblaydi.",
        },
      },
      {
        id: 'ch15-s2',
        heading: 'Hodisalar fazosi, shartli ehtimollik va Bayes funksiyasi',
        proseUz:
          "Shartli ehtimollikda avval shart bo'yicha ro'yxat filtrlanadi (cond), keyin shu ichidan qulay holatlar (fav) sanaladi. 'Kamida bitta' so'ralganda 1 - P(hech biri) formulasi qutqaradi.",
        example: {
          id: 'ex-15-2',
          title: 'Kubiklar fazosi, shartli ehtimollik va Bayes',
          code: `from fractions import Fraction as F\nouts = [(a, b) for a in range(1, 7) for b in range(1, 7)]\ncond = [o for o in outs if 2 in o]\nprime = {2, 3, 5, 7, 11}\nfav = [o for o in cond if sum(o) in prime]\nprint(len(cond), len(fav), F(len(fav), len(cond)))\ndef bayes(p_a, p_b_given_a, p_b_given_not_a):\n    p_b = p_a * p_b_given_a + (1 - p_a) * p_b_given_not_a\n    return p_a * p_b_given_a / p_b\nprint(round(bayes(0.01, 0.95, 0.05), 4))`,
          actualOutput: `11 6 6/11\n0.161`,
          explanationUz:
            "Kamida bitta kubikda 2 tushgan 11 ta juftlik ichida 6 tasining yig'indisi tub son -> 6/11. 1% kasallik testida Bayes 0.161 (16.1%) beradi.",
        },
        callout: {
          type: 'remember',
          title: 'Eslab qoling',
          text: "'Kamida bitta' ibora ko'rinsa, deyarli doim 1 − P(hech biri) usulini ishlating.",
        },
      },
      {
        id: 'ch15-s3',
        heading: 'Monte-Karlo simulyatsiyasi va hafta kuni (datetime)',
        proseUz:
          "random bilan minglab tajriba o'tkazib nazariy javobni tekshirish (Monte-Karlo) va datetime.date bilan kalendar masalalarini (" + '"juma, 13-sana"' + ") bir necha qatorda yechish mumkin.",
        example: {
          id: 'ex-15-3',
          title: 'Monte-Karlo va keyingi juma, 13-sanani topish',
          code: `import random, datetime\nrandom.seed(1)\nn = 100000\nhits = sum(1 for _ in range(n) if random.randint(1, 6) + random.randint(1, 6) == 5)\nprint(abs(hits / n - 1 / 9) < 0.01)\nprint(datetime.date(2012, 1, 13).strftime("%A"))\nfor m in range(2, 13):\n    x = datetime.date(2012, m, 13)\n    if x.weekday() == 4:\n        print("Keyingi juma, 13:", x)\n        break`,
          actualOutput: `True\nFriday\nKeyingi juma, 13: 2012-04-13`,
          explanationUz:
            "datetime'da weekday() 0=Dushanba, ..., 4=Juma. 2012-yil kabisa yili bo'lgani uchun fevral 29 kun va keyingi juma-13 aprelga to'g'ri keladi.",
        },
      },
    ],
  },
];

export const TRAP_ITEMS: TrapItem[] = [
  {
    id: 'trap-01',
    chapterNumber: 1,
    expr: '-7 // 2',
    result: '-4',
    reason: '// pastga (minus cheksizlik tomon) yaxlitlaydi, nolga emas',
    quizPrompt: 'Manfiy butun bo‘lishda Python qaysi tomonga yaxlitlaydi?',
    quizCode: 'print(-7 // 2)',
    options: ['-4', '-3', '-3.5', '4'],
    correctIndex: 0,
    explanationUz: '-7 / 2 = -3.5. Undan kichik eng katta butun son -4 dir.',
  },
  {
    id: 'trap-02',
    chapterNumber: 1,
    expr: '-7 % 3',
    result: '2',
    reason: "qoldiq doim bo'luvchining ishorasida bo'ladi",
    quizPrompt: 'Quyidagi qoldiq amalining natijasi nima?',
    quizCode: 'print(-7 % 3)',
    options: ['2', '-1', '1', '-2'],
    correctIndex: 0,
    explanationUz: '-7 = 3 * (-3) + 2, shuning uchun musbat bo‘luvchi (3) bilan qoldiq +2 bo‘ladi.',
  },
  {
    id: 'trap-03',
    chapterNumber: 1,
    expr: 'int(-7.9)',
    result: '-7',
    reason: 'int() kasr qismini nol tomon kesib tashlaydi',
    quizPrompt: 'int(-7.9) ning natijasi nima?',
    quizCode: 'print(int(-7.9))',
    options: ['-7', '-8', '-7.0', 'Error'],
    correctIndex: 0,
    explanationUz: 'int() // dan farqli ravishda yaxlitlamaydi, shunchaki .9 qismini olib tashlaydi: -7.',
  },
  {
    id: 'trap-04',
    chapterNumber: 1,
    expr: 'round(2.5)',
    result: '2',
    reason: 'juft songa yaqinlashtirish (bankir yaxlitlashi)',
    quizPrompt: 'round(2.5) va round(3.5) mos ravishda nimani qaytaradi?',
    quizCode: 'print(round(2.5), round(3.5))',
    options: ['2 4', '3 4', '2 3', '3 3'],
    correctIndex: 0,
    explanationUz: 'Python .5 holatida eng yaqin JUFT butun songa yaxlitlaydi: 2.5 -> 2, 3.5 -> 4.',
  },
  {
    id: 'trap-05',
    chapterNumber: 1,
    expr: '2 ** 3 ** 2',
    result: '512',
    reason: "** operatori o'ngdan chapga bajariladi",
    quizPrompt: 'Daraja zanjiri qaysi tartibda hisoblanadi?',
    quizCode: 'print(2 ** 3 ** 2)',
    options: ['512', '64', '36', '12'],
    correctIndex: 0,
    explanationUz: "Avval o'ngdagi 3 ** 2 = 9, keyin 2 ** 9 = 512 bajariladi.",
  },
  {
    id: 'trap-06',
    chapterNumber: 4,
    expr: '(5) / (5,)',
    result: 'int / tuple',
    reason: 'kortejni qavs emas, vergul yaratadi',
    quizPrompt: 'Quyidagilarning turi qanday?',
    quizCode: 'print(type((5)).__name__, type((5,)).__name__)',
    options: ['int tuple', 'tuple tuple', 'int int', 'Error'],
    correctIndex: 0,
    explanationUz: 'Bitta elementli kortej oxirida albatta vergul bo‘lishi kerak: (5,).',
  },
  {
    id: 'trap-07',
    chapterNumber: 4,
    expr: 'type({})',
    result: 'dict',
    reason: "bo'sh to'plam set() bilan yaratiladi, {} esa lug'atdir",
    quizPrompt: 'type({}) nimani qaytaradi?',
    quizCode: 'print(type({}) == dict, type({}) == set)',
    options: ['True False', 'False True', 'True True', 'False False'],
    correctIndex: 0,
    explanationUz: "Bo'sh figurali qavs {} Pythonda doim bo'sh lug'at (dict) yaratadi.",
  },
  {
    id: 'trap-08',
    chapterNumber: 3,
    expr: 'a = b; b.append(1)',
    result: "a ham o'zgaradi",
    reason: "ro'yxat havola (alias) orqali uzatiladi, nusxa olinmaydi",
    quizPrompt: 'Nusxa olinmaganda a qanday o‘zgaradi?',
    quizCode: 'a = [10]\nb = a\nb.append(1)\nprint(a)',
    options: ['[10, 1]', '[10]', '[1]', 'Error'],
    correctIndex: 0,
    explanationUz: 'b = a faqat ikkinchi ism yaratadi; ikkisi ham bitta ro‘yxatga ishora qiladi.',
  },
  {
    id: 'trap-09',
    chapterNumber: 3,
    expr: 'x = a.sort()',
    result: 'x = None',
    reason: "sort() joyida tartiblaydi va None qaytaradi",
    quizPrompt: 'x ning qiymati nima bo‘ladi?',
    quizCode: 'a = [3, 1, 2]\nx = a.sort()\nprint(x)',
    options: ['None', '[1, 2, 3]', '[3, 1, 2]', 'Error'],
    correctIndex: 0,
    explanationUz: 'a.sort() a ning ichini saralaydi, lekin o‘zi None qaytaradi. Yangi ro‘yxat uchun sorted(a) ishlating.',
  },
  {
    id: 'trap-10',
    chapterNumber: 7,
    expr: 'def f(l=[]):',
    result: "umumiy ro'yxat",
    reason: "standart argument funksiya e'lonida faqat bir marta yaratiladi",
    quizPrompt: 'Uchinchi chaqiruv nimani chop etadi?',
    quizCode: 'def f(v, l=[]):\n    l.append(v)\n    return len(l)\nf(1); f(2); print(f(3))',
    options: ['3', '1', '2', 'Error'],
    correctIndex: 0,
    explanationUz: 'Bitta umumiy ro‘yxatga 1, 2, 3 ketma-ket qo‘shilib uzunligi 3 ga yetadi.',
  },
  {
    id: 'trap-11',
    chapterNumber: 8,
    expr: '[lambda: i for i in range(3)]',
    result: 'hammasi 2',
    reason: "late binding: sikl tugagach i = 2 bo'ladi; i=i bilan hal qilinadi",
    quizPrompt: 'Chiqish natijasi qanday bo‘ladi?',
    quizCode: 'fs = [lambda: i for i in range(3)]\nprint([f() for f in fs])',
    options: ['[2, 2, 2]', '[0, 1, 2]', '[0, 0, 0]', 'Error'],
    correctIndex: 0,
    explanationUz: 'Barcha lambdalar bitta i o‘zgaruvchisiga bog‘lanadi; sikl tugagach i = 2.',
  },
  {
    id: 'trap-12',
    chapterNumber: 9,
    expr: 'list(g); list(g)',
    result: "ikkinchisi bo'sh []",
    reason: "generator bir martalik (iste'mol qilinadi)",
    quizPrompt: 'Ikkinchi list(g) nimani qaytaradi?',
    quizCode: 'g = (x for x in [1, 2])\nprint(list(g), list(g))',
    options: ['[1, 2] []', '[1, 2] [1, 2]', '[] []', 'StopIteration'],
    correctIndex: 0,
    explanationUz: 'Birinchi list(g) generatordagi hamma qiymatni olib bo‘ladi, ikkinchisida hech narsa qolmaydi.',
  },
  {
    id: 'trap-13',
    chapterNumber: 11,
    expr: 'try/finally + return',
    result: 'finally oldin',
    reason: 'finally return dan oldin har doim ishlaydi',
    quizPrompt: 'Natija qanday tartibda chiqadi?',
    quizCode: 'def f():\n    try: return "A"\n    finally: print("B")\nprint(f())',
    options: ['B, keyin A', 'A, keyin B', 'Faqat A', 'Faqat B'],
    correctIndex: 0,
    explanationUz: 'Funksiya return "A" ni qaytarishidan oldin finally ichidagi print("B") ni bajaradi.',
  },
  {
    id: 'trap-14',
    chapterNumber: 11,
    expr: 'except Exception avval',
    result: 'aniq except ishlamaydi',
    reason: 'yuqoridan pastga birinchi mos except bajariladi',
    quizPrompt: 'Nima chop etiladi?',
    quizCode: 'try: int("x")\nexcept Exception: print("E")\nexcept ValueError: print("V")',
    options: ['E', 'V', 'E va V', 'Error'],
    correctIndex: 0,
    explanationUz: 'ValueError ham Exception bo‘lgani uchun birinchi blok uni darhol ushlab oladi.',
  },
  {
    id: 'trap-15',
    chapterNumber: 12,
    expr: 'm.sum(axis=0)',
    result: "ustunlar yig'indisi",
    reason: "axis=0 — qatorlar o'qi yo'qoladi (yuqoridan pastga yig'adi)",
    quizPrompt: 'a = [[1, 2], [3, 4]] bo‘lsa, a.sum(axis=0) nima beradi?',
    quizCode: 'import numpy as np\na = np.array([[1, 2], [3, 4]])\nprint(a.sum(axis=0))',
    options: ['[4 6]', '[3 7]', '10', '[1 2 3 4]'],
    correctIndex: 0,
    explanationUz: 'axis=0 har bir ustunni pastga qarab qo‘shadi: [1+3, 2+4] = [4, 6].',
  },
  {
    id: 'trap-16',
    chapterNumber: 12,
    expr: 'np.arange(0, 1, 0.25)',
    result: '[0 .25 .5 .75]',
    reason: 'arange da stop (1) kirmaydi',
    quizPrompt: 'np.arange(0, 1, 0.25) nechta element qaytaradi?',
    quizCode: 'import numpy as np\nprint(len(np.arange(0, 1, 0.25)))',
    options: ['4', '5', '3', '2'],
    correctIndex: 0,
    explanationUz: 'arange stop qiymatini kiritmaydi: 0.0, 0.25, 0.5, 0.75 -> 4 ta.',
  },
  {
    id: 'trap-17',
    chapterNumber: 13,
    expr: 'df[(a) & (b)]',
    result: 'qavs shart',
    reason: 'Pandas da and/or emas, qavslangan &/| ishlatiladi',
    quizPrompt: 'Pandas DataFrame ni ikki shart bilan filtrlashning to‘g‘ri usuli:',
    quizCode: 'df[___]',
    options: ['(df["a"] > 1) & (df["b"] < 5)', 'df["a"] > 1 and df["b"] < 5', 'df["a"] > 1 & df["b"] < 5', '(df["a"] > 1) && (df["b"] < 5)'],
    correctIndex: 0,
    explanationUz: '& operatori ustuvorligi yuqori bo‘lgani uchun har bir shart () ichiga olinishi shart.',
  },
  {
    id: 'trap-18',
    chapterNumber: 1,
    expr: '0.1 + 0.2 == 0.3',
    result: 'False',
    reason: "kasr sonlarni == bilan emas, abs(x - y) < 1e-9 bilan solishtiring",
    quizPrompt: 'print(0.1 + 0.2 == 0.3) natijasi nima?',
    quizCode: 'print(0.1 + 0.2 == 0.3)',
    options: ['False', 'True', 'None', 'Error'],
    correctIndex: 0,
    explanationUz: 'Ikkilik suzuvchi vergulda 0.1 + 0.2 = 0.30000000000000004 bo‘ladi, shuning uchun False.',
  },
];

export const GLOSSARY_ITEMS: GlossaryItem[] = [
  { id: 'gl-01', term: 'alias', meaningUz: 'bitta obyektga ishora qiluvchi ikkinchi nom (b = a)', chapterNumber: 3, example: 'b = a; b.append(4)' },
  { id: 'gl-02', term: 'argument / parameter', meaningUz: "funksiyaga beriladigan qiymat / funksiya e'lonidagi nom", chapterNumber: 7, example: 'def f(param): ...; f(arg)' },
  { id: 'gl-03', term: 'array (massiv)', meaningUz: 'NumPy ning bir xil turdagi elementlar jadvali', chapterNumber: 12, example: 'np.array([1, 2, 3])' },
  { id: 'gl-04', term: 'axis', meaningUz: "massivning o'qi: 0 — qatorlar bo'ylab (ustunlar natijasi), 1 — ustunlar bo'ylab", chapterNumber: 12, example: 'm.sum(axis=0)' },
  { id: 'gl-05', term: 'base case', meaningUz: "rekursiyaning to'xtash sharti", chapterNumber: 7, example: 'if n <= 1: return 1' },
  { id: 'gl-06', term: 'boolean mask', meaningUz: 'True/False massivi; elementlarni filtrlash uchun', chapterNumber: 12, example: 'a[a > 15]' },
  { id: 'gl-07', term: 'broadcasting', meaningUz: "turli o'lchamdagi massivlar ustida avtomatik amal", chapterNumber: 12, example: 'x + np.array([10, 20, 30])' },
  { id: 'gl-08', term: 'class / object', meaningUz: 'sinf (qolip) / obyekt (sinfdan yaratilgan nusxa)', chapterNumber: 10, example: 't = Talaba("Ali", 90)' },
  { id: 'gl-09', term: 'closure', meaningUz: "tashqi funksiya o'zgaruvchisini eslab qoladigan ichki funksiya", chapterNumber: 8, example: 'def make_adder(n): return lambda x: x + n' },
  { id: 'gl-10', term: 'comprehension', meaningUz: 'sikl+shartni bir qatorga yozish: [x for x in ...]', chapterNumber: 6, example: '[x ** 2 for x in range(5)]' },
  { id: 'gl-11', term: 'DataFrame', meaningUz: 'pandas jadvali (qator va ustunlar)', chapterNumber: 13, example: 'pd.DataFrame({"a": [1, 2]})' },
  { id: 'gl-12', term: 'decorator', meaningUz: "funksiyani o'rab, unga qo'shimcha xatti-harakat beradigan funksiya", chapterNumber: 8, example: '@memoize' },
  { id: 'gl-13', term: 'default argument', meaningUz: 'argument berilmasa ishlatiladigan standart qiymat', chapterNumber: 7, example: 'def salom(ism, til="uz"):' },
  { id: 'gl-14', term: 'dictionary (dict)', meaningUz: "kalit-qiymat juftliklari lug'ati", chapterNumber: 4, example: '{"ali": 20}' },
  { id: 'gl-15', term: 'exception', meaningUz: 'bajarilish paytidagi xato (ValueError, KeyError, ...)', chapterNumber: 11, example: 'try: ... except ValueError:' },
  { id: 'gl-16', term: 'f-string', meaningUz: 'f"...{x}..." — qiymatni matn ichiga qo\'yish', chapterNumber: 1, example: 'f"{score:.1f}"' },
  { id: 'gl-17', term: 'generator', meaningUz: 'qiymatlarni bittadan hosil qiladigan funksiya (yield)', chapterNumber: 9, example: 'def fib(): yield a' },
  { id: 'gl-18', term: 'immutable / mutable', meaningUz: "o'zgarmas (str, tuple) / o'zgaruvchan (list, dict, set)", chapterNumber: 2, example: 's[0] = "H" -> TypeError' },
  { id: 'gl-19', term: 'index', meaningUz: 'elementning tartib raqami (0 dan boshlanadi)', chapterNumber: 2, example: 's[0], nums[-1]' },
  { id: 'gl-20', term: 'inheritance', meaningUz: 'vorislik: sinfning boshqa sinfdan xususiyat olishi', chapterNumber: 10, example: 'class Dog(Animal):' },
  { id: 'gl-21', term: 'lambda', meaningUz: 'nomsiz bir qatorli funksiya', chapterNumber: 7, example: 'lambda x: x ** 2' },
  { id: 'gl-22', term: 'merge', meaningUz: "ikki jadvalni kalit bo'yicha birlashtirish", chapterNumber: 13, example: 'pd.merge(a, b, on="id")' },
  { id: 'gl-23', term: 'modulo (%)', meaningUz: "bo'lishdan qoldiq", chapterNumber: 1, example: '17 % 5 == 2' },
  { id: 'gl-24', term: 'NaN', meaningUz: "'son emas' — yetishmayotgan qiymat belgisi", chapterNumber: 13, example: 'd.fillna(d.mean())' },
  { id: 'gl-25', term: 'recursion', meaningUz: "funksiyaning o'zini chaqirishi", chapterNumber: 7, example: 'return n * fakt(n - 1)' },
  { id: 'gl-26', term: 'reshape', meaningUz: "massiv shaklini (qator×ustun) o'zgartirish", chapterNumber: 12, example: 'np.arange(12).reshape(3, 4)' },
  { id: 'gl-27', term: 'scope', meaningUz: "o'zgaruvchining ko'rinish sohasi (lokal / global)", chapterNumber: 7, example: 'global x / nonlocal c' },
  { id: 'gl-28', term: 'slice', meaningUz: 'kesim: s[start:stop:step]', chapterNumber: 2, example: 's[::-1]' },
  { id: 'gl-29', term: 'stratified split', meaningUz: "sinflar ulushini saqlagan holda bo'lish", chapterNumber: 14, example: 'int(n * 0.70)' },
  { id: 'gl-30', term: 'tuple', meaningUz: "o'zgarmas tartiblangan to'plam (1, 2, 3)", chapterNumber: 4, example: 'single = (5,)' },
  { id: 'gl-31', term: 'vectorization', meaningUz: "sikl o'rniga butun massivga bir vaqtda amal qo'llash", chapterNumber: 12, example: 'a * 2' },
  { id: 'gl-32', term: 'yield', meaningUz: "generatorda qiymatni qaytarib, ishni to'xtatib turish", chapterNumber: 9, example: 'val = yield total' },
];
