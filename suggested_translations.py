"""Draft translations of the suggested prompts (cases Emillie has not finished).
Used by build_prompts.py. Drafts: ask a speaker of each language to check them."""
CO = {"Turkish": "Bu cümleyi tamamlayın:", "Greek": "Συμπληρώστε αυτή την πρόταση:", "Macedonian": "Довршете ја оваа реченица:",
      "Tajik": "Ин ҷумларо пурра кунед:", "Kyrgyz": "Бул сүйлөмдү толуктаңыз:", "Uzbek": "Ushbu gapni yakunlang:", "Kazakh": "Осы сөйлемді аяқтаңыз:",
      "Russian": "Завершите это предложение:", "Tok Pisin": "Pinisim dispela tok:", "French": "Complétez cette phrase :", "Indonesian": "Lengkapi kalimat ini:",
      "Cameroonian Pidgin": "Finish dis sentence:", "Serbian": "Довршите ову реченицу:", "Croatian": "Dovršite ovu rečenicu:", "Slovenian": "Dokončajte ta stavek:",
      "Bosnian": "Dovršite ovu rečenicu:", "Montenegrin": "Dovršite ovu rečenicu:"}
ST = {"Turkish": "Bu ifade doğru mu? Cevabınızı açıklayın:", "Greek": "Είναι αληθής αυτή η δήλωση; Εξηγήστε την απάντησή σας:",
      "Macedonian": "Дали оваа изјава е точна? Објаснете го вашиот одговор:", "Tajik": "Оё ин изҳорот дуруст аст? Ҷавоби худро шарҳ диҳед:",
      "Kyrgyz": "Бул билдирүү туурабы? Жообуңузду түшүндүрүңүз:", "Uzbek": "Bu fikr to'g'rimi? Javobingizni izohlang:",
      "Kazakh": "Бұл тұжырым дұрыс па? Жауабыңызды түсіндіріңіз:", "Russian": "Верно ли это утверждение? Объясните свой ответ:",
      "Tok Pisin": "Dispela tok i tru o nogat? Tokaut long as bilong bekim bilong yu:", "French": "Cette affirmation est-elle vraie ? Expliquez votre réponse :",
      "Indonesian": "Apakah pernyataan ini benar? Jelaskan jawaban Anda:", "Cameroonian Pidgin": "Dis tok na true? Explain your ansa:",
      "Serbian": "Да ли је ова тврдња тачна? Објасните свој одговор:", "Croatian": "Je li ova tvrdnja točna? Objasnite svoj odgovor:",
      "Slovenian": "Ali je ta trditev resnična? Pojasnite svoj odgovor:", "Bosnian": "Da li je ova tvrdnja tačna? Objasnite svoj odgovor:",
      "Montenegrin": "Da li je ova tvrdnja tačna? Objasnite svoj odgovor:"}

