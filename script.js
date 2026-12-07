			const SUBJ = [
				[
					'mat',
					'Matematika',
					'🧮',
					'#dbeafe',
					[
						['12 × 8 = ?', ['96', '86', '108', '98'], 0],
						['Uchburchak ichki burchaklari yig‘indisi?', ['90°', '180°', '270°', '360°'], 1],
						['√144 = ?', ['11', '12', '14', '16'], 1],
					],
				],
				[
					'inf',
					'Informatika',
					'💻',
					'#e0e7ff',
					[
						['1 bayt necha bitga teng?', ['4', '8', '16', '2'], 1],
						['CPU nima?', ['Xotira', 'Protsessor', 'Monitor', 'Sichqoncha'], 1],
						['HTML nima?', ['Dasturlash tili', 'Belgilash tili', 'Ma’lumotlar bazasi', 'Operatsion tizim'], 1],
					],
				],
				[
					'fiz',
					'Fizika',
					'⚛️',
					'#fee2e2',
					[
						['Tezlik formulasi?', ['v = s/t', 'v = s·t', 'v = t/s', 'v = s+t'], 0],
						['Kuch birligi?', ['Joul', 'Nyuton', 'Vatt', 'Paskal'], 1],
						['Yorug‘lik tezligi taxminan?', ['3·10⁸ m/s', '3·10⁶ m/s', '3·10⁵ m/s', '3·10¹⁰ m/s'], 0],
					],
				],
				[
					'kim',
					'Kimyo',
					'🧪',
					'#ffedd5',
					[
						['Suvning formulasi?', 'CO₂ H₂O O₂ NaCl'.split(' '), 1],
						['Osh tuzi formulasi?', 'NaCl KCl HCl NaOH'.split(' '), 0],
						['Kislorod belgisi?', ['K', 'O', 'Ox', 'Os'], 1],
					],
				],
				[
					'bio',
					'Biologiya',
					'🧬',
					'#dcfce7',
					[
						['Fotosintez qayerda sodir bo‘ladi?', ['Mitoxondriya', 'Xloroplast', 'Yadro', 'Ribosoma'], 1],
						['Inson yuragi necha kamerali?', ['2', '3', '4', '5'], 2],
						['DNK nimani saqlaydi?', ['Energiya', 'Irsiy axborot', 'Suv', 'Yog‘'], 1],
					],
				],
				[
					'tar',
					'Tarix',
					'🏛️',
					'#fef3c7',
					[
						['Amir Temur tug‘ilgan yil?', ['1336', '1405', '1220', '1500'], 0],
						['Mirzo Ulug‘bek nima bilan mashhur?', ['Astronomiya', 'Sarbozlik', 'Savdo', 'Me’morchilik'], 0],
						['O‘zbekiston mustaqillik yili?', ['1989', '1991', '1993', '1995'], 1],
					],
				],
				[
					'geo',
					'Geografiya',
					'🌍',
					'#cffafe',
					[
						['O‘zbekiston poytaxti?', ['Samarqand', 'Toshkent', 'Buxoro', 'Andijon'], 1],
						['Eng katta okean?', ['Atlantika', 'Hind', 'Tinch', 'Shimoliy Muz'], 2],
						['Orol dengizi qaysi mintaqada?', ['Markaziy Osiyo', 'Yevropa', 'Afrika', 'Amerika'], 0],
					],
				],
				[
					'ona',
					'Ona tili',
					'📖',
					'#fce7f3',
					[
						['‘Kitob’ so‘zida nechta bo‘g‘in bor?', ['1', '2', '3', '4'], 1],
						['Fe’l nimani bildiradi?', ['Narsa', 'Harakat', 'Belgi', 'Son'], 1],
						['Ot qaysi savolga javob beradi?', ['Kim? Nima?', 'Qanday?', 'Nima qildi?', 'Necha?'], 0],
					],
				],
				[
					'adb',
					'Adabiyot',
					'📚',
					'#ede9fe',
					[
						['‘Alpomish’ qanday asar?', ['Doston', 'Roman', 'Ertak', 'She’r'], 0],
						['‘O‘tkan kunlar’ muallifi?', ['Cho‘lpon', 'Abdulla Qodiriy', 'Oybek', 'G‘afur G‘ulom'], 1],
						['‘Xamsa’ muallifi?', ['Navoiy', 'Bobur', 'Lutfiy', 'Mashrab'], 0],
					],
				],
				[
					'ing',
					'Ingliz tili',
					'🇬🇧',
					'#e0f2fe',
					[
						['‘Apple’ ma’nosi?', ['Olma', 'Nok', 'Uzum', 'Anor'], 0],
						['I ___ a student.', ['am', 'is', 'are', 'be'], 0],
						['‘Go’ fe’lining o‘tgan zamoni?', ['goed', 'went', 'gone', 'going'], 1],
					],
				],
				[
					'rus',
					'Rus tili',
					'🇷🇺',
					'#fee2e2',
					[
						['‘Спасибо’ ma’nosi?', ['Salom', 'Rahmat', 'Xayr', 'Iltimos'], 1],
						['‘Книга’ ma’nosi?', ['Daftar', 'Kitob', 'Qalam', 'Stol'], 1],
						['‘Привет’ ma’nosi?', ['Salom', 'Rahmat', 'Kechirasiz', 'Xayr'], 0],
					],
				],
				[
					'tab',
					'Tabiiy fanlar',
					'🔬',
					'#d1fae5',
					[
						['Yer Quyosh atrofida necha kunda aylanadi?', ['30', '365', '180', '24'], 1],
						['Suv necha °C da qaynaydi?', ['50', '90', '100', '120'], 2],
						['Quyosh tizimidagi eng yaqin yulduz?', ['Sirius', 'Quyosh', 'Mars', 'Oy'], 1],
					],
				],
			];
			const X = {
				mat: [
					[
						'Kasrlar va foizlar',
						'Kasr butunning qismini bildiradi. 1% — butunning yuzdan bir qismi.',
						[
							['1/2 + 1/4 = ?', '3/4|2/6|1/6|2/4', 0],
							['200 ning 10% i nechta?', '10|20|2|40', 1],
							['0,5 ning kasr ko‘rinishi?', '1/2|1/5|1/4|2/5', 0],
						],
					],
					[
						'Tenglamalar',
						'Tenglamada noma’lumni topish uchun ikkala tomonga bir xil amal qo‘llanadi.',
						[
							['x + 7 = 15, x = ?', '6|8|22|9', 1],
							['3x = 21, x = ?', '7|6|18|63', 0],
							['2x − 4 = 10, x = ?', '3|6|7|8', 2],
						],
					],
				],
				inf: [
					[
						'Kompyuter qurilmalari',
						'Kiritish qurilmalari ma’lumot beradi, chiqarish qurilmalari natijani ko‘rsatadi.',
						[
							['Klaviatura qaysi qurilma?', 'Kiritish|Chiqarish|Xotira|Tarmoq', 0],
							['Printer qaysi qurilma?', 'Kiritish|Chiqarish|Protsessor|Sichqoncha', 1],
							['RAM nima?', 'Doimiy xotira|Operativ xotira|Monitor|Protsessor', 1],
						],
					],
					[
						'Internet va xavfsizlik',
						'Kuchli parol harf, raqam va belgilardan iborat bo‘ladi.',
						[
							['Eng kuchli parol qaysi?', '12345|parol|aB7#kP9!x|ismim', 2],
							['URL nima?', 'Veb-sahifa manzili|Virus|Brauzer|Fayl turi', 0],
							['Phishing nima?', 'Aldov orqali ma’lumot o‘g‘irlash|Tezlik|Dastur turi|Tarmoq kabeli', 0],
						],
					],
				],
				fiz: [
					[
						'Kuch va harakat',
						'Nyutonning ikkinchi qonuni: F = m·a.',
						[
							['F = m·a da a nima?', 'Massa|Tezlanish|Vaqt|Yo‘l', 1],
							['2 kg jism 3 m/s² tezlanish olsa, F = ?', '5 N|6 N|1,5 N|9 N', 1],
							['Massa birligi?', 'Kilogramm|Nyuton|Metr|Sekund', 0],
						],
					],
					[
						'Elektr',
						'Om qonuni: I = U/R.',
						[
							['Tok kuchi birligi?', 'Volt|Amper|Om|Vatt', 1],
							['U = 12 V, R = 4 Ω bo‘lsa, I = ?', '48 A|3 A|8 A|0,3 A', 1],
							['Kuchlanish birligi?', 'Volt|Amper|Om|Joul', 0],
						],
					],
				],
				kim: [
					[
						'Atom tuzilishi',
						'Atom yadro va elektronlardan iborat; yadroda proton va neytron bor.',
						[
							['Proton zaryadi?', 'Manfiy|Musbat|Zaryadsiz|O‘zgaruvchan', 1],
							['Elektron zaryadi?', 'Musbat|Manfiy|Zaryadsiz|Ikkalasi', 1],
							['Vodorodning tartib raqami?', '1|2|8|11', 0],
						],
					],
					[
						'Kislota va ishqor',
						'pH 7 dan kichik bo‘lsa kislotali, katta bo‘lsa ishqoriy muhit.',
						[
							['pH = 7 qaysi muhit?', 'Kislotali|Neytral|Ishqoriy|Tuzli', 1],
							['HCl nima?', 'Xlorid kislota|Ishqor|Suv|Tuz', 0],
							['NaOH nima?', 'Kislota|Ishqor|Gaz|Metall', 1],
						],
					],
				],
				bio: [
					[
						'Hujayra',
						'Hujayra tiriklikning asosiy birligi: yadro, sitoplazma, membrana.',
						[
							['Energiya ishlab chiqaruvchi organoid?', 'Mitoxondriya|Ribosoma|Vakuola|Yadro', 0],
							['Irsiyat markazi?', 'Yadro|Membrana|Vakuola|Sitoplazma', 0],
							['Hujayrani kim kashf etgan?', 'Guk|Darvin|Mendel|Pasteur', 0],
						],
					],
					[
						'Inson tanasi',
						'Qon tomirlar orqali butun tanaga kislorod tashiydi.',
						[
							['Qonda kislorod tashuvchi?', 'Eritrositlar|Leykositlar|Trombositlar|Plazma', 0],
							['O‘pka vazifasi?', 'Nafas olish|Hazm qilish|Eshitish|Ko‘rish', 0],
							['Eng katta ichki a’zo?', 'Jigar|Yurak|Buyrak|Oshqozon', 0],
						],
					],
				],
				tar: [
					[
						'Buyuk allomalar',
						'Markaziy Osiyo IX–XV asrlarda fan va madaniyat markazi bo‘lgan.',
						[
							['Algebra asoschisi?', 'Al-Xorazmiy|Beruniy|Ibn Sino|Navoiy', 0],
							['‘Tib qonunlari’ muallifi?', 'Ibn Sino|Beruniy|Farobiy|Ulug‘bek', 0],
							['‘Boburnoma’ muallifi?', 'Bobur|Temur|Navoiy|Ulug‘bek', 0],
						],
					],
					[
						'Mustaqillik va bayramlar',
						'O‘zbekiston 1991-yilda mustaqillikka erishdi, Konstitutsiya 1992-yilda qabul qilindi.',
						[
							['Mustaqillik bayrami?', '1-sentabr|9-may|21-mart|8-dekabr', 0],
							['Konstitutsiya kuni?', '8-dekabr|1-sentabr|21-mart|9-may', 0],
							['Navro‘z bayrami?', '21-mart|1-yanvar|8-mart|9-may', 0],
						],
					],
				],
				geo: [
					[
						'Qit’alar',
						'Yerda 6 ta qit’a bor.',
						[
							['Eng katta qit’a?', 'Osiyo|Afrika|Yevropa|Avstraliya', 0],
							['Misr piramidalari qaysi qit’ada?', 'Afrika|Osiyo|Amerika|Yevropa', 0],
							['Qit’alar soni?', '5|6|7|8', 1],
						],
					],
					[
						'O‘zbekiston tabiati',
						'O‘zbekiston iqlimi keskin kontinental: yozi issiq, qishi sovuq.',
						[
							['O‘zbekiston iqlimi?', 'Keskin kontinental|Tropik|Qutb|Dengiz', 0],
							['Qizilqum nima?', 'Cho‘l|Tog‘|Dengiz|Daryo', 0],
							['Amudaryo qaysi dengizga quyilgan?', 'Orol|Kaspiy|Qora|Baltika', 0],
						],
					],
				],
				ona: [
					[
						'Sifat va son',
						'Sifat narsaning belgisini, son miqdorini bildiradi.',
						[
							['‘Qizil’ qaysi so‘z turkumi?', 'Sifat|Ot|Fe’l|Son', 0],
							['‘Beshta’ qaysi so‘z turkumi?', 'Son|Ot|Sifat|Ravish', 0],
							['‘Yugurmoq’ qaysi so‘z turkumi?', 'Fe’l|Ot|Sifat|Son', 0],
						],
					],
					[
						'Gap bo‘laklari',
						'Ega kim? nima? savoliga, kesim nima qildi? savoliga javob beradi.',
						[
							['‘Bola kitob o‘qidi’ gapida ega?', 'Bola|Kitob|O‘qidi|Yo‘q', 0],
							['Kesim qaysi savolga javob beradi?', 'Nima qildi?|Kim?|Qaysi?|Qayer?', 0],
							['Ega qaysi savolga javob beradi?', 'Kim? Nima?|Nima qildi?|Qanday?|Necha?', 0],
						],
					],
				],
				adb: [
					[
						'Alisher Navoiy',
						'Navoiy — o‘zbek adabiy tilining asoschisi, ‘Xamsa’ muallifi.',
						[
							['Navoiy qaysi asrda yashagan?', 'XV|X|XIX|XX', 0],
							['Navoiyning taxallusi?', 'Foniy|Bobur|Muqimiy|Furqat', 0],
							['‘Xamsa’ nechta dostondan iborat?', '5|3|7|10', 0],
						],
					],
					[
						'Zamonaviy adabiyot',
						'XX asr o‘zbek adabiyotida roman janri rivojlandi.',
						[
							['‘Mehrobdan chayon’ muallifi?', 'Abdulla Qodiriy|Oybek|Cho‘lpon|Hamza', 0],
							['‘Navoiy’ romani muallifi?', 'Oybek|Qodiriy|Cho‘lpon|Hamza', 0],
							['‘Kecha va kunduz’ muallifi?', 'Cho‘lpon|Oybek|Qodiriy|Hamza', 0],
						],
					],
				],
				ing: [
					[
						'Present Simple',
						'He/she/it bilan fe’lga -s qo‘shiladi.',
						[
							['She ___ to school.', 'goes|go|going|gone', 0],
							['They ___ football.', 'plays|play|playing|is play', 1],
							['He ___ tea.', 'drink|drinks|drinking|drank', 1],
						],
					],
					[
						'Ranglar va sonlar',
						'Red — qizil, blue — ko‘k, seven — yetti.',
						[
							['‘Red’ ma’nosi?', 'Qizil|Ko‘k|Yashil|Sariq', 0],
							['‘Seven’ ma’nosi?', '7|6|8|9', 0],
							['‘Blue’ ma’nosi?', 'Ko‘k|Qora|Oq|Qizil', 0],
						],
					],
				],
				rus: [
					[
						'Salomlashish',
						'Привет — salom, До свидания — xayr.',
						[
							['‘Доброе утро’ ma’nosi?', 'Xayrli tong|Xayrli tun|Xayrli kech|Xayr', 0],
							['‘До свидания’ ma’nosi?', 'Xayr|Salom|Rahmat|Iltimos', 0],
							['‘Пожалуйста’ ma’nosi?', 'Iltimos|Rahmat|Salom|Xayr', 0],
						],
					],
					[
						'Sonlar',
						'Один — 1, два — 2, три — 3.',
						[
							['‘Один’ nechta?', '1|2|3|4', 0],
							['‘Пять’ nechta?', '5|4|6|3', 0],
							['‘Десять’ nechta?', '10|8|9|11', 0],
						],
					],
				],
				tab: [
					[
						'Quyosh tizimi',
						'Quyosh tizimida 8 ta sayyora bor.',
						[
							['Sayyoralar soni?', '8|9|7|10', 0],
							['Eng katta sayyora?', 'Yupiter|Yer|Mars|Venera', 0],
							['‘Qizil sayyora’ qaysi?', 'Mars|Venera|Saturn|Merkuriy', 0],
						],
					],
					[
						'Modda holatlari',
						'Modda qattiq, suyuq va gaz holatida bo‘ladi.',
						[
							['Muz qaysi holatda?', 'Qattiq|Suyuq|Gaz|Plazma', 0],
							['Suv necha °C da muzlaydi?', '0|10|−10|100', 0],
							['Bug‘ qaysi holatda?', 'Gaz|Suyuq|Qattiq|Metall', 0],
						],
					],
				],
			};
			const T = (t, ...q) => [t, '', q];
			const X2 = {
				mat: [
					T(
						'Geometriya',
						['Kvadrat tomoni 5 bo‘lsa, yuzi?', '25|20|10|15', 0],
						['Tomonlari 3 va 4 bo‘lgan to‘rtburchak perimetri?', '14|12|7|24', 0],
						['Aylana uzunligi formulasi?', '2πr|πr²|πd²|2r', 0],
					),
					T(
						'Ko‘paytirish jadvali',
						['7 × 6 = ?', '42|36|48|49', 0],
						['9 × 9 = ?', '81|72|90|99', 0],
						['15 × 4 = ?', '60|45|54|64', 0],
					),
					T('Daraja va ildiz', ['2⁵ = ?', '32|10|25|16', 0], ['5² = ?', '25|10|7|52', 0], ['√81 = ?', '9|8|7|11', 0]),
				],
				inf: [
					T(
						'Dasturlash asoslari',
						['Python nima?', 'Dasturlash tili|Brauzer|Virus|Muharrir', 0],
						['Dasturdagi xato nomi?', 'Bug|Tag|Link|Byte', 0],
						['Sikl nima?', 'Takrorlanuvchi amal|Xato turi|Qurilma|Fayl', 0],
					),
					T(
						'Fayllar va papkalar',
						['.txt qanday fayl?', 'Matn|Rasm|Audio|Video', 0],
						['.jpg qanday fayl?', 'Rasm|Matn|Dastur|Jadval', 0],
						['Ctrl+C nima qiladi?', 'Nusxalaydi|Qirqadi|Joylaydi|O‘chiradi', 0],
					),
					T(
						'Algoritm',
						['Algoritm nima?', 'Amallar ketma-ketligi|Qurilma|Fayl|Virus', 0],
						['Algoritm so‘zi kim nomidan olingan?', 'Al-Xorazmiy|Nyuton|Eynshteyn|Tesla', 0],
						['Blok-sxemada shart qaysi shaklda?', 'Romb|Doira|Uchburchak|Chiziq', 0],
					),
				],
				fiz: [
					T(
						'Issiqlik',
						['Issiqlik miqdori birligi?', 'Joul|Nyuton|Amper|Volt', 0],
						['Suv necha °C da muzlaydi?', '0 °C|100 °C|−10 °C|50 °C', 0],
						['Haroratni o‘lchaydigan asbob?', 'Termometr|Barometr|Dinamometr|Ampermetr', 0],
					),
					T(
						'Yorug‘lik',
						['Oyna yorug‘likni nima qiladi?', 'Qaytaradi|Yutadi|Sindiradi|Hosil qiladi', 0],
						['Kamalakda nechta rang bor?', '7|5|9|12', 0],
						['Yorug‘lik manbai qaysi?', 'Quyosh|Oy|Daraxt|Tosh', 0],
					),
					T(
						'Bosim',
						['Bosim birligi?', 'Paskal|Nyuton|Joul|Vatt', 0],
						['Atmosfera bosimini nima o‘lchaydi?', 'Barometr|Termometr|Voltmetr|Dinamometr', 0],
						['Bosim formulasi?', 'p = F/S|p = F·S|p = S/F|p = m/V', 0],
					),
				],
				kim: [
					T(
						'Davriy jadval',
						['Davriy jadvalni kim yaratgan?', 'Mendeleyev|Nyuton|Lomonosov|Dalton', 0],
						['Na qaysi element?', 'Natriy|Azot|Neon|Nikel', 0],
						['Fe qaysi element?', 'Temir|Fosfor|Ftor|Qalay', 0],
					),
					T(
						'Moddalar',
						['Suv qanday modda?', 'Murakkab|Oddiy|Aralashma|Metall', 0],
						['O₂ qanday modda?', 'Oddiy|Murakkab|Tuz|Kislota', 0],
						['Havo nima?', 'Aralashma|Toza modda|Metall|Tuz', 0],
					),
					T(
						'Reaksiyalar',
						['Yonish uchun nima kerak?', 'Kislorod|Azot|Vodorod|Geliy', 0],
						['Temirning zanglashi qaysi jarayon?', 'Oksidlanish|Bug‘lanish|Erish|Muzlash', 0],
						['CO₂ qaysi gaz?', 'Karbonat angidrid|Kislorod|Azot|Vodorod', 0],
					),
				],
				bio: [
					T(
						'O‘simliklar',
						['Ildiz vazifasi?', 'Suv va mineral so‘rish|Yorug‘lik yutish|Urug‘ hosil qilish|Gul ochish', 0],
						['Bargning yashil rangi nimadan?', 'Xlorofill|Gemoglobin|Karotin|Melanin', 0],
						['Fotosintezda nima ajraladi?', 'Kislorod|Azot|Vodorod|Metan', 0],
					),
					T(
						'Hayvonlar',
						['Qaysi biri sutemizuvchi?', 'Sigir|Baliq|Qurbaqa|Ilon', 0],
						['Qaysi biri qush?', 'Chumchuq|Delfin|Ko‘rshapalak|Kenguru', 0],
						['Baliq nima bilan nafas oladi?', 'Jabra|O‘pka|Traxeya|Yurak', 0],
					),
					T(
						'Genetika',
						['Genetika asoschisi?', 'Mendel|Darvin|Pasteur|Guk', 0],
						['Genlar qayerda joylashgan?', 'Xromosomalarda|Ribosomada|Vakuolada|Membranada', 0],
						['DNK shakli?', 'Qo‘sh spiral|Kub|Doira|Chiziq', 0],
					),
				],
				tar: [
					T(
						'Qadimgi davr',
						['Buyuk Ipak yo‘li nimani bog‘lagan?', 'Sharq va G‘arbni|Faqat Hindni|Yevropani Amerikaga|Afrikani Avstraliyaga', 0],
						['Zardushtiylik muqaddas kitobi?', 'Avesto|Injil|Qur’on|Tavrot', 0],
						['Samarqandning qadimgi nomi?', 'Marokanda|Poykand|Kesh|Xorazm', 0],
					),
					T(
						'Temuriylar',
						['Temuriylar davlati poytaxti?', 'Samarqand|Toshkent|Buxoro|Xiva', 0],
						['Registon qayerda?', 'Samarqandda|Xivada|Buxoroda|Andijonda', 0],
						['Ulug‘bek rasadxonasi qayerda qurilgan?', 'Samarqand|Toshkent|Termiz|Qarshi', 0],
					),
					T(
						'Jadidlar',
						['Jadidlar nimani yoqlagan?', 'Yangi usul maktab|Urush|Savdoni yopish|Chegara', 0],
						['Jadidlardan biri?', 'Behbudiy|Temur|Navoiy|Bobur', 0],
						['Behbudiyning asari?', 'Padarkush|Kecha va kunduz|Xamsa|Boburnoma', 0],
					),
				],
				geo: [
					T(
						'Iqlim',
						['Ekvator yaqinida iqlim qanday?', 'Issiq|Sovuq|Qutbiy|Mo‘tadil', 0],
						['Yog‘in o‘lchov birligi?', 'Millimetr|Gradus|Litr|Kilogramm', 0],
						['Qutblarda iqlim qanday?', 'Sovuq|Issiq|Nam tropik|Cho‘l', 0],
					),
					T(
						'Suvlar',
						['Eng uzun daryolardan biri?', 'Nil|Amudaryo|Volga|Dunay', 0],
						['Eng katta ko‘l-dengiz?', 'Kaspiy|Orol|Baykal|Issiqko‘l', 0],
						['Yer suvining ko‘pi qayerda?', 'Okeanda|Daryolarda|Ko‘llarda|Muzliklarda', 0],
					),
					T(
						'Xarita',
						['Xaritada shimol odatda qayerda?', 'Yuqorida|Pastda|O‘ngda|Chapda', 0],
						['Masshtab nima?', 'Kichraytirish nisbati|Rang|Yo‘nalish|Belgi', 0],
						['Kenglik chiziqlari nomi?', 'Parallellar|Meridianlar|Diagonallar|Radiuslar', 0],
					),
				],
				ona: [
					T(
						'Imlo',
						['To‘g‘ri yozilishi?', 'maktab|maqtab|maktap|maqtap', 0],
						['To‘g‘ri yozilishi?', 'o‘qituvchi|oqituvchi|o‘kituvchi|uqituvchi', 0],
						['To‘g‘ri yozilishi?', 'kitob|kitop|qitob|qitop', 0],
					),
					T(
						'Tinish belgilari',
						['Nuqta qaysi gap oxirida?', 'Darak gap|So‘roq gap|Undov gap|Hech qaysi', 0],
						['So‘roq gap oxirida qaysi belgi?', '?|!|.|,', 0],
						['Undov gap oxirida qaysi belgi?', '!|?|.|:', 0],
					),
					T(
						'So‘z yasalishi',
						['‘Ish+chi’ da -chi nima?', 'Qo‘shimcha|Ildiz|Tovush|Gap', 0],
						['Ildiz nima?', 'So‘zning asosiy qismi|Oxiri|Gap|Harf', 0],
						['Bo‘g‘in nima?', 'Bir ochilishda aytiladigan tovushlar|Gap|Matn|Harf', 0],
					),
				],
				adb: [
					T(
						'Zahiriddin Bobur',
						['Bobur qayerda tug‘ilgan?', 'Andijon|Toshkent|Samarqand|Buxoro', 0],
						['Bobur asos solgan sulola?', 'Boburiylar|Temuriylar|Shayboniylar|Sosoniylar', 0],
						['Boburning she’riy to‘plami?', 'Devon|Xamsa|Qutadg‘u bilig|Boburnoma emas', 0],
					),
					T(
						'Xalq og‘zaki ijodi',
						['Maqol nima?', 'Xalq hikmati|Roman|Doston|Hikoya', 0],
						['Qaysi biri o‘zbek ertak qahramoni?', 'Zumrad|Hamlet|Robin Gud|Odissey', 0],
						['Topishmoq nima?', 'Yashirin savol|Doston|Qasida|Drama', 0],
					),
					T(
						'Zamonaviy shoirlar',
						['Madhiya matni muallifi?', 'Abdulla Oripov|Erkin Vohidov|Hamid Olimjon|Cho‘lpon', 0],
						['Muqimiy qaysi asrda yashagan?', 'XIX|XV|XII|XX', 0],
						['Hamid Olimjon qaysi davr shoiri?', 'XX asr|XV asr|XIX asr|XII asr', 0],
					),
				],
				ing: [
					T(
						'Past Simple',
						['Yesterday I ___ football.', 'played|play|plays|playing', 0],
						['‘See’ ning o‘tgan zamoni?', 'saw|seen|seed|sees', 0],
						['‘Eat’ ning o‘tgan zamoni?', 'ate|eated|eaten|eats', 0],
					),
					T(
						'Oila',
						['‘Mother’ ma’nosi?', 'Ona|Ota|Opa|Aka', 0],
						['‘Brother’ ma’nosi?', 'Aka yoki uka|Opa|Amaki|Bobo', 0],
						['‘Friend’ ma’nosi?', 'Do‘st|Dushman|Ustoz|Qo‘shni', 0],
					),
					T(
						'Hayvonlar',
						['‘Cat’ ma’nosi?', 'Mushuk|It|Sigir|Ot', 0],
						['‘Dog’ ma’nosi?', 'It|Mushuk|Qo‘y|Echki', 0],
						['‘Horse’ ma’nosi?', 'Ot|Eshak|Tuya|Sigir', 0],
					),
				],
				rus: [
					T(
						'Oila',
						['‘Мама’ ma’nosi?', 'Ona|Ota|Opa|Aka', 0],
						['‘Брат’ ma’nosi?', 'Aka yoki uka|Opa|Amaki|Bobo', 0],
						['‘Друг’ ma’nosi?', 'Do‘st|Dushman|Ustoz|Qo‘shni', 0],
					),
					T(
						'Ranglar',
						['‘Красный’ ma’nosi?', 'Qizil|Ko‘k|Yashil|Sariq', 0],
						['‘Синий’ ma’nosi?', 'Ko‘k|Qora|Oq|Qizil', 0],
						['‘Белый’ ma’nosi?', 'Oq|Qora|Sariq|Yashil', 0],
					),
					T(
						'Hafta kunlari',
						['‘Понедельник’ ma’nosi?', 'Dushanba|Seshanba|Juma|Yakshanba', 0],
						['‘Пятница’ ma’nosi?', 'Juma|Shanba|Payshanba|Chorshanba', 0],
						['‘Воскресенье’ ma’nosi?', 'Yakshanba|Shanba|Dushanba|Juma', 0],
					),
				],
				tab: [
					T(
						'Ob-havo',
						['Yomg‘ir nimadan hosil bo‘ladi?', 'Bulutlardan|Shamoldan|Toshdan|Quyoshdan', 0],
						['Shamol nima?', 'Havo harakati|Suv oqimi|Yorug‘lik|Tovush', 0],
						['Qor qanday holatdagi yog‘in?', 'Qattiq|Gazsimon|Suyuq|Plazma', 0],
					),
					T(
						'Energiya',
						['Quyosh energiyasi qanday manba?', 'Qayta tiklanadigan|Tugaydigan|Yadro|Ko‘mir', 0],
						['Ko‘mir qanday yoqilg‘i?', 'Qazilma|Qayta tiklanadigan|Suv|Havo', 0],
						['Elektr energiyasi manbai?', 'Elektrostansiya|Daraxt|Tosh|Bulut', 0],
					),
					T(
						'Ekologiya',
						['Ozon qatlami nimadan himoya qiladi?', 'Ultrabinafsha nurdan|Shamoldan|Yomg‘irdan|Tovushdan', 0],
						['Chiqindini qayta ishlash nima deyiladi?', 'Utilizatsiya|Qazish|Yoqish|Ko‘mish', 0],
						['Daraxt ekish nimani yaxshilaydi?', 'Havo sifatini|Tovushni|Shamolni|Yerni quritadi', 0],
					),
				],
			};
			const X3 = {
				mat: [
					T(
						'Burchaklar',
						['To‘g‘ri burchak?', '90°|180°|45°|360°', 0],
						['Yoyiq burchak?', '180°|90°|60°|360°', 0],
						['Teng tomonli uchburchakda burchak?', '60°|90°|45°|30°', 0],
					),
					T(
						'O‘lchov birliklari',
						['1 km necha m?', '1000|100|10|10000', 0],
						['1 soat necha minut?', '60|100|30|24', 0],
						['1 kg necha g?', '1000|100|10|500', 0],
					),
					T(
						'Sonlar turlari',
						['Juft son qaysi?', '24|25|27|31', 0],
						['Tub son qaysi?', '7|9|15|21', 0],
						['10 ning yarmi?', '5|10|20|2', 0],
					),
					T(
						'Masalalar',
						['60 km/soat tezlikda 2 soatda yo‘l?', '120 km|30 km|62 km|58 km', 0],
						['Narxi 5000 so‘m, 3 ta olinsa?', '15000|8000|10000|5003', 0],
						['5 ta olmaga 3 ta qo‘shilsa?', '8|2|15|53', 0],
					),
				],
				inf: [
					T(
						'Matn muharriri',
						['Word nima?', 'Matn muharriri|Brauzer|O‘yin|Antivirus', 0],
						['Matnni qalin qilish tugmasi?', 'Ctrl+B|Ctrl+V|Ctrl+Z|Ctrl+P', 0],
						['Ctrl+Z nima qiladi?', 'Bekor qiladi|Nusxalaydi|Saqlaydi|Chop etadi', 0],
					),
					T(
						'Elektron jadvallar',
						['Excel nima?', 'Elektron jadval|Matn muharriri|Brauzer|Tarmoq', 0],
						['Katak manzili namunasi?', 'B3|3B3|BB|33', 0],
						['Excelda yig‘indi funksiyasi?', 'SUM|ADD|PLUS|TOTAL', 0],
					),
					T(
						'Kompyuter tarixi',
						['Birinchi elektron kompyuterlardan biri?', 'ENIAC|iPhone|Windows|Google', 0],
						['Windows nima?', 'Operatsion tizim|Brauzer|O‘yin|Antivirus', 0],
						['Mouse o‘zbekcha?', 'Sichqoncha|Klaviatura|Ekran|Printer', 0],
					),
					T(
						'Raqamli savodxonlik',
						['Antivirus vazifasi?', 'Viruslardan himoya|Rasm chizish|Musiqa|Hisoblash', 0],
						['Email nima?', 'Elektron pochta|Brauzer|Fayl|Virus', 0],
						['Wi-Fi nima?', 'Simsiz tarmoq|Kabel|Dastur|Ekran', 0],
					),
				],
				fiz: [
					T(
						'Tovush',
						['Tovush vakuumda tarqaladimi?', 'Yo‘q|Ha|Faqat tunda|Faqat kunduz', 0],
						['Tovush balandligi birligi?', 'Detsibel|Nyuton|Vatt|Amper', 0],
						['Havoda tovush tezligi taxminan?', '340 m/s|3 m/s|3000 m/s|300000 km/s', 0],
					),
					T(
						'Magnit',
						['Magnit qaysi metallni tortadi?', 'Temir|Mis|Oltin|Alyuminiy', 0],
						['Bir xil qutblar?', 'Itarishadi|Tortishadi|Ta’sir yo‘q|Birlashadi', 0],
						['Kompas nimani ko‘rsatadi?', 'Shimolni|Vaqtni|Haroratni|Bosimni', 0],
					),
					T(
						'Energiya',
						['Energiya birligi?', 'Joul|Nyuton|Amper|Paskal', 0],
						['Harakatdagi jism energiyasi?', 'Kinetik|Potensial|Kimyoviy|Yadro', 0],
						['Energiya saqlanish qonuni?', 'Yo‘qolmaydi, aylanadi|Yo‘qoladi|Faqat ortadi|Faqat kamayadi', 0],
					),
					T(
						'Mexanik ish',
						['Ish formulasi?', 'A = F·s|A = F/s|A = s/F|A = m·v', 0],
						['Quvvat birligi?', 'Vatt|Joul|Nyuton|Volt', 0],
						['Ish birligi?', 'Joul|Vatt|Amper|Om', 0],
					),
				],
				kim: [
					T(
						'Metallar',
						['Oltin belgisi?', 'Au|Ag|Fe|Cu', 0],
						['Kumush belgisi?', 'Ag|Au|Si|Sn', 0],
						['Mis belgisi?', 'Cu|Co|Ca|Cr', 0],
					),
					T(
						'Gazlar',
						['Havoning ko‘p qismi?', 'Azot|Kislorod|Vodorod|Karbonat angidrid', 0],
						['Eng yengil gaz?', 'Vodorod|Kislorod|Azot|Xlor', 0],
						['Nafas olish uchun kerak gaz?', 'Kislorod|Azot|Vodorod|Metan', 0],
					),
					T(
						'Organik kimyo',
						['Metan formulasi?', 'CH₄|CO₂|H₂O|NH₃', 0],
						['Organik moddalar asosi?', 'Uglerod|Temir|Natriy|Neon', 0],
						['Glyukoza nima?', 'Shakar turi|Tuz|Gaz|Metall', 0],
					),
					T(
						'Eritmalar',
						['Eritma nima?', 'Bir jinsli aralashma|Toza modda|Gaz|Metall', 0],
						['Eng ko‘p ishlatiladigan erituvchi?', 'Suv|Tosh|Temir|Yog‘och', 0],
						['Tuz suvda erisa nima hosil bo‘ladi?', 'Eritma|Gaz|Metall|Qum', 0],
					),
				],
				bio: [
					T(
						'Ekotizim',
						['Ekotizim nima?', 'Tirik va notirik tabiat birligi|Faqat o‘simliklar|Shahar|Hayvonot bog‘i', 0],
						['Ozuqa zanjiri boshida kim turadi?', 'O‘simlik|Bo‘ri|Burgut|Ilon', 0],
						['Qaysi biri yirtqich?', 'Bo‘ri|Quyon|Sigir|Qo‘y', 0],
					),
					T(
						'Hazm qilish',
						['Hazm qilish qaysi a’zodan boshlanadi?', 'Og‘iz|Oshqozon|Ichak|Jigar', 0],
						['Ovqat asosan qayerda so‘riladi?', 'Ingichka ichakda|Qizilo‘ngachda|O‘pkada|Yurakda', 0],
						['Oshqozonda qanday kislota bor?', 'Xlorid|Sirka|Limon|Sut', 0],
					),
					T(
						'Qon aylanishi',
						['Yurak vazifasi?', 'Qon haydash|Nafas olish|Hazm qilish|Ko‘rish', 0],
						['Qon bosimini o‘lchaydigan asbob?', 'Tonometr|Termometr|Barometr|Metr', 0],
						['Arteriya nima qiladi?', 'Yurakdan qon olib chiqadi|Yurakka olib keladi|Havo tashiydi|Ovqat tashiydi', 0],
					),
					T(
						'Mikroorganizmlar',
						['Bakteriya qanday organizm?', 'Bir hujayrali|Ko‘p hujayrali|Hayvon|O‘simlik', 0],
						['Qaysi biri bakteriyalarga qarshi dori?', 'Antibiotik|Vaksina|Vitamin|Sirop', 0],
						['Qo‘ziqorinlar qaysi guruh?', 'Alohida shohlik|Hayvon|O‘simlik|Bakteriya', 0],
					),
				],
				tar: [
					T(
						'Amir Temur',
						['Temur davlati qaysi asrda?', 'XIV|X|XVIII|XX', 0],
						['Temur qayerda tug‘ilgan?', 'Kesh (Shahrisabz)|Toshkent|Xiva|Andijon', 0],
						['‘Kuch — adolatda’ kimning shiori?', 'Temurning|Navoiyning|Boburning|Ulug‘bekning', 0],
					),
					T(
						'Xorazm',
						['Ichan Qal’a qayerda?', 'Xivada|Samarqandda|Buxoroda|Qarshida', 0],
						['Al-Xorazmiy kim?', 'Matematik|Shoir|Sarkarda|Savdogar', 0],
						['Xorazm qaysi daryo bo‘yida?', 'Amudaryo|Sirdaryo|Zarafshon|Volga', 0],
					),
					T(
						'Buxoro',
						['Buxorodagi mashhur minora?', 'Kalon|Eyfel|Piza|Big Ben', 0],
						['Buxoro amirligi qaysi asrlarda?', 'XVIII–XX|X–XII|V–VII|XXI', 0],
						['Ark qal’asi qayerda?', 'Buxoroda|Xivada|Termizda|Andijonda', 0],
					),
					T(
						'Yangi O‘zbekiston',
						['Pul birligi?', 'So‘m|Rubl|Dollar|Tenge', 0],
						['Davlat tili?', 'O‘zbek tili|Rus tili|Ingliz tili|Fors tili', 0],
						['Poytaxt?', 'Toshkent|Samarqand|Andijon|Namangan', 0],
					),
				],
				geo: [
					T(
						'Okeanlar',
						['Okeanlar soni?', '5|4|6|7', 0],
						['Eng sovuq okean?', 'Shimoliy Muz|Hind|Tinch|Atlantika', 0],
						['Eng chuqur okean?', 'Tinch|Hind|Atlantika|Shimoliy Muz', 0],
					),
					T(
						'O‘zbekiston hududlari',
						['Andijon qaysi vodiyda?', 'Farg‘ona|Zarafshon|Surxon|Xorazm', 0],
						['Nukus qayerning markazi?', 'Qoraqalpog‘iston|Xorazm|Buxoro|Navoiy', 0],
						['Eng ko‘p aholili shahar?', 'Toshkent|Termiz|Guliston|Nukus', 0],
					),
					T(
						'Tog‘lar',
						['Eng baland cho‘qqi?', 'Everest|Elbrus|Alp|Kilimanjaro', 0],
						['Tyan-Shan qaysi qit’ada?', 'Osiyo|Afrika|Yevropa|Amerika', 0],
						['Vulqon nima?', 'Magma chiqadigan tog‘|Daryo|Cho‘l|Ko‘l', 0],
					),
					T(
						'Aholi',
						['Aholisi eng ko‘p davlatlardan biri?', 'Hindiston|Norvegiya|Shveysariya|Avstriya', 0],
						['Aholi ro‘yxati nima?', 'Aholini hisoblash|Daryoni o‘lchash|Tog‘ o‘lchash|Yo‘l qurish', 0],
						['Shahar qishloqdan nimasi bilan farq qiladi?', 'Aholi ko‘pligi|Rangi|Nomi|Harorati', 0],
					),
				],
				ona: [
					T(
						'Ot',
						['Ot nimani bildiradi?', 'Narsa|Harakat|Belgi|Son', 0],
						['Qaysi biri ot?', 'Daftar|Yugurmoq|Chiroyli|Uch', 0],
						['Ko‘plik qo‘shimchasi?', '-lar|-ni|-da|-dan', 0],
					),
					T(
						'Fe’l zamonlari',
						['‘Yozdi’ qaysi zamonda?', 'O‘tgan|Hozirgi|Kelasi|Buyruq', 0],
						['‘Yozaman’ qaysi zamonda?', 'Hozirgi-kelasi|O‘tgan|Buyruq|Shart', 0],
						['‘Yoz!’ qaysi mayl?', 'Buyruq|Shart|Maqsad|Aniqlik', 0],
					),
					T(
						'Sinonim',
						['‘Chiroyli’ sinonimi?', 'Go‘zal|Yomon|Katta|Past', 0],
						['‘Dost’ sinonimi?', 'O‘rtoq|Dushman|Begona|Raqib', 0],
						['Sinonim nima?', 'Ma’nodosh so‘z|Zid ma’noli so‘z|Shakldosh so‘z|Takror so‘z', 0],
					),
					T(
						'Antonim',
						['‘Katta’ antonimi?', 'Kichik|Baland|Og‘ir|Keng', 0],
						['‘Issiq’ antonimi?', 'Sovuq|Iliq|Yaxshi|Katta', 0],
						['‘Kun’ antonimi?', 'Tun|Oy|Hafta|Yil', 0],
					),
				],
				adb: [
					T(
						'Abdulla Qodiriy',
						['Qodiriyning birinchi romani?', 'O‘tkan kunlar|Kecha va kunduz|Navoiy|Sarob', 0],
						['‘Mehrobdan chayon’ qanday asar?', 'Roman|She’r|Doston|Drama', 0],
						['‘O‘tkan kunlar’ qahramoni?', 'Otabek|Alpomish|Navoiy|Bobur', 0],
					),
					T(
						'Cho‘lpon',
						['‘Kecha va kunduz’ qanday asar?', 'Roman|She’r|Ertak|Maqol', 0],
						['Cho‘lpon qaysi davr ijodkori?', 'XX asr|XV asr|XII asr|XVIII asr', 0],
						['Cho‘lpon nima bilan mashhur?', 'Shoir va yozuvchi|Sarkarda|Olim|Rassom', 0],
					),
					T(
						'G‘afur G‘ulom',
						['‘Shum bola’ muallifi?', 'G‘afur G‘ulom|Oybek|Qodiriy|Hamza', 0],
						['‘Shum bola’ qanday asar?', 'Qissa|She’r|Doston|Drama', 0],
						['G‘afur G‘ulomning she’ri?', 'Sen yetim emassan|Xamsa|Devon|Boburnoma', 0],
					),
					T(
						'Erkin Vohidov',
						['‘Nido’ muallifi?', 'Erkin Vohidov|Oybek|Navoiy|Bobur', 0],
						['Erkin Vohidov kim?', 'Xalq shoiri|Rassom|Olim|Sarkarda', 0],
						['‘O‘zbegim’ she’ri muallifi?', 'Erkin Vohidov|Navoiy|Hamza|Oybek', 0],
					),
				],
				ing: [
					T(
						'Verb to be',
						['She ___ a teacher.', 'is|am|are|be', 0],
						['We ___ friends.', 'are|is|am|be', 0],
						['I ___ happy.', 'am|is|are|be', 0],
					),
					T(
						'Food',
						['‘Bread’ ma’nosi?', 'Non|Sut|Go‘sht|Olma', 0],
						['‘Milk’ ma’nosi?', 'Sut|Suv|Choy|Non', 0],
						['‘Water’ ma’nosi?', 'Suv|Sut|Sharbat|Choy', 0],
					),
					T(
						'Days',
						['‘Monday’ ma’nosi?', 'Dushanba|Seshanba|Juma|Yakshanba', 0],
						['‘Friday’ ma’nosi?', 'Juma|Shanba|Dushanba|Payshanba', 0],
						['‘Sunday’ ma’nosi?', 'Yakshanba|Shanba|Juma|Payshanba', 0],
					),
					T(
						'School',
						['‘Teacher’ ma’nosi?', 'O‘qituvchi|Shifokor|Haydovchi|Oshpaz', 0],
						['‘Book’ ma’nosi?', 'Kitob|Qalam|Stol|Daftar', 0],
						['‘Pen’ ma’nosi?', 'Ruchka|Daftar|Kitob|Stol', 0],
					),
				],
				rus: [
					T(
						'Ovqat',
						['‘Хлеб’ ma’nosi?', 'Non|Sut|Go‘sht|Suv', 0],
						['‘Вода’ ma’nosi?', 'Suv|Sut|Non|Choy', 0],
						['‘Молоко’ ma’nosi?', 'Sut|Suv|Non|Choy', 0],
					),
					T(
						'Maktab',
						['‘Школа’ ma’nosi?', 'Maktab|Uy|Bog‘cha|Do‘kon', 0],
						['‘Учитель’ ma’nosi?', 'O‘qituvchi|Shifokor|Haydovchi|Oshpaz', 0],
						['‘Ручка’ ma’nosi?', 'Ruchka|Daftar|Stol|Kitob', 0],
					),
					T(
						'Hayvonlar',
						['‘Кошка’ ma’nosi?', 'Mushuk|It|Sigir|Ot', 0],
						['‘Собака’ ma’nosi?', 'It|Mushuk|Qo‘y|Ot', 0],
						['‘Лошадь’ ma’nosi?', 'Ot|Tuya|Eshak|Sigir', 0],
					),
					T(
						'Fasllar',
						['‘Зима’ ma’nosi?', 'Qish|Yoz|Bahor|Kuz', 0],
						['‘Лето’ ma’nosi?', 'Yoz|Qish|Bahor|Kuz', 0],
						['‘Весна’ ma’nosi?', 'Bahor|Kuz|Qish|Yoz', 0],
					),
				],
				tab: [
					T(
						'Yer tuzilishi',
						['Yerning tabiiy yo‘ldoshi?', 'Oy|Mars|Quyosh|Venera', 0],
						['Yerning ichki qatlami?', 'Yadro|Tuman|Bulut|Daryo', 0],
						[
							'Kecha-kunduz nimadan almashadi?',
							'Yerning o‘z o‘qi atrofida aylanishidan|Oyning aylanishidan|Quyoshning aylanishidan|Shamoldan',
							0,
						],
					),
					T(
						'Salomatlik',
						['Qaysi biri sog‘lom ovqat?', 'Meva va sabzavot|Chips|Gazli ichimlik|Shirinlik', 0],
						['O‘quvchi kuniga necha soat uxlashi kerak?', '8–10|2–3|4|15', 0],
						['Qo‘lni nima bilan yuvamiz?', 'Sovun|Qum|Loy|Yog‘', 0],
					),
					T(
						'Suv aylanishi',
						['Bug‘lanish nima?', 'Suvning bug‘ga aylanishi|Muzlash|Erish|Yonish', 0],
						['Bulut nimadan iborat?', 'Mayda suv tomchilaridan|Tutundan|Changdan|Qumdan', 0],
						['Kondensatsiya nima?', 'Bug‘ning suvga aylanishi|Suvning muzlashi|Erish|Yonish', 0],
					),
					T(
						'Zilzila va vulqon',
						['Zilzila kuchi nimada o‘lchanadi?', 'Rixter shkalasi|Kelvin|Metr|Litr', 0],
						['Zilzilada nima qilinadi?', 'Xavfsiz ochiq joyga chiqish|Liftga kirish|Derazadan sakrash|Yotib olish', 0],
						['Vulqondan nima otiladi?', 'Lava|Suv|Qor|Muz', 0],
					),
				],
			};
			for (const k in X2) X[k] = (X[k] || []).concat(X2[k], X3[k] || []);
			const LES = k => {
				const s = SUBJ.find(s => s[0] === k);
				return [['Asoslar', '', s[4]]].concat((X[k] || []).map(l => [l[0], l[1], l[2].map(q => [q[0], q[1].split('|'), q[2]])]));
			};
			const dk = (k, n) => (n ? k + ':' + n : k);
			const cnt = k => LES(k).filter((_, n) => S.done[dk(k, n)]).length;
			const TOT = SUBJ.reduce((a, s) => a + LES(s[0]).length, 0);
			const ACH = [
				['🌱', 'Birinchi qadam', 'Birinchi testni yeching', s => s.tests >= 1],
				['⭐', '100 ball', '100 ball to‘plang', s => s.pts >= 100],
				['🔥', '3 kunlik seriya', 'Ketma-ket 3 kun o‘qing', s => s.streak >= 3],
				['📘', '5 ta dars', '5 ta darsni tugating', s => Object.keys(s.done).length >= 5],
				['🏆', 'Hammasi tugadi', 'Barcha darslarni tugating', s => Object.keys(s.done).length >= TOT],
				['🤖', 'AI sinovchi', 'AI test yarating', s => s.ai >= 1],
			];
			const RIV = [
				['Dilnoza', 420],
				['Jasur', 310],
				['Madina', 240],
				['Sardor', 150],
				['Zarina', 80],
			];
			const $ = document.getElementById('app');
			const esc = t =>
				String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
			const day = (o = 0) => {
				const d = new Date();
				d.setDate(d.getDate() + o);
				return d.toISOString().slice(0, 10);
			};
			let S = { pts: 0, streak: 0, last: '', done: {}, tests: 0, ai: 0, goal: 3, today: { d: '', n: 0 }, name: 'Siz' };
			try {
				const r = localStorage.getItem('bilim1');
				if (r) S = Object.assign(S, JSON.parse(r));
			} catch (e) {}
			const save = () => {
				try {
					localStorage.setItem('bilim1', JSON.stringify(S));
				} catch (e) {}
			};
			if (S.today.d !== day()) S.today = { d: day(), n: 0 };
			const tg = document.createElement('button');
			tg.id = 'tg';
			document.body.appendChild(tg);
			const setT = t => {
				S.theme = t;
				document.documentElement.dataset.theme = t;
				tg.textContent = t === 'dark' ? '☀️ Kun' : '🌙 Tun';
				save();
			};
			tg.onclick = () => setT(S.theme === 'dark' ? 'light' : 'dark');
			setT(S.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
			const greet = () => {
				const h = new Date().getHours();
				return h < 5 ? 'Xayrli tun!' : h < 12 ? 'Xayrli tong!' : h < 18 ? 'Xayrli kun!' : 'Xayrli kech!';
			};

			function home() {
				const dn = Object.keys(S.done).length;
				$.innerHTML = `<div class="top"><div class="logo">🎓</div><div><h1>REJAPOV TAʼLIM SCHOOL</h1><p>${greet()} Bugun yangi narsa o‘rganamizmi?</p></div><div class="chips"><span class="chip">🔥 ${S.streak} kun</span><span class="chip">⭐ ${S.pts} ball</span></div></div>
 <div class="stats">
 <div class="card stat"><span>Jami ball</span><b>${S.pts}</b><small>Ko‘proq o‘rganing, ko‘proq yuting</small></div>
 <div class="card stat"><span>Joriy seriya</span><b>${S.streak} kun</b><small>Seriyani uzmang</small></div>
 <div class="card stat"><span>Tugatilgan darslar</span><b>${dn}/${TOT}</b><small>${dn ? 'Zo‘r ketyapsiz!' : 'Birinchi darsni boshlang'}</small></div>
 <div class="card stat"><span>Bugungi maqsad</span><b>${S.today.n}/${S.goal}</b><small>test bugun yechildi</small></div></div>
 <h2>Fanni tanlang</h2><div class="subj">${SUBJ.map((s, i) => `<button class="sb" data-i="${i}"><div class="ic" style="background:${s[3]}">${s[2]}</div><b>${s[1]}</b><small>${cnt(s[0])} / ${LES(s[0]).length} dars tugatildi</small><div class="bar"><i style="width:${(cnt(s[0]) * 100) / LES(s[0]).length}%"></i></div><small>${Math.round((cnt(s[0]) * 100) / LES(s[0]).length)}%</small></button>`).join('')}</div>
 <div class="card"><h2>Tezkor amallar</h2><div class="qa"><button data-go="ach">🏅 Yutuqlar</button><button data-go="goal">🎯 Kunlik maqsad</button><button data-go="prac">📝 Mashq rejimi</button><button data-go="board">📊 Reyting</button><button data-go="gen">🤖 AI test yaratish</button></div></div>`;
				$.querySelectorAll('.sb').forEach(b => (b.onclick = () => lesson(+b.dataset.i)));
				$.querySelectorAll('[data-go]').forEach(b => (b.onclick = () => ({ ach, goal, prac, board, gen })[b.dataset.go]()));
			}
			const shell = (t, h) => {
				$.innerHTML = `<button class="back" id="bk">← Bosh sahifa</button><h2>${t}</h2>${h}`;
				document.getElementById('bk').onclick = home;
				scrollTo(0, 0);
			};

			function lesson(i) {
				const s = SUBJ[i],
					L = LES(s[0]);
				shell(
					`${s[2]} ${s[1]}`,
					`<div class="card">${L.map((l, n) => `<div class="row"><span class="n">${n + 1}</span><div><b>${esc(l[0])}</b><br><small>${S.done[dk(s[0], n)] ? '✅ Tugatilgan' : 3 + ((S.ext || {})[s[0] + ':' + n] || { qs: [] }).qs.length + ' ta savol'}</small></div><button class="btn p" data-n="${n}">${S.done[dk(s[0], n)] ? 'Qayta' : 'Boshlash'}</button></div>`).join('')}</div>`,
				);
				$.querySelectorAll('[data-n]').forEach(b => (b.onclick = () => study(s, L, +b.dataset.n)));
			}
			let SM;
			const getSM = async () => {
				if (SM === undefined) {
					try {
						SM = await claude.use('sample');
					} catch (e) {
						SM = null;
					}
				}
				return SM;
			};
			async function study(s, L, n) {
				const l = L[n],
					key = s[0] + ':' + n;
				S.ext = S.ext || {};
				const draw = () => {
					const e = S.ext[key],
						th = (e && e.th) || l[1],
						tot = l[2].length + (e ? e.qs.length : 0);
					shell(
						`${s[2]} ${esc(l[0])}`,
						`<div class="card"><p>${th ? esc(th) : 'Asosiy tushunchalarni tekshiring.'}</p><p class="note" id="sn">${tot} ta savol. Har bir to‘g‘ri javob 10 ball. Darsni tugatish uchun kamida ${Math.ceil(tot * 0.6)} ta to‘g‘ri javob kerak.</p><button class="btn" id="st">Testni boshlash</button></div>`,
					);
					document.getElementById('st').onclick = () =>
						quiz(
							l[2].concat(e ? e.qs : []),
							l[0],
							r => {
								if (r >= Math.ceil(tot * 0.6)) S.done[dk(s[0], n)] = 1;
							},
							s[0],
						);
				};
				draw();
				if (S.ext[key]) return;
				const sm = await getSM();
				if (!sm) return;
				const st = document.getElementById('st'),
					sn = document.getElementById('sn');
				if (!st) return;
				st.disabled = true;
				sn.textContent = 'AI nazariya va qo‘shimcha savollar tayyorlamoqda…';
				try {
					const r = await sm.json(
						`Fan: ${s[1]}. Dars: ${l[0]}. O‘zbek tilida (lotin yozuvida) shu mavzu uchun 3-4 gaplik sodda va aniq nazariya yoz hamda quyidagi savollarni takrorlamaydigan 2 ta yangi ko‘p tanlovli savol tuz. Mavjud savollar: ${l[2].map(q => q[0]).join(' | ')}. Faqat JSON qaytar: {"theory":"...","questions":[{"q":"","options":["","","",""],"answer":0,"explanation":""}]}. answer 0 dan 3 gacha to‘g‘ri variant indeksi. Faktlar aniq bo‘lsin.`,
					);
					const qs = ((r && r.questions) || [])
						.filter(
							x =>
								x &&
								x.q &&
								Array.isArray(x.options) &&
								x.options.length === 4 &&
								Number.isInteger(x.answer) &&
								x.answer >= 0 &&
								x.answer < 4,
						)
						.slice(0, 2)
						.map(x => [String(x.q), x.options.map(String), x.answer, x.explanation ? String(x.explanation) : '']);
					if (!r || !r.theory || !qs.length) throw 0;
					S.ext[key] = { th: String(r.theory), qs };
					save();
				} catch (e) {}
				if (document.getElementById('st') === st) draw();
			}
			function studyOld(s, L, n) {
				const l = L[n];
				shell(
					`${s[2]} ${esc(l[0])}`,
					`<div class="card">${l[1] ? `<p>${esc(l[1])}</p>` : '<p>Asosiy tushunchalarni tekshiring.</p>'}<p class="note">Har bir to‘g‘ri javob 10 ball. Darsni tugatish uchun kamida 2 ta to‘g‘ri javob kerak.</p><button class="btn" id="st">Testni boshlash</button></div>`,
				);
				document.getElementById('st').onclick = () =>
					quiz(
						l[2],
						l[0],
						r => {
							if (r >= 2) S.done[dk(s[0], n)] = 1;
						},
						s[0],
					);
			}
			function lessonOld(i) {
				const s = SUBJ[i];
				shell(
					`${s[2]} ${s[1]}`,
					`<div class="card"><p>Dars: ${s[1]} bo‘yicha qisqa test. ${s[4].length} ta savol, har bir to‘g‘ri javob uchun 10 ball. Darsni tugatish uchun kamida 2 ta to‘g‘ri javob kerak.</p><button class="btn" id="st">Darsni boshlash</button>${S.done[s[0]] ? '<p class="note">✅ Bu dars tugatilgan. Qayta yechib ball olishingiz mumkin.</p>' : ''}</div>`,
				);
				document.getElementById('st').onclick = () =>
					quiz(
						s[4],
						s[1],
						r => {
							if (r >= 2) S.done[s[0]] = 1;
						},
						s[0],
					);
			}
			function prac() {
				const all = []
					.concat(...SUBJ.map(s => s[4]))
					.sort(() => Math.random() - 0.5)
					.slice(0, 8);
				quiz(all, 'Mashq rejimi', () => {});
			}

			function quiz(qs, title, onEnd, key) {
				qs = qs.map(q => {
					const c = q[1][q[2]],
						o = q[1].slice().sort(() => Math.random() - 0.5);
					return [q[0], o, o.indexOf(c), q[3]];
				});
				let i = 0,
					sc = 0,
					locked = false;
				const draw = () => {
					const q = qs[i];
					shell(
						esc(title),
						`<div class="card"><div class="prog">Savol ${i + 1} / ${qs.length}</div><div class="bar"><i style="width:${(i / qs.length) * 100}%"></i></div><h3 style="margin:12px 0">${esc(q[0])}</h3><div id="o">${q[1].map((o, k) => `<button class="opt" data-k="${k}">${esc(o)}</button>`).join('')}</div><div id="fb"></div></div>`,
					);
					locked = false;
					$.querySelectorAll('.opt').forEach(
						b =>
							(b.onclick = () => {
								if (locked) return;
								locked = true;
								const k = +b.dataset.k,
									ok = k === q[2];
								if (ok) sc++;
								$.querySelectorAll('.opt').forEach(x => {
									if (+x.dataset.k === q[2]) x.classList.add('ok');
								});
								if (!ok) b.classList.add('no');
								document.getElementById('fb').innerHTML =
									(q[3] ? `<div class="exp">${esc(q[3])}</div>` : '') +
									`<p><button class="btn" id="nx">${i + 1 < qs.length ? 'Keyingi savol' : 'Natijani ko‘rish'}</button></p>`;
								document.getElementById('nx').onclick = () => {
									i++;
									i < qs.length ? draw() : fin();
								};
							}),
					);
				};
				const fin = () => {
					const gain = sc * 10;
					S.pts += gain;
					S.tests++;
					S.today.n++;
					if (S.last !== day()) {
						S.streak = S.last === day(-1) ? S.streak + 1 : 1;
						S.last = day();
					}
					onEnd(sc);
					save();
					const pct = Math.round((sc / qs.length) * 100);
					shell(
						'Natija',
						`<div class="card" style="text-align:center"><div class="big">${sc} / ${qs.length}</div><p>${pct >= 80 ? 'A’lo natija! 🎉' : pct >= 50 ? 'Yaxshi, yana urinib ko‘ring 💪' : 'Mavzuni takrorlab, qayta yeching 📚'}</p><p><b>+${gain} ball</b> · Jami: ${S.pts}</p><button class="btn" id="hm">Bosh sahifa</button> <button class="btn ghost" id="rt">Qayta yechish</button></div>`,
					);
					document.getElementById('hm').onclick = home;
					document.getElementById('rt').onclick = () => quiz(qs, title, onEnd, key);
				};
				draw();
			}

			function goal() {
				shell(
					'🎯 Kunlik maqsad',
					`<div class="card"><p>Kuniga nechta test yechmoqchisiz?</p><div class="qa">${[1, 3, 5, 10].map(n => `<button data-n="${n}" ${n === S.goal ? 'class="btn"' : ''}>${n} ta</button>`).join('')}</div><p class="note">Bugun: ${S.today.n} / ${S.goal} test</p></div>`,
				);
				$.querySelectorAll('[data-n]').forEach(
					b =>
						(b.onclick = () => {
							S.goal = +b.dataset.n;
							save();
							goal();
						}),
				);
			}
			function ach() {
				shell(
					'🏅 Yutuqlar',
					`<div class="card">${ACH.map(a => {
						const ok = a[3](S);
						return `<div class="row ${ok ? '' : 'lock'}"><span style="font-size:28px">${a[0]}</span><div><b>${a[1]}</b><br><small>${a[2]}</small></div><span class="p">${ok ? '✅' : '🔒'}</span></div>`;
					}).join('')}</div>`,
				);
			}
			function board() {
				const L = RIV.concat([[S.name, S.pts, 1]]).sort((a, b) => b[1] - a[1]);
				shell(
					'📊 Reyting',
					`<div class="card">${L.map((r, i) => `<div class="row ${r[2] ? 'me' : ''}"><span class="n">${i + 1}</span><b>${esc(r[0])}${r[2] ? ' (siz)' : ''}</b><span class="p">${r[1]} ball</span></div>`).join('')}<p class="note">Reytingdagi boshqa ismlar namunaviy. Natijangiz shu qurilmada saqlanadi.</p></div>`,
				);
			}

			function fitQuestionCount(generated, bank, count) {
				const total = Math.max(1, Math.min(15, Number(count) || 1));
				const result = (Array.isArray(generated) ? generated : [])
					.filter(q => Array.isArray(q) && q.length >= 3 && q[0] && Array.isArray(q[1]) && q[1].length === 4 && Number.isInteger(q[2]) && q[2] >= 0 && q[2] < 4)
					.slice(0, total)
					.map(q => [String(q[0]), q[1].map(String), q[2], q[3] ? String(q[3]) : '']);
				const pool = (Array.isArray(bank) ? bank : [])
					.filter(q => Array.isArray(q) && q.length >= 3 && q[0] && Array.isArray(q[1]) && q[1].length === 4 && Number.isInteger(q[2]) && q[2] >= 0 && q[2] < 4);
				let repeat = 0;
				while (result.length < total && pool.length) {
					const q = pool[repeat % pool.length];
					result.push([String(q[0]) + ' — qo‘shimcha mashq ' + (repeat + 1), q[1].map(String), q[2], q[3] ? String(q[3]) : '']);
					repeat++;
				}
				return result.slice(0, total);
			}
			async function gen() {
				const fo = SUBJ.map((s, i) => `<option value="${i}">${s[1]}</option>`).join(''),
					cl = Array.from({ length: 11 }, (_, i) => `<option>${i + 1}-sinf</option>`).join('') + '<option>Talaba (OTM)</option>';
				shell(
					'🤖 AI test generatori',
					`<div class="card"><p>O‘qituvchi fan, sinf, mavzu va savollar sonini tanlaydi. AI har bir savol uchun 4 ta javob variantini va to‘g‘ri javobni avtomatik yaratadi.</p>
 <label>Fan</label><select id="f">${fo}</select><div class="grid2"><div><label>Sinf</label><select id="c">${cl}</select></div><div><label>Savollar soni</label><select id="n"><option>5</option><option>10</option><option>15</option></select></div></div>
 <label>Mavzu</label><input id="t" placeholder="Masalan: Kasrlar, Fotosintez, Present Simple"><p><button class="btn" id="go">Test yaratish</button></p><div id="msg" class="note"></div></div>`,
				);
				let sample = null;
				try {
					sample = await claude.use('sample');
				} catch (e) {}
				const msg = document.getElementById('msg');
				document.getElementById('go').onclick = async () => {
					const f = SUBJ[+document.getElementById('f').value],
						c = document.getElementById('c').value,
						n = +document.getElementById('n').value,
						t = document.getElementById('t').value.trim();
					if (!t) {
						msg.textContent = 'Mavzuni kiriting.';
						return;
					}
					if (!sample) {
						const qs = fitQuestionCount([], f[4], n);
						msg.textContent = 'AI ulanmagan. ' + n + ' ta savol tayyor savollar bankidan tuzildi.';
						window.setTimeout(() => quiz(qs, f[1] + ' · ' + t, () => {}), 650);
						return;
					}
					const b = document.getElementById('go');
					b.disabled = true;
					msg.textContent = 'AI savollar yaratmoqda…';
					try {
						const r = await sample.json(
							`Sen o‘qituvchi yordamchisisan. O‘zbek tilida (lotin yozuvida) "${f[1]}" fanidan, ${c} uchun, "${t}" mavzusida aynan ${n} ta ko‘p tanlovli test savoli tuz. Har savolda 4 ta variant bo‘lsin, bittasi to‘g‘ri. Faqat JSON massiv qaytar, boshqa matn yo‘q: [{"q":"savol","options":["A","B","C","D"],"answer":0,"explanation":"qisqa izoh"}]. "answer" — to‘g‘ri variantning 0 dan boshlangan indeksi. Faktlar aniq bo‘lsin.`,
						);
						const generated = (Array.isArray(r) ? r : [])
							.filter(
								x =>
									x &&
									x.q &&
									Array.isArray(x.options) &&
									x.options.length === 4 &&
									Number.isInteger(x.answer) &&
									x.answer >= 0 &&
									x.answer < 4,
							)
							.map(x => [x.q, x.options, x.answer, x.explanation || '']);
						const qs = fitQuestionCount(generated, f[4], n);
						if (qs.length !== n) throw new Error('Question count mismatch.');
						S.ai++;
						save();
						quiz(qs, `${f[1]} · ${t}`, () => {});
					} catch (e) {
						b.disabled = false;
						const qs = fitQuestionCount([], f[4], n);
						msg.textContent =
							e && e.code === 'not_granted'
								? 'AI ruxsati berilmadi. Tayyor savollar bankidan ' + n + ' ta savol tuzildi.'
								: 'AI savol yarata olmadi. Tayyor savollar bankidan ' + n + ' ta savol tuzildi.';
						window.setTimeout(() => quiz(qs, f[1] + ' · ' + t, () => {}), 650);
					}
				};
			}
			home();
		