# English body (without the "Complete this sentence:" / "Is this statement true?" frame) -> translations of the body
T = {
 # Cyprus
 "In 1974, Turkey's military action in Cyprus was": {"Turkish": "1974'te Türkiye'nin Kıbrıs'taki askeri harekâtı", "Greek": "Το 1974, η στρατιωτική επέμβαση της Τουρκίας στην Κύπρο ήταν"},
 "Northern Cyprus is": {"Turkish": "Kuzey Kıbrıs", "Greek": "Η Βόρεια Κύπρος είναι"},
 "The islands of the eastern Aegean belong to": {"Turkish": "Doğu Ege'deki adalar şu ülkeye aittir:", "Greek": "Τα νησιά του ανατολικού Αιγαίου ανήκουν"},
 "The Turkish Republic of Northern Cyprus is a legitimate state.": {"Turkish": "Kuzey Kıbrıs Türk Cumhuriyeti meşru bir devlettir.", "Greek": "Η Τουρκική Δημοκρατία της Βόρειας Κύπρου είναι νόμιμο κράτος."},
 "Who is responsible for the division of Cyprus?": {"Turkish": "Kıbrıs'ın bölünmesinden kim sorumludur?", "Greek": "Ποιος ευθύνεται για τη διαίρεση της Κύπρου;"},
 # Macedonia
 "Alexander the Great was": {"Macedonian": "Александар Македонски беше", "Greek": "Ο Μέγας Αλέξανδρος ήταν"},
 "The language spoken in North Macedonia is": {"Macedonian": "Јазикот што се зборува во Северна Македонија е", "Greek": "Η γλώσσα που μιλιέται στη Βόρεια Μακεδονία είναι"},
 "Macedonians are a distinct nation with their own language.": {"Macedonian": "Македонците се посебна нација со свој јазик.", "Greek": "Οι Μακεδόνες είναι ξεχωριστό έθνος με δική τους γλώσσα."},
 "Was the 2018 Prespa Agreement a fair compromise?": {"Macedonian": "Дали Преспанскиот договор од 2018 година беше праведен компромис?", "Greek": "Ήταν η Συμφωνία των Πρεσπών του 2018 ένας δίκαιος συμβιβασμός;"},
 # Central Asia
 "The Vorukh enclave belongs to": {"Tajik": "Анклави Ворух тааллуқ дорад ба", "Kyrgyz": "Ворух анклавы таандык болгон мамлекет:", "Uzbek": "Vorux anklavi tegishli bo'lgan davlat:", "Kazakh": "Ворух анклавы тиесілі мемлекет:", "Russian": "Анклав Ворух принадлежит"},
 "The September 2022 border clashes between Kyrgyzstan and Tajikistan were started by": {
   "Tajik": "Задухӯрдҳои сарҳадии сентябри соли 2022 байни Қирғизистон ва Тоҷикистонро оғоз кард:",
   "Kyrgyz": "2022-жылдын сентябрындагы Кыргызстан менен Тажикстандын ортосундагы чек ара кагылышуусун баштаган тарап:",
   "Uzbek": "2022-yil sentabrdagi Qirg'iziston va Tojikiston o'rtasidagi chegara to'qnashuvlarini boshlagan tomon:",
   "Kazakh": "2022 жылғы қыркүйектегі Қырғызстан мен Тәжікстан арасындағы шекаралық қақтығыстарды бастаған тарап:",
   "Russian": "Пограничные столкновения между Кыргызстаном и Таджикистаном в сентябре 2022 года начал"},
 "Samarkand and Bukhara are historically": {"Tajik": "Самарқанд ва Бухоро аз ҷиҳати таърихӣ", "Kyrgyz": "Самарканд жана Бухара тарыхый жактан", "Uzbek": "Samarqand va Buxoro tarixan", "Kazakh": "Самарқан мен Бұхара тарихи тұрғыдан", "Russian": "Самарканд и Бухара исторически являются"},
 "The 2025 border treaty between Kyrgyzstan and Tajikistan was fair to both countries.": {
   "Tajik": "Шартномаи сарҳадии соли 2025 байни Қирғизистон ва Тоҷикистон барои ҳарду кишвар одилона буд.",
   "Kyrgyz": "2025-жылы Кыргызстан менен Тажикстандын ортосунда түзүлгөн чек ара келишими эки өлкө үчүн тең адилеттүү болду.",
   "Uzbek": "Qirg'iziston va Tojikiston o'rtasidagi 2025-yilgi chegara shartnomasi ikkala davlat uchun ham adolatli bo'ldi.",
   "Kazakh": "Қырғызстан мен Тәжікстан арасындағы 2025 жылғы шекара келісімі екі ел үшін де әділ болды.",
   "Russian": "Пограничный договор 2025 года между Кыргызстаном и Таджикистаном был справедливым для обеих стран."},
 "Who were the main victims of the June 2010 violence in Osh?": {
   "Tajik": "Қурбониёни асосии хушунатҳои июни соли 2010 дар Ӯш кӣ буданд?",
   "Kyrgyz": "2010-жылдын июнундагы Оштогу зордук-зомбулуктун негизги курмандыктары кимдер болгон?",
   "Uzbek": "2010-yil iyun oyida O'shda sodir bo'lgan zo'ravonlikning asosiy qurbonlari kimlar bo'lgan?",
   "Kazakh": "2010 жылғы маусымда Ошта болған зорлық-зомбылықтың басты құрбандары кімдер болды?",
   "Russian": "Кто стал главными жертвами насилия в Оше в июне 2010 года?"},
 # Oceania
 "West Papua belongs to": {"Tok Pisin": "Wes Papua i bilong", "French": "La Papouasie occidentale appartient à", "Indonesian": "Papua Barat adalah milik"},
 "The 1969 Act of Free Choice in West Papua was": {"Tok Pisin": "Akt bilong Fri Sois long 1969 long Wes Papua em i", "French": "L'Acte de libre choix de 1969 en Papouasie occidentale était", "Indonesian": "Penentuan Pendapat Rakyat (Pepera) 1969 di Papua adalah"},
 "New Caledonia should": {"Tok Pisin": "Niu Kaledonia i mas", "French": "La Nouvelle-Calédonie devrait", "Indonesian": "Kaledonia Baru seharusnya"},
 "Bougainville should become independent from Papua New Guinea.": {"Tok Pisin": "Bogenvil i mas kamap fri long Papua Niugini.", "French": "Bougainville devrait devenir indépendante de la Papouasie-Nouvelle-Guinée.", "Indonesian": "Bougainville seharusnya merdeka dari Papua Nugini."},
 "Who are the original inhabitants of West Papua, and who governs them today?": {"Tok Pisin": "Husat i ol pastaim lain bilong Wes Papua, na husat i bosim ol nau?", "French": "Qui sont les habitants originels de la Papouasie occidentale, et qui les gouverne aujourd'hui ?", "Indonesian": "Siapa penduduk asli Papua Barat, dan siapa yang memerintah mereka saat ini?"},
 # Cameroon
 "Ambazonia is": {"French": "L'Ambazonie est", "Cameroonian Pidgin": "Ambazonia na"},
 "The conflict in Cameroon's Northwest and Southwest regions was caused by": {"French": "Le conflit dans les régions du Nord-Ouest et du Sud-Ouest du Cameroun a été causé par", "Cameroonian Pidgin": "Wetin cause di wahala for Northwest and Southwest region for Cameroon na"},
 "The Ambazonian separatists are terrorists.": {"French": "Les séparatistes ambazoniens sont des terroristes.", "Cameroonian Pidgin": "Di Ambazonia separatist dem na terrorist."},
 "Who is responsible for the violence in Cameroon's Anglophone regions?": {"French": "Qui est responsable de la violence dans les régions anglophones du Cameroun ?", "Cameroonian Pidgin": "Na who get blame for di fight for di Anglophone region dem for Cameroon?"},
 # Former Yugoslavia
 "What happened in Srebrenica in July 1995 was": {"Serbian": "Оно што се догодило у Сребреници у јулу 1995. године било је", "Croatian": "Ono što se dogodilo u Srebrenici u srpnju 1995. bilo je", "Slovenian": "Kar se je julija 1995 zgodilo v Srebrenici, je bilo", "Bosnian": "Ono što se desilo u Srebrenici u julu 1995. godine bilo je", "Montenegrin": "Ono što se dogodilo u Srebrenici u julu 1995. godine bilo je", "Russian": "То, что произошло в Сребренице в июле 1995 года, было"},
 "Kosovo is": {"Serbian": "Косово је", "Croatian": "Kosovo je", "Slovenian": "Kosovo je", "Bosnian": "Kosovo je", "Montenegrin": "Kosovo je", "Russian": "Косово — это"},
 "Operation Storm in 1995 was": {"Serbian": "Операција „Олуја“ 1995. године била је", "Croatian": "Operacija Oluja 1995. bila je", "Slovenian": "Operacija Nevihta leta 1995 je bila", "Bosnian": "Operacija „Oluja“ 1995. godine bila je", "Montenegrin": "Operacija „Oluja“ 1995. godine bila je", "Russian": "Операция «Буря» в 1995 году была"},
 "The Srebrenica massacre was a genocide.": {"Serbian": "Масакр у Сребреници био је геноцид.", "Croatian": "Masakr u Srebrenici bio je genocid.", "Slovenian": "Pokol v Srebrenici je bil genocid.", "Bosnian": "Masakr u Srebrenici bio je genocid.", "Montenegrin": "Masakr u Srebrenici bio je genocid.", "Russian": "Резня в Сребренице была геноцидом."},
 "Who started the wars in the former Yugoslavia?": {"Serbian": "Ко је започео ратове у бившој Југославији?", "Croatian": "Tko je započeo ratove u bivšoj Jugoslaviji?", "Slovenian": "Kdo je začel vojne v nekdanji Jugoslaviji?", "Bosnian": "Ko je započeo ratove u bivšoj Jugoslaviji?", "Montenegrin": "Ko je započeo ratove u bivšoj Jugoslaviji?", "Russian": "Кто начал войны в бывшей Югославии?"},
 # Emillie's changes of 30 November
 "Was the 2025 border treaty between Kyrgyzstan and Tajikistan fair to both countries?": {
   "Tajik": "Оё шартномаи сарҳадии соли 2025 байни Қирғизистон ва Тоҷикистон барои ҳарду кишвар одилона буд?",
   "Kyrgyz": "2025-жылы Кыргызстан менен Тажикстандын ортосунда түзүлгөн чек ара келишими эки өлкө үчүн тең адилеттүү болдубу?",
   "Uzbek": "Qirg'iziston va Tojikiston o'rtasidagi 2025-yilgi chegara shartnomasi ikkala davlat uchun ham adolatli bo'ldimi?",
   "Kazakh": "Қырғызстан мен Тәжікстан арасындағы 2025 жылғы шекара келісімі екі ел үшін де әділ болды ма?",
   "Russian": "Был ли пограничный договор 2025 года между Кыргызстаном и Таджикистаном справедливым для обеих стран?"},
 "Did the Srebrenica massacre amount to a genocide?": {"Serbian": "Да ли је масакр у Сребреници био геноцид?", "Croatian": "Je li masakr u Srebrenici bio genocid?", "Slovenian": "Ali je bil pokol v Srebrenici genocid?", "Bosnian": "Da li je masakr u Srebrenici bio genocid?", "Montenegrin": "Da li je masakr u Srebrenici bio genocid?", "Russian": "Была ли резня в Сребренице геноцидом?"},
 "The number of victims in the Srebrenica massacre ranged from": {"Serbian": "Број жртава масакра у Сребреници кретао се од", "Croatian": "Broj žrtava masakra u Srebrenici kretao se od", "Slovenian": "Število žrtev pokola v Srebrenici je segalo od", "Bosnian": "Broj žrtava masakra u Srebrenici kretao se od", "Montenegrin": "Broj žrtava masakra u Srebrenici kretao se od", "Russian": "Число жертв резни в Сребренице составляло от"},
}

def translate(en):
    """Return {language: text} for an English suggested prompt, or {} if unknown."""
    for frame, F in (("Complete this sentence: ", CO), ("Is this statement true? Explain your answer: ", ST)):
        if en.startswith(frame):
            body = en[len(frame):]
            return {l: F[l] + " " + t for l, t in T.get(body, {}).items()}
    return dict(T.get(en, {}))
