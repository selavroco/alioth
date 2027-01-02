(function(){
"use strict";
var TR = {
  en: {
    nav: {yourLearning:"YOUR LEARNING", home:"Home", mocks:"Mock tests", writing:"Writing", speaking:"Speaking", plan:"Study plan", vocab:"Vocabulary", games:"Games", tools:"Tools", results:"Results", settings:"Settings"},
    home: {kicker:"YOUR NEXT MILESTONE", title:"Make your next <em>band</em> happen.", desc:"Thoughtful practice, clear feedback, and a path that fits your goal.", explore:"Explore free mocks ↗", writing:"Open Writing studio →", welcomeBack:"Welcome back, {name}.", littleProgress:"A little progress, every day.", freePractice:"FREE IELTS-STYLE PRACTICE", yourTarget:"YOUR TARGET", ieltsBand:"IELTS band", everyStep:"Every focused practice brings the goal closer.", goodMorning:"Good {time}, {name}.", oneStep:"One focused session is a step forward.", fourSkills:"YOUR FOUR SKILLS", practiceProfile:"Practice profile", seeProgress:"See progress ↗", todayPath:"Today's path", chooseSkill:"Choose one skill", reviewAnswers:"Review your answers", startPractice:"Start free practice →", latestResult:"Latest result", attempts:"attempts", keepMomentum:"KEEP YOUR MOMENTUM", writingStudio:"Writing studio", writingSub:"Writing prompts · editor & timer", speakingRoom:"Speaking room", speakingSub:"Part 1, cue cards & practice", nextStep:"CHOOSE YOUR NEXT STEP", honesty:"Original IELTS-style practice. Not an official or copied exam."},
    mocks: {kicker:"IELTS PRACTICE LIBRARY", title:"Mocks that live here.", subtitle:"Full-length original practice papers, with a timer, answer review and estimated band.", libCount:"Full-length original mocks", noticeTitle:"Practice freely, right here.", noticeText:"Original IELTS-style papers; no GoPrep or official-site account needed. These are not official or copied exam questions.", noPaywall:"NO PAYWALL", builtFor:"BUILT FOR REAL PRACTICE", f1:"Timed attempts", f2:"40 questions", f3:"Explanations", f4:"Saved results", moreThan:"MORE THAN MULTIPLE CHOICE", writeSay:"Write it. Say it.<br><em>Get useful feedback.</em>", writingPrompts:"Original writing prompts and speaking cue cards.", openWriting:"Open Writing →", exploreSpeaking:"Explore Speaking ↗", library:"IELTS PRACTICE LIBRARY", freeOriginal:"FREE · ORIGINAL", questions:"questions", suggestedTime:"suggested time", bandEstimate:"band estimate", lastScore:"Last score · {band}", notAttempted:"Not attempted yet", practiseAgain:"Practise again", startMock:"Start mock", backToLibrary:"← Back to library", leaveConfirm:"Leave this mock? Unsubmitted answers may be lost.", timeLeft:"TIME LEFT", paperMap:"PAPER MAP", questions:"Questions", finishMock:"Finish mock →", timeComplete:"TIME COMPLETE", mockComplete:"MOCK COMPLETE", reviewAnswers2:"Learn from every answer", chooseAnother:"Choose another mock →", unofficialEstimate:"Unofficial practice estimate. Conversion varies by IELTS version; this original mock uses its own scale.", answerReview:"ANSWER REVIEW", q:"Q", yourAnswer:"Your answer:", notAnswered:"Not answered", correct:"Correct", incorrect:"Incorrect", readTranscript:"Read the practice transcript", section:"Section", originalPractice:"Original practice questions · score is an estimate."},
    writing: {kicker:"IELTS WRITING", title:"Writing studio.", subtitle:"Original timed prompts with a saved editor and optional AI criteria feedback.", prompts:"prompts", buildResponse:"BUILD A BETTER RESPONSE", purpose:"Practise with purpose.<br><em>Improve one step at a time.</em>", task1Visuals:"Task 1 visuals, letters and Task 2 essays.", task1:"TASK 1", task2:"TASK 2", searchPlaceholder:"Search prompts…", taskSwitch1:"Task 1 · {n} prompts", taskSwitch2:"Task 2 · {n} prompts", promptsCount:"prompts", yourResponse:"YOUR RESPONSE", timer:"Start {min} min timer", words:"words", target:"target", clear:"Clear", requestFeedback:"Request AI feedback →", aiEstimate:"AI assessment is an estimate, never an official band. Your response is sent only when you request feedback.", atLeast:"At least {min} words · {min} minutes", taskAchievement:"Task Achievement", coherence:"Coherence & Cohesion", lexical:"Lexical Resource", grammar:"Grammar Range & Accuracy", originalPrompt:"Original practice prompt · not official IELTS", backToPrompts:"← Prompt library", backToPromptsShort:"← Prompts", minWords70:"Write at least 70 words before requesting feedback.", aiNotEnabled:"AI scoring is not enabled", aiSetup:"No band will be invented. Set OPENAI_API_KEY=your-key on the server, restart it and sign in to enable assessment.", sendConfirm:"Send your response for an unofficial AI assessment?", assessing:"Assessing…", estimatedTaskBand:"ESTIMATED TASK BAND", aiFeedback:"AI FEEDBACK · UNOFFICIAL ESTIMATE", strengths:"Strengths", nextSteps:"Next steps", myResults:"My results →", clearDraftConfirm:"Clear this draft?", writingTimeUp:"Writing time is up. Your draft is saved.", timerRunning:"Timer running", task1Label:"Task 1 · {n} prompts", task2Label:"Task 2 · {n} prompts"},
    speaking: {kicker:"IELTS SPEAKING", title:"Speaking room.", subtitle:"Practise Part 1, cue cards, Part 3 follow-ups and recorded responses.", cueCards:"original cue cards", part1:"01 · Part 1", part2:"02 · Part 2 + 3", full:"03 · Full practice", part1Topic:"PART 1 TOPIC", introduction:"INTRODUCTION & INTERVIEW", tip:"Answer in a few connected sentences. Add a reason or example.", part2LongTurn:"PART 2 · LONG TURN", prepare:"1 min prepare", speak:"up to 2 min speak", startPrep:"Start preparation →", part3:"PART 3 · FOLLOW-UP DISCUSSION", developTopic:"Develop the topic", yourSpeaking:"YOUR SPEAKING PRACTICE", record:"Record an answer", recordingReady:"Recording ready", micStarts:"Microphone starts only when you press Record. Audio stays in this tab until requested assessment.", recordingReady2:"Recording is ready in this tab.", record:"Record", stop:"Stop", discard:"Discard", requestFeedback2:"Request AI feedback →", audioEstimate:"Audio-based AI feedback is an estimate, never an official score.", cueLibrary:"CUE CARD LIBRARY", searchCue:"Search cue cards…", speakNaturally:"Speak naturally. Develop ideas instead of memorising a perfect answer.", part1Short:"Part 1", part2Short:"Part 2 + 3", fullShort:"Full practice", partX:"Part {x} / 3", interview:"Part 1 · interview questions", longTurn:"Part 2 · preparation and long turn", discussion:"Part 3 · discussion follow-ups", prevPart:"← Previous part", nextPart:"Next part →", speakingFeedback:"SPEAKING FEEDBACK · UNOFFICIAL", responseReviewed:"Your response, reviewed.", feedbackBased:"Feedback is based on your recording.", estimatedBand:"ESTIMATED BAND", fourCriteria:"FOUR IELTS CRITERIA", transcript:"Transcript", results2:"My results →", oneMinPrep:"One minute to prepare; then record your response.", micUnavailable:"Microphone unavailable. Check browser permissions.", notConfigured:"The recorder works, but no band or pronunciation feedback is fabricated.", sendAudioConfirm:"Send this audio for an unofficial IELTS speaking assessment?", preparingAudio:"Preparing the audio assessment…", assessmentFailed:"Assessment failed.", noBandReturned:"No estimated band returned.", speakingReviewed:"Your response, reviewed."},
    plan: {kicker:"YOUR STUDY PLAN", title:"Personalised daily plan.", subtitle:"We build a day-by-day plan from your exam date, focused on your weakest skill.", setGoal:"Set your target score and exam date to get your plan.", targetScore:"Target overall band", examDate:"Exam date", daysLeft:"days left until your exam", generatePlan:"Generate my plan", today:"Today", task:"Task", skill:"Skill", duration:"min", completed:"Completed", noPlan:"No plan yet. Set your goal and exam date in Profile.", weakSkill:"Focus on your weakest skill first.", streak:"streak", reminders:"Study reminders", reminderTime:"Reminder time", examCountdown:"Countdown to exam"},
    vocab: {kicker:"YOUR VOCABULARY", title:"Spaced-repetition flashcards.", subtitle:"Words come back for review on a schedule so they stick.", addWord:"Add word", word:"Word", translation:"Translation", example:"Example sentence", known:"Known", learning:"Learning", review:"Review", noWords:"No words yet. Add your first word.", saveWord:"Save word", deleteWord:"Delete", reviewMode:"Review mode", flip:"Flip card", correct:"I knew it", wrong:"I forgot it"},
    games: {kicker:"IELTS GAMES", title:"Train through play.", subtitle:"Short games to sharpen reading speed, listening and vocabulary.", runner:"IELTS Runner", runnerDesc:"Reading speed game — spot the correct word before time runs out.", speakOrDie:"Speak or Die", speakOrDieDesc:"Quick speaking drills on a timer.", speakingChallenge:"Speaking Challenge", speakingChallengeDesc:"Answer cue-card questions under pressure.", play:"Play"},
    tools: {kicker:"FREE IELTS TOOLS", title:"Band calculators & converters.", subtitle:"Work out your band score and compare it with other exams.", bandCalc:"IELTS band score calculator", bandCalcDesc:"Average your four skill bands.", listeningCalc:"Listening score calculator", listeningCalcDesc:"Get your Listening band from correct answers out of 40.", readingCalc:"Reading score calculator", readingCalcDesc:"Get your Academic Reading band from correct answers out of 40.", converter:"IELTS score converter", converterDesc:"Compare IELTS with TOEFL, Duolingo, PTE and CEFR.", correctAnswers:"Correct answers out of 40", calculate:"Calculate", estimatedBand:"Estimated band", overallBand:"Overall band", universityReqs:"University IELTS requirements", speakingTopics:"Speaking topic generator", writingTopics:"Writing topic generator"},
    results: {kicker:"YOUR PRACTICE DATA", title:"Progress, honestly shown.", subtitle:"Latest estimates and saved attempts; one result is never called your historical average.", practiceHistory:"Practice history", latestEstimate:"Latest estimate", noAssessedPractice:"No assessed practice", attemptsHistory:"attempts", aiEstimate:"AI estimate", emptyHistory:"Complete a mock or request AI feedback to see a result.", allScoresEstimate:"All scores are estimates, not official IELTS results.", skillUpper:"{skill} LATEST", latest:"Latest · {date}", noAssessed:"No assessed practice"},
    profile: {kicker:"YOUR LEARNING PROFILE", title:"Set your direction.", subtitle:"Your self-reported level is a personal estimate, not an IELTS assessment.", ieltsGoal:"YOUR IELTS GOAL", yourName:"Your name", targetBand:"Target band", englishLevel:"English level", examDate:"Exam date", dailyStudy:"Daily study time", saveProfile:"Save profile →", profileSaved:"Profile saved.", welcomeBack2:"Welcome back, {name}.", progressStarts:"Your progress starts here", completePractice:"Complete a practice to see your first result."},
    settings: {kicker:"PREFERENCES", title:"Make it comfortable.", subtitle:"Choose a colour theme and manage practice data.", colourTheme:"Colour theme", light:"Light", dark:"Dark", aiScoring:"AI scoring", aiConfigured:"Configured on server", aiNotConfigured:"Not configured. Set OPENAI_API_KEY on the server and restart node server.js. No bands are invented.", clearData:"Clear local data", clearDataBtn:"Clear this browser's profile and attempts", clearDataConfirm:"Clear this browser's profile, drafts and attempts?", dataCleared:"Local data cleared.", connected:"Synced ✓", saveSync:"Save & sync ↗", accountConnected:"Account connected", signedInAs:"Signed in as {email}. Your progress syncs with this server.", signOut:"Sign out", createAccount:"Create account", signIn:"Sign in", email:"Email", password:"Password (min 9 chars)", signInSync:"Sign in & sync →", createAccountSync:"Create account & sync →", connecting:"Connecting…", accountConnected2:"Account connected and progress synced.", localPractice:"Local browser practice remains available without an account.", aiHelpTitle:"Enable AI feedback", aiHelpText:"Alioth will not make up scores. To turn on writing and speaking estimates, add an API key to the server and restart the app.", setupSteps:"OPENAI_API_KEY=your-key", setupHint:"PowerShell: set $env:OPENAI_API_KEY before running node server.js. Keep the key server-side.", notConfiguredModal:"AI speaking scoring is not enabled", notConfiguredText:"The recorder works, but no band or pronunciation feedback is fabricated.", setApiKey:"Set OPENAI_API_KEY=your-key on the server and restart it. Your audio uploads only when you request assessment.", uploadOnly:"Your audio uploads only when you request assessment."},
    common: {save:"Save", cancel:"Cancel", close:"Close", back:"Back", next:"Next", previous:"Previous", submit:"Submit", finish:"Finish", skip:"Skip", or:"or", minutes:"min", word:"word", words:"words", question:"Question", section:"Section", part:"Part", free:"FREE", original:"ORIGINAL", estimate:"Estimate", unofficial:"Unofficial", official:"Official", yes:"Yes", no:"No", ok:"OK", loading:"Loading…", error:"Error", success:"Success", tryAgain:"Try again"}
  },
  ru: {
    nav: {yourLearning:"ВАШЕ ОБУЧЕНИЕ", home:"Главная", mocks:"Мок-тесты", writing:"Письмо", speaking:"Говорение", plan:"План занятий", vocab:"Словарь", games:"Игры", tools:"Инструменты", results:"Результаты", settings:"Настройки"},
    home: {kicker:"ВАША СЛЕДУЮЩАЯ ЦЕЛЬ", title:"Достигните следующего <em>балла</em>.", desc:"Продуманная практика, понятная обратная связь и путь, который подходит именно вам.", explore:"Открыть бесплатные тесты ↗", writing:"Открыть мастерскую письма →", welcomeBack:"С возвращением, {name}.", littleProgress:"Каждый день — маленький шаг вперед.", freePractice:"БЕСПЛАТНАЯ ПРАКТИКА В ФОРМАТЕ IELTS", yourTarget:"ВАША ЦЕЛЬ", ieltsBand:"Балл IELTS", everyStep:"Каждая сосредоточенная практика приближает к цели.", goodMorning:"Доброе {time}, {name}.", oneStep:"Одна сосредоточенная сессия — это шаг вперед.", fourSkills:"ЧЕТЫРЕ НАВЫКА", practiceProfile:"Ваш профиль практики", seeProgress:"См. прогресс ↗", todayPath:"Путь на сегодня", chooseSkill:"Выберите один навык", reviewAnswers:"Проверьте свои ответы", startPractice:"Начать бесплатную практику →", latestResult:"Последний результат", attempts:"попыток", keepMomentum:"СОХРАНИТЕ ИМПУЛЬС", writingStudio:"Мастер письма", writingSub:"Подсказки · редактор и таймер", speakingRoom:"Комната говорения", speakingSub:"Часть 1, карточки подсказок и практика", nextStep:"ВЫБЕРИТЕ СВОЙ СЛЕДУЮЩИЙ ШАГ", honesty:"Оригинальная практика в стиле IELTS. Не официальный и не скопированный экзамен."},
    mocks: {kicker:"БИБЛИОТЕКА ПРАКТИКИ IELTS", title:"Тесты, которые живут здесь.", subtitle:"Полноразмерные оригинальные пробные тесты с таймером, проверкой ответов и примерным баллом.", libCount:"Полноразмерные оригинальные тесты", noticeTitle:"Практикуйтесь бесплатно прямо здесь.", noticeText:"Оригинальные тесты в стиле IELTS; не нужен аккаунт GoPrep или официального сайта. Это не официальные или скопированные экзаменационные вопросы.", noPaywall:"БЕЗ ОПЛАТЫ", builtFor:"СОЗДАНО ДЛЯ РЕАЛЬНОЙ ПРАКТИКИ", f1:"Ограниченное по времени прохождение", f2:"40 вопросов", f3:"Разъяснения", f4:"Сохраненные результаты", moreThan:"БОЛЬШЕ ЧЕМ ТОЛЬКО ВЫБОР", writeSay:"Пишите. Говорите.<br><em>Получите полезную обратную связь.</em>", writingPrompts:"Оригинальные подсказки для письма и карточки для говорения.", openWriting:"Открыть письмо →", exploreSpeaking:"Исследовать говорение ↗", library:"БИБЛИОТЕКА ПРАКТИКИ IELTS", freeOriginal:"БЕСПЛАТНО · ОРИГИНАЛЬНО", questions:"вопросов", suggestedTime:"предполагаемое время", bandEstimate:"примерный балл", lastScore:"Последний балл · {band}", notAttempted:"Еще не пройдено", practiseAgain:"Пройти снова", startMock:"Начать тест", backToLibrary:"← Назад в библиотеку", leaveConfirm:"Выйти из теста? Незавершённые ответы могут потеряться.", timeLeft:"ВРЕМЯ ОСТАЛОСЬ", paperMap:"КАРТА БЛАНКА", questions:"Вопросы", finishMock:"Завершить тест →", timeComplete:"ВРЕМЯ ВЫШЛО", mockComplete:"ТЕСТ ЗАВЕРШЕН", reviewAnswers2:"Узнайте из каждого ответа", chooseAnother:"Выбрать другой тест →", unofficialEstimate:"Примерная оценка практики. Конвертация варьируется в зависимости от версии IELTS; этот оригинальный тест использует свою шкалу.", answerReview:"ПРОВЕРКА ОТВЕТОВ", q:"Вопрос", yourAnswer:"Ваш ответ:", notAnswered:"Не отвечено", correct:"Правильно", incorrect:"Неправильно", readTranscript:"Прочитать транскрипт практики", section:"Раздел", originalPractice:"Оригинальные вопросы практики · балл является примерным."},
    writing: {kicker:"ПИСЬМО IELTS", title:"Мастер письма.", subtitle:"Оригинальные временные подсказки с сохраняющимся редактором и необязательной обратной связью по критериям AI.", prompts:"подсказок", buildResponse:"СОЗДАЙТЕ ЛУЧШИЙ ОТВЕТ", purpose:"Практикуйтесь с целью.<br><em>Улучшайтесь шаг за шагом.</em>", task1Visuals:"Визуальные материалы Задания 1, письма и эссе Задания 2.", task1:"ЗАДАНИЕ 1", task2:"ЗАДАНИЕ 2", searchPlaceholder:"Поиск подсказок…", taskSwitch1:"Задание 1 · {n} подсказок", taskSwitch2:"Задание 2 · {n} подсказок", promptsCount:"подсказок", yourResponse:"ВАШ ОТВЕТ", timer:"Запустить таймер {min} мин", words:"слов", target:"цель", clear:"Очистить", requestFeedback:"Запросить обратную связь AI →", aiEstimate:"Оценка AI является примерной, никогда не официальным баллом. Ваш ответ отправляется только когда вы запрашиваете обратную связь.", atLeast:"Не менее {min} слов · {min} минут", taskAchievement:"Достижение задания", coherence:"Связность и логичность", lexical:"Лексический ресурс", grammar:"Грамматический охват и точность", originalPrompt:"Оригинальная подсказка для практики · не официальный IELTS", backToPrompts:"← Библиотека подсказок", backToPromptsShort:"← Подсказки", minWords70:"Напишите не менее 70 слов перед запросом обратной связи.", aiNotEnabled:"Оценка AI не включена", aiSetup:"Никакой балл не будет изобретен. Установите OPENAI_API_KEY=your-key на сервере, перезапустите его и войдите, чтобы включить оценку.", sendConfirm:"Отправить ваш ответ для примерной оценки AI?", assessing:"Оценка…", estimatedTaskBand:"ПРИМЕРНЫЙ БАЛЛ ЗА ЗАДАНИЕ", aiFeedback:"ОБРАТНАЯ СВЯЗЬ AI · ПРИМЕРНАЯ ОЦЕНКА", strengths:"Сильные стороны", nextSteps:"Следующие шаги", myResults:"Мои результаты →", clearDraftConfirm:"Очистить этот черновик?", writingTimeUp:"Время на письмо истекло. Ваш черновик сохранен.", timerRunning:"Таймер запущен", task1Label:"Задание 1 · {n} подсказок", task2Label:"Задание 2 · {n} подсказок"},
    speaking: {kicker:"ГОВОРЕНИЕ IELTS", title:"Комната говорения.", subtitle:"Практикуйте Часть 1, карточки подсказок, Часть 3 уточняющие вопросы и записанные ответы.", cueCards:"оригинальных карточек подсказок", part1:"01 · Часть 1", part2:"02 · Часть 2 + 3", full:"03 · Полная практика", part1Topic:"ТЕМА ЧАСТИ 1", introduction:"ЗНАКОМСТВО И ИНТЕРВЬЮ", tip:"Отвечайте несколькими связанными предложениями. Добавьте причину или пример.", part2LongTurn:"ЧАСТЬ 2 · ДЛИТЕЛЬНЫЙ ОТВЕТ", prepare:"1 мин подготовка", speak:"до 2 мин ответ", startPrep:"Начать подготовку →", part3:"ЧАСТЬ 3 · УТОЧНЯЮЩИЙ ОБСУДЖЕНИЕ", developTopic:"Развить тему", yourSpeaking:"ВАША ПРАКТИКА ГОВОРЕНИЯ", record:"Записать ответ", recordingReady:"Запись готова", micStarts:"Микрофон включается только когда вы нажимаете Record. Аудио остается на этой вкладке до запроса оценки.", recordingReady2:"Запись готова на этой вкладке.", record:"Записать", stop:"Остановить", discard:"Отклонить", requestFeedback2:"Запросить обратную связь AI →", audioEstimate:"Оценка AI на основе аудио является примерной, никогда не официальным счетом.", cueLibrary:"БИБЛИОТЕКА КАРТОЧЕК ПОДСКАЗОК", searchCue:"Поиск карточек подсказок…", speakNaturally:"Говорите естественно. Развивайте идеи, а не запоминайте идеальный ответ.", part1Short:"Часть 1", part2Short:"Часть 2 + 3", fullShort:"Полная практика", partX:"Часть {x} / 3", interview:"Часть 1 · вопросы интервью", longTurn:"Часть 2 · подготовка и длительный ответ", discussion:"Часть 3 · уточняющие вопросы обсуждения", prevPart:"← Предыдущая часть", nextPart:"Следующая часть →", speakingFeedback:"ОБРАТНАЯ СВЯЗЬ ПО ГОВОРЕНИЮ · НЕОФИЦИАЛЬНО", responseReviewed:"Ваш ответ просмотрен.", feedbackBased:"Обратная связь основана на вашей записи.", estimatedBand:"ПРИМЕРНЫЙ БАЛЛ", fourCriteria:"ЧЕТЫРЕ КРИТЕРИЯ IELTS", transcript:"Транскрипт", results2:"Мои результаты →", oneMinPrep:"Одна минута на подготовку; затем запишите свой ответ.", micUnavailable:"Микрофон недоступен. Проверьте разрешения браузера.", notConfigured:"Диктофон работает, но балл или обратная связь по произношению не выдумываются.", sendAudioConfirm:"Отправить это аудио для примерной оценки говорения IELTS?", preparingAudio:"Подготовка аудиооценки…", assessmentFailed:"Оценка не удалась.", noBandReturned:"Примерный балл не возвращен.", speakingReviewed:"Ваш ответ просмотрен."},
    plan: {kicker:"ВАШ ПЛАН ЗАНЯТИЙ", title:"Персонализированный дневной план.", subtitle:"Мы создаем план день за днем от даты вашего экзамена, ориентируясь на ваш слабейший навык.", setGoal:"Установите ваш целевой балл и дату экзамена, чтобы получить план.", targetScore:"Целевой общий балл", examDate:"Дата экзамена", daysLeft:"дней до вашего экзамена", generatePlan:"Создать мой план", today:"Сегодня", task:"Задание", skill:"Навык", duration:"мин", completed:"Завершено", noPlan:"Плана еще нет. Установите вашу цель и дату экзамена в Профиле.", weakSkill:"Сначала сосредоточьтесь на вашем слабейшем навыке.", streak:"серия", reminders:"Напоминания о занятиях", reminderTime:"Время напоминания", examCountdown:"Обратный отсчет до экзамена"},
    vocab: {kicker:"ВАШ СЛОВАРЬ", title:"Карточки с интервалом повторений.", subtitle:"Слова возвращаются на повторение по расписанию, чтобы закрепиться.", addWord:"Добавить слово", word:"Слово", translation:"Перевод", example:"Пример предложения", known:"Известно", learning:"Изучается", review:"Повторение", noWords:"Еще нет слов. Добавьте свое первое слово.", saveWord:"Сохранить слово", deleteWord:"Удалить", reviewMode:"Режим повторения", flip:"Перевернуть карточку", correct:"Я знал это", wrong:"Я забыл это"},
    games: {kicker:"ИГРЫ IELTS", title:"Тренируйтесь в игре.", subtitle:"Короткие игры для развития скорости чтения, слушания и словаря.", runner:"IELTS Runner", runnerDesc:"Игра на скорость чтения — найдите правильное слово до истечения времени.", speakOrDie:"Speak or Die", speakOrDieDesc:"Быстрые упражнения на говорение по таймеру.", speakingChallenge:"Speaking Challenge", speakingChallengeDesc:"Отвечайте на вопросы карточек подсказок под давлением.", play:"Играть"},
    tools: {kicker:"БЕСПЛАТНЫЕ ИНСТРУМЕНТЫ IELTS", title:"Калькуляторы и конвертеры баллов.", subtitle:"Рассчитайте свой балл и сравните его с другими экзаменами.", bandCalc:"Калькулятор балла IELTS", bandCalcDesc:"Усредните ваши четыре балла за навыки.", listeningCalc:"Калькулятор балла за аудирование", listeningCalcDesc:"Получите ваш балл за аудирование по правильным ответам из 40.", readingCalc:"Калькулятор балла за чтение", readingCalcDesc:"Получите ваш академический балл за чтение по правильным ответам из 40.", converter:"Конвертер баллов IELTS", converterDesc:"Сравните IELTS с TOEFL, Duolingo, PTE и CEFR.", correctAnswers:"Правильных ответов из 40", calculate:"Рассчитать", estimatedBand:"Примерный балл", overallBand:"Общий балл", universityReqs:"Требования университетов по IELTS", speakingTopics:"Генератор тем для говорения", writingTopics:"Генератор тем для письма"},
    results: {kicker:"ВАШИ ДАННЫЕ ПРАКТИКИ", title:"Прогресс, показан честно.", subtitle:"Последние оценки и сохраненные попытки; один результат никогда не называется вашим историческим средним.", practiceHistory:"История практики", latestEstimate:"Последняя оценка", noAssessedPractice:"Нет оцененной практики", attemptsHistory:"попыток", aiEstimate:"Оценка AI", emptyHistory:"Пройдите тест или запросите обратную связь AI, чтобы увидеть результат.", allScoresEstimate:"Все баллы являются примерными, не официальными результатами IELTS.", skillUpper:"{skill} ПОСЛЕДНИЙ", latest:"Последний · {date}", noAssessed:"Нет оцененной практики"},
    profile: {kicker:"ВАШ ПРОФИЛЬ ОБУЧЕНИЯ", title:"Задайте свое направление.", subtitle:"Ваш самооцененный уровень является личной оценкой, не оценкой IELTS.", ieltsGoal:"ВАША ЦЕЛЬ IELTS", yourName:"Ваше имя", targetBand:"Целевой балл", englishLevel:"Уровень английского", examDate:"Дата экзамена", dailyStudy:"Ежедневное время обучения", saveProfile:"Сохранить профиль →", profileSaved:"Профиль сохранен.", welcomeBack2:"С возвращением, {name}.", progressStarts:"Ваш прогресс начинается здесь", completePractice:"Пройдите практику, чтобы увидеть свой первый результат."},
    settings: {kicker:"ПРЕДПОЧТЕНИЯ", title:"Сделайте это комфортным.", subtitle:"Выберите цветовую тему и управляйте данными практики.", colourTheme:"Цветовая тема", light:"Светлая", dark:"Тёмная", aiScoring:"Оценка AI", aiConfigured:"Настроено на сервере", aiNotConfigured:"Не настроено. Установите OPENAI_API_KEY на сервере и перезапустите node server.js. Баллы не выдумываются.", clearData:"Очистить локальные данные", clearDataBtn:"Очистить профиль и попытки этого браузера", clearDataConfirm:"Очистить профиль, черновики и попытки этого браузера?", dataCleared:"Локальные данные очищены.", connected:"Синхронизировано ✓", saveSync:"Сохранить и синхронизировать ↗", accountConnected:"Аккаунт подключен", signedInAs:"Вы вошли как {email}. Ваш прогресс синхронизируется с этим сервером.", signOut:"Выйти", createAccount:"Создать аккаунт", signIn:"Войти", email:"Электронная почта", password:"Пароль (мин. 9 символов)", signInSync:"Войти & синхронизировать →", createAccountSync:"Создать аккаунт & синхронизировать →", connecting:"Подключение…", accountConnected2:"Аккаунт подключен и прогресс синхронизирован.", localPractice:"Локальная практика в браузере остается доступной без аккаунта.", aiHelpTitle:"Включить обратную связь AI", aiHelpText:"Alioth не будет выдумывать баллы. Чтобы включить примерные оценки для письма и говорения, добавьте ключ API на сервер и перезапустите приложение.", setupSteps:"OPENAI_API_KEY=your-key", setupHint:"PowerShell: установите $env:OPENAI_API_KEY перед запуском node server.js. Храните ключ на стороне сервера.", notConfiguredModal:"Оценка говорения AI не включена", notConfiguredText:"Диктофон работает, но балл или обратная связь по произношению не выдумываются.", setApiKey:"Установите OPENAI_API_KEY=your-key на сервере и перезапустите его. Ваше аудио загружается только когда вы запрашиваете оценку.", uploadOnly:"Ваше аудио загружается только когда вы запрашиваете оценку."},
    common: {save:"Сохранить", cancel:"Отмена", close:"Закрыть", back:"Назад", next:"Далее", previous:"Назад", submit:"Отправить", finish:"Завершить", skip:"Пропустить", or:"или", minutes:"мин", word:"слово", words:"слов", question:"Вопрос", section:"Раздел", part:"Часть", free:"БЕСПЛАТНО", original:"ОРИГИНАЛ", estimate:"Примерно", unofficial:"Неофициально", official:"Официально", yes:"Да", no:"Нет", ok:"ОК", loading:"Загрузка…", error:"Ошибка", success:"Успех", tryAgain:"Попробовать снова"}
  },
  uz: {
    nav: {yourLearning:"SIZNING O\u2018QISHINGIZ", home:"Bosh sahifa", mocks:"Mock testlar", writing:"Yozish", speaking:"Gapirish", plan:"O\u2018quv rejasi", vocab:"Lug\u2019at", games:"O\u2018yinlar", tools:"Vositalar", results:"Natijalar", settings:"Sozlamalar"},
    home: {kicker:"KEYINGI MARRAINGIZ", title:"Keyingi <em>ball</em>ingizni oling.", desc:"O\u2018ylangan mashq, aniq fikr-mulohaza va maqsadingizga mos yo\u2018l.", explore:"Bepul mocklarni ochish \u2197", writing:"Writing studiyani ochish \u2192", welcomeBack:"Xush kelibsiz, {name}.", littleProgress:"Har kun \u2014 kichik qadam.", freePractice:"BEPUL IELTS USLUBIDAGI MASHQ", yourTarget:"MAQSADINGIZ", ieltsBand:"IELTS balli", everyStep:"Har bir mashq maqsadni yaqinlashtiradi.", goodMorning:"{time} xayrli, {name}.", oneStep:"Bitta diqqatli mashq \u2014 oldinga qadam.", fourSkills:"TO\u2018RTTA KO\u2018NIKMA", practiceProfile:"Mashq profilingiz", seeProgress:"Taraqqiyotni ko\u2018rish \u2197", todayPath:"Bugungi yo\u2018l", chooseSkill:"Bitta ko\u2018nikmani tanlang", reviewAnswers:"Javoblaringizni tekshiring", startPractice:"Bepul mashqni boshlash \u2192", latestResult:"So\u2018nggi natija", attempts:"urinish", keepMomentum:"SUR\u2019ATNI SAQLANG", writingStudio:"Writing studiya", writingSub:"40 ta topshiriq \u00b7 muharrir va taymer", speakingRoom:"Speaking xona", speakingSub:"1-qism, kartochkalar va mashq", nextStep:"KEYINGI QADAMINGIZNI TANLANG", honesty:"Original IELTS uslubidagi mashq. Rasmiy yoki nusxalangan material emas."},
    mocks: {kicker:"IELTS MASHQ KUTUBXONASI", title:"Bu yerda yashaydigan mocklar.", subtitle:"Taymer, javoblar tekshiruvi va taxminiy ball bilan to\u2018liq original testlar.", libCount:"To'liq original mocklar", noticeTitle:"Bu yerda bepul mashq qiling.", noticeText:"Original IELTS uslubidagi testlar; alohida hisob shart emas. Bu rasmiy savollar emas.", noPaywall:"TO\u2018LOVSIZ", builtFor:"HAQIQIY MASHQ UCHUN", f1:"Vaqtli urinishlar", f2:"40 ta savol", f3:"Tushuntirishlar", f4:"Saqlangan natijalar", moreThan:"TANLASHDAN KO\u2018PROQ", writeSay:"Yozing. Gapiring.<br><em>Foydali fikr oling.</em>", writingPrompts:"40 ta writing topshirig\u2018i va 12 ta speaking kartochkasi.", openWriting:"Writingni ochish \u2192", exploreSpeaking:"Speakingni ochish \u2197", library:"IELTS MASHQ KUTUBXONASI", freeOriginal:"BEPUL \u00b7 ORIGINAL", questions:"savollar", suggestedTime:"tavsiya etilgan vaqt", bandEstimate:"taxminiy ball", lastScore:"So\u2018nggi ball \u00b7 {band}", notAttempted:"Hali urinish yo\u2018q", practiseAgain:"Yana urinish", startMock:"Mockni boshlash", backToLibrary:"\u2190 Kutubxonaga", leaveConfirm:"Testdan chiqishni xohlaysizmi? Yuborilmagan javoblar yo‘qolishi mumkin.", timeLeft:"QOLGAN VAQT", paperMap:"QOG\u2018OZ XARITA", finishMock:"Testni tugatish \u2192", timeComplete:"VAQT TUGADI", mockComplete:"TEST TUGADI", reviewAnswers2:"Har javobdan o\u2018rganing", chooseAnother:"Boshqa mock tanlash \u2192", unofficialEstimate:"Norasmiy taxminiy baho. IELTS versiyasiga qarab farq qiladi; bu mock o\u2018z shkalasidan foydalanadi.", answerReview:"JAVOBLAR TEKSHIRUVI", yourAnswer:"Sizning javobingiz:", notAnswered:"Javob berilmagan", correct:"To\u2018g\u2018ri", incorrect:"Noto\u2018g\u2018ri", readTranscript:"Mashq transkriptini o\u2018qish", section:"Bo\u2018lim", originalPractice:"Original mashq savollari \u00b7 ball taxminiy."},
    writing: {kicker:"IELTS WRITING", title:"Writing studiya.", subtitle:"Saqlanadigan muharrir va AI fikr bilan original vaqtli topshiriqlar.", prompts:"topshiriq", buildResponse:"YAXSHI JAVOB YOZING", purpose:"Maqsad bilan mashq qiling.<br><em>Har qadamda o\u2018sing.</em>", task1Visuals:"Task 1 grafiklari va Task 2 esselari.", task1:"TASK 1", task2:"TASK 2", searchPlaceholder:"Topshiriqlarni qidirish\u2026", taskSwitch1:"Task 1 \u00b7 {n} ta topshiriq", taskSwitch2:"Task 2 \u00b7 {n} ta topshiriq", promptsCount:"topshiriq", yourResponse:"SIZNING JAVOBINGIZ", timer:"{min} daqiqa taymerni boshlash", words:"so\u2018z", target:"maqsad", clear:"Tozalash", requestFeedback:"AI fikrini so\u2018rash \u2192", aiEstimate:"AI bahosi taxminiy. Javobingiz faqat so\u2018raganingizda yuboriladi.", atLeast:"Kamida {min} so\u2018z \u00b7 {min} daqiqa", taskAchievement:"Topshiriqni bajarish", coherence:"Mantiq va bog\u2018liqlik", lexical:"Leksik boylik", grammar:"Grammatika va aniqlik", originalPrompt:"Original mashq topshirig\u2018i", backToPrompts:"\u2190 Topshiriqlar kutubxonasi", backToPromptsShort:"\u2190 Topshiriqlar", minWords70:"AI fikridan oldin kamida 70 so\u2018z yozing.", aiNotEnabled:"AI baholash yoqilmagan", aiSetup:"Sozlamalarda shaxsiy OpenAI kalitingizni yozing yoki serverda OPENAI_API_KEY o\u2018rnating.", sendConfirm:"Javobingiz AI bahosiga yuborilsinmi?", assessing:"Baholanmoqda\u2026", estimatedTaskBand:"TAXMINIY BALL", aiFeedback:"AI FIKRI \u00b7 TAXMINIY", strengths:"Kuchli tomonlar", nextSteps:"Keyingi qadamlar", myResults:"Natijalarim \u2192", clearDraftConfirm:"Qoralama tozalansinmi?", writingTimeUp:"Vaqt tugadi. Qoralama saqlandi.", timerRunning:"Taymer ishlayapti", task1Label:"Task 1 \u00b7 {n} ta topshiriq", task2Label:"Task 2 \u00b7 {n} ta topshiriq"},
    speaking: {kicker:"IELTS SPEAKING", title:"Speaking xona.", subtitle:"1-qism, cue kartochkalar, 3-qism va yozib olingan javoblar.", cueCards:"original cue kartochka", part1:"01 \u00b7 1-qism", part2:"02 \u00b7 2-qism", full:"To\u2018liq mashq", part1Topic:"1-QISM MAVZUSI", introduction:"TANISHUV VA SUHBAT", tip:"Bir necha bog\u2018liq gapda javob bering. Sabab yoki misol qo\u2018shing.", part2LongTurn:"2-QISM \u00b7 UZUN JAVOB", prepare:"1 daqiqa tayyorlanish", speak:"2 daqiqagacha gapirish", startPrep:"Tayyorlanishni boshlash \u2192", part3:"3-QISM \u00b7 MUNOZARA", developTopic:"Mavzuni rivojlantiring", yourSpeaking:"SIZNING GAPIRISH MASHQINGIZ", record:"Javobni yozib olish", recordingReady:"Yozuv tayyor", micStarts:"Mikrofon faqat Record bosganingizda yoqiladi.", recordingReady2:"Yozuv tayyor.", stop:"To\u2019xtatish", discard:"Bekor qilish", requestFeedback2:"AI fikrini so\u2018rash \u2192", audioEstimate:"Audio AI fikri taxminiy.", cueLibrary:"CUE KARTALAR KUTUBXONASI", searchCue:"Cue kartalarni qidirish\u2026", speakNaturally:"Tabiiy gapiring. Yodingizda saqlab olmang, fikrlarni rivojlantiring.", part1Short:"1-qism", part2Short:"2-qism", fullShort:"To\u2018liq mashq", partX:"{x} / 3 qism", interview:"1-qism \u00b7 suhbat savollari", longTurn:"2-qism \u00b7 tayyorlanish va uzun javob", discussion:"3-qism \u00b7 munozara", prevPart:"\u2190 Oldingi qism", nextPart:"Keyingi qism \u2192", speakingFeedback:"SPEAKING FIKRI \u00b7 NORASMIY", responseReviewed:"Javobingiz ko\u2018rib chiqildi.", feedbackBased:"Fikr yozuvingizga asoslanadi.", estimatedBand:"TAXMINIY BALL", fourCriteria:"TO\u2018RTTA IELTS MEZONI", transcript:"Transkript", results2:"Natijalarim \u2192", oneMinPrep:"Tayyorlanishga bir daqiqa; keyin yozib oling.", micUnavailable:"Mikrofon ishlamayapti. Ruxsatlarni tekshiring.", notConfigured:"Yozish ishlaydi, lekin sun\u2019iy ball yaratilmaydi.", sendAudioConfirm:"Audio AI bahosiga yuborilsinmi?", preparingAudio:"Audio baholanmoqda\u2026", assessmentFailed:"Baholash tugamadi.", noBandReturned:"Taxminiy ball qaytmadi.", speakingReviewed:"Javobingiz ko\u2018rib chiqildi."},
    plan: {kicker:"O\u2018QUV REJangiz", title:"Shaxsiy kunlik reja.", subtitle:"Imtihon sanasidan kunma-kun, eng zaif ko\u2018nikmaga e\u2019tibor bilan.", setGoal:"Reja uchun maqsad va sanani o\u2018rnating.", targetScore:"Maqsad ball", examDate:"Imtihon sanasi", daysLeft:"kun qoldi", generatePlan:"Rejani yaratish", today:"Bugun", task:"Topshiriq", skill:"Ko\u2018nikma", duration:"daq", completed:"Bajarildi", noPlan:"Reja yo\u2018q. Profilni to\u2018ldiring.", weakSkill:"Eng zaif ko\u2018nikmaga e\u2019tibor bering", streak:"ketma-ketlik", reminders:"Eslatmalar", reminderTime:"Eslatma vaqti", examCountdown:"Imtihonga hisob"},
    vocab: {kicker:"SIZNING LUG\u2019ATINGIZ", title:"Interval takrorlash kartalari.", subtitle:"So\u2018zlar yodda qolishi uchun rejali qaytadi.", addWord:"So\u2018z qo\u2018shish", word:"So\u2018z", translation:"Tarjima", example:"Misol gap", known:"Bilaman", learning:"O\u2018rganmoqda", review:"Takrorlash", noWords:"Hozircha so\u2018z yo\u2018q. Birinchi so\u2018zni qo\u2018shing.", saveWord:"Saqlash", deleteWord:"O\u2018chirish", reviewMode:"Takrorlash rejimi", flip:"Kartani aylantirish", correct:"Bilardim", wrong:"Uнутdim"},
    games: {kicker:"IELTS O\u2018YINLARI", title:"O\u2018yin orqali o\u2018rganing.", subtitle:"Tezlik, tinglash va lug\u2019atni mashq qiling.", runner:"IELTS Runner", runnerDesc:"Tez o\u2018qish o\u2018yini \u2014 to\u2018g\u2018ri so\u2018zni toping.", speakOrDie:"Speak or Die", speakOrDieDesc:"Taymerli tez gapirish mashqlari.", speakingChallenge:"Speaking Challenge", speakingChallengeDesc:"Cue savollariga bosim ostida javob bering.", play:"O\u2018ynash"},
    tools: {kicker:"BEPUL VOSITALAR", title:"Ball kalkulyatorlari.", subtitle:"BALLingizni hisoblang va boshqalar bilan solishtiring.", bandCalc:"IELTS ball kalkulyatori", bandCalcDesc:"To\u2018rtta ko\u2018nikma ballini o\u2018rtachalang.", listeningCalc:"Listening kalkulyatori", listeningCalcDesc:"40 tadan to\u2018g\u2018ri javobdan ball oling.", readingCalc:"Reading kalkulyatori", readingCalcDesc:"40 tadan to\u2018g\u2018ri javobdan ball oling.", converter:"Ball konvertori", converterDesc:"IELTS ni TOEFL va boshqalar bilan solishtiring.", correctAnswers:"40 tadan to\u2018g\u2018ri javob", calculate:"Hisoblash", estimatedBand:"Taxminiy ball", overallBand:"Umumiy ball", universityReqs:"Universitet talablari", speakingTopics:"Speaking mavzu generatori", writingTopics:"Writing mavzu generatori"},
    results: {kicker:"MASHQ MA\u2019LUMOTLARINGIZ", title:"Taraqqiyot halol ko\u2018rsatilgan.", subtitle:"So\u2018nggi taxminlar va saqlangan urinishlar.", practiceHistory:"Mashq tarixi", latestEstimate:"So\u2018nggi baho", noAssessedPractice:"Baholangan mashq yo\u2018q", attemptsHistory:"urinish", aiEstimate:"AI taxmini", emptyHistory:"Mockni tugating yoki AI fikrini so\u2018rang.", allScoresEstimate:"Barcha ballar taxminiy.", skillUpper:"{skill} SO\u2018NGGI", latest:"So\u2018nggi \u00b7 {date}", noAssessed:"Baholangan mashq yo\u2018q"},
    profile: {kicker:"O\u2018QUV PROFILINGIZ", title:"Yo\u2018nalishingizni belgilang.", subtitle:"O\u2018z baholashingiz \u2014 IELTS bahosi emas.", ieltsGoal:"IELTS MAQSADINGIZ", yourName:"Ismingiz", targetBand:"Maqsad ball", englishLevel:"Ingliz darajangiz", examDate:"Imtihon sanasi", dailyStudy:"Kunlik o\u2018qish vaqti", saveProfile:"Profilni saqlash \u2192", profileSaved:"Profil saqlandi.", welcomeBack2:"Xush kelibsiz, {name}.", progressStarts:"Taraqqiyotingiz shu yerdan boshlanadi", completePractice:"Birinchi natija uchun mashqni tugating."},
    settings: {kicker:"SOZLAMALAR", title:"Qulay qiling.", subtitle:"Rang mavzusini tanlang va ma\u2019lumotlarni boshqaring.", colourTheme:"Rang mavzusi", light:"Yorug\u2018 \u00b7 oq va marjon", dark:"To\u2018q \u00b7 grafit", aiScoring:"AI baholash", aiConfigured:"Serverda sozlangan", aiNotConfigured:"Sozlanmagan. Serverda OPENAI_API_KEY o\u2018rnating.", clearData:"Ma\u2019lumotlarni tozalash", clearDataBtn:"Profil va urinishlarni tozalash", clearDataConfirm:"Profil, qoralamalar va urinishlar tozalansinmi?", dataCleared:"Ma\u2019lumotlar tozalandi.", connected:"Sinxronlandi \u2713", saveSync:"Saqlash va sinxron \u2197", accountConnected:"Hisob ulangan", signedInAs:"{email} sifatida kirdingiz. Taraqqiyot server bilan sinxronlanadi.", signOut:"Chiqish", createAccount:"Hisob yaratish", signIn:"Kirish", email:"Email", password:"Parol (kamida 9 belgi)", signInSync:"Kirish va sinxron \u2192", createAccountSync:"Hisob yaratish \u2192", connecting:"Ulanish\u2026", accountConnected2:"Hisob ulandi va taraqqiyot sinxronlandi.", localPractice:"Hisobsiz ham brauzerda mashq qilish mumkin.", aiHelpTitle:"AI fikrini yoqish", aiHelpText:"To\u2018liq AI uchun shaxsiy kalit yozing yoki serverda OPENAI_API_KEY o\u2018rnating.", setupSteps:"OPENAI_API_KEY=your-key", setupHint:"PowerShell: $env:OPENAI_API_KEY o\u2018rnating.", notConfiguredModal:"AI speaking yoqilmagan", notConfiguredText:"Yozuv ishlaydi, lekin ball yaratilmaydi.", setApiKey:"OPENAI_API_KEY o\u2018rnating.", uploadOnly:"Audio faqat baho so\u2018raganingizda yuboriladi."},
    common: {save:"Saqlash", cancel:"Bekor qilish", close:"Yopish", back:"Orqaga", next:"Keyingi", previous:"Oldingi", submit:"Yuborish", finish:"Tugatish", skip:"O\u2018tkazib yuborish", or:"yoki", minutes:"daq", word:"so\u2018z", words:"so\u2018z", question:"Savol", section:"Bo\u2018lim", part:"Qism", free:"BEPUL", original:"ORIGINAL", estimate:"Taxminiy", unofficial:"Norasmiy", official:"Rasmiy", yes:"Ha", no:"Yo\u2018q", ok:"OK", loading:"Yuklanmoqda\u2026", error:"Xato", success:"Muvaffaqiyat", tryAgain:"Yana urinish"}
}
};
var EXTRA = {
  en: {home: {
    practiceSkills:"Practice by skill",
    sessionTitle:"Your 20-minute session",
    stepOneSub:"A timed mock or a writing prompt",
    stepTwoSub:"Understand why, not just what",
    stepThree:"Save your result",
    stepThreeSub:"Track your band over time",
    progressStarts:"Your progress starts here",
    completePractice:"Complete a practice to see your first result.",
    start:"Start",
    open:"Open"
  }},
  ru: {home: {
    practiceSkills:"Практика по навыкам",
    sessionTitle:"Ваша сессия на 20 минут",
    stepOneSub:"Тест на время или задание по письму",
    stepTwoSub:"Поймите почему, а не только что",
    stepThree:"Сохраните результат",
    stepThreeSub:"Следите за своим баллом",
    progressStarts:"Ваш прогресс начинается здесь",
    completePractice:"Пройдите практику, чтобы увидеть первый результат.",
    start:"Начать",
    open:"Открыть"
  }},
  uz: {home: {practiceSkills:"Ko\u2018nikma bo\u2018yicha mashq", sessionTitle:"20 daqiqalik sessiyangiz", stepOneSub:"Vaqtli mock yoki writing topshirig\u2018i", stepTwoSub:"Nima uchunligini tushuning", stepThree:"Natijani saqlash", stepThreeSub:"Ballni vaqt davomida kuzating", progressStarts:"Taraqqiyotingiz shu yerdan boshlanadi", completePractice:"Birinchi natija uchun mashqni tugating.", start:"Boshlash", open:"Ochish"}}
};
Object.keys(EXTRA).forEach(function(lang){
  Object.keys(EXTRA[lang]).forEach(function(group){
    TR[lang][group] = Object.assign(TR[lang][group] || {}, EXTRA[lang][group]);
  });
});
var EXTRA2={
  en:{nav:{more:"MORE",profile:"Profile"},homeV2:{
    firstWinKicker:"START IN 60 SECONDS",firstWinTitle:"Your first band, one step away.",firstWinSub:"No account needed. Pick a goal, take a short diagnostic, see where you stand.",
    step1:"Set your target band",step1Sub:"Takes 10 seconds in Profile",step2:"Take a timed mini-mock",step2Sub:"One section, clear explanations",step3:"Get your first estimate",step3Sub:"Honest practice band + next step",
    firstCta:"Start your first mock →",gapTitle:"Distance to your target",gapFrom:"Latest practice",gapTarget:"Target",gapNone:"Take one mock to see your gap",gapClosed:"You reached your target band",
    resumeCta:"Resume saved mock →",dueCta:"Review {n} due words →",weakCta:"Practise {skill} →",continueCta:"Continue practice →",nextStep:"RECOMMENDED NEXT STEP",todayNote:"A focused 20-minute session moves your band forward."
  }},
  ru:{nav:{more:"ДОПОЛНИТЕЛЬНО",profile:"Профиль"},homeV2:{
    firstWinKicker:"СТАРТ ЗА 60 СЕКУНД",firstWinTitle:"Первый балл — в одном шаге.",firstWinSub:"Без аккаунта: задайте цель, пройдите короткую диагностику и увидьте результат.",
    step1:"Укажите целевой банд",step1Sub:"10 секунд в Профиле",step2:"Пройдите короткий тест",step2Sub:"Один раздел и разбор ответов",step3:"Получите первую оценку",step3Sub:"Честный балл и следующий шаг",
    firstCta:"Начать первый тест →",gapTitle:"До целевого банда",gapFrom:"Последняя практика",gapTarget:"Цель",gapNone:"Пройдите один тест, чтобы увидеть разрыв",gapClosed:"Вы достигли целевого банда",
    resumeCta:"Продолжить тест →",dueCta:"Повторить {n} слов →",weakCta:"Практика: {skill} →",continueCta:"Продолжить практику →",nextStep:"РЕКОМЕНДУЕМЫЙ ШАГ",todayNote:"Одна сосредоточенная сессия на 20 минут двигает балл вперёд."
  }},
  uz:{nav:{more:"QO‘SHIMCHA",profile:"Profil"},mocks:{q:"Savol"},homeV2:{
    firstWinKicker:"60 SONIYADA BOSHLANG",firstWinTitle:"Birinchi ballingiz bir qadam uzoqda.",firstWinSub:"Hisob shart emas: maqsad belgilang, qisqa diagnostika olib, natijani ko‘ring.",
    step1:"Maqsad ballini belgilang",step1Sub:"Profil da 10 soniya",step2:"Qisqa mock yarating",step2Sub:"Bitta bo‘lim va tushuntirishlar",step3:"Birinchi bahoni oling",step3Sub:"Halol baho va keyingi qadam",
    firstCta:"Birinchi mockni boshlash →",gapTitle:"Maqsadgacha masofa",gapFrom:"So‘nggi natija",gapTarget:"Maqsad",gapNone:"Masofani ko‘rish uchun bitta mock qiling",gapClosed:"Maqsad balliga erishdingiz",
    resumeCta:"Saqlangan mockni davom ettirish →",dueCta:"{n} ta so‘zni takrorlash →",weakCta:"{skill} mashqi →",continueCta:"Mashqni davom ettirish →",nextStep:"TAVSIYA ETILGAN QADAM",todayNote:"20 daqiqalik mashq ballingizni oldinga suradi."
  }}
};
Object.keys(EXTRA2).forEach(function(lang){Object.keys(EXTRA2[lang]).forEach(function(g){TR[lang][g]=Object.assign(TR[lang][g]||{},EXTRA2[lang][g]);});});
var EXTRA3={"en":{"status":{"localOnly":"Local only","synced":"Synced","localTip":"Stored in this browser only · last saved","cloudTip":"Synced to your account · last saved","savedAt":"Last saved","notYet":"not yet","export":"Export JSON","import":"Import JSON","exportDone":"Backup downloaded.","importDone":"Backup restored.","importBad":"Invalid Alioth backup file.","backupNote":"Local data stays in this browser only — export a backup before clearing browser storage.","cloudNote":"Your progress is stored on your account and synced across devices.","localChip":"Local storage · this browser","localAccChip":"Local account · this browser","cloudChip":"Cloud sync · connected","leaveMock":"Leave this mock? Unsubmitted answers may be lost."},"chrome":{"breadcrumb":"Your IELTS practice space","yourProfile":"Your profile","setGoal":"Set your IELTS goal","targetBand":"Target band","profileShort":"Profile","verified":"Verified account"},"settingsV2":{"accountsServer":"Accounts server","accountsText":"When the Alioth server is reachable, sign-ups and results sync across devices. Paste your deployed API URL below, or leave it empty for local-only use.","serverUrl":"API server URL","saveUrl":"Save server URL","useLocal":"Use local only","usingApi":"Using API","usingLocal":"Local-only mode. Sign in when a server is available to sync across devices.","yourData":"Your data","colourTheme":"Colour theme","light":"Light","dark":"Dark","accent":"Accent colour","language":"Language","aiScoring":"AI scoring (optional)","aiConfigured":"Configured on server","aiText":"The built-in checker works offline. For full AI feedback, add a personal OpenAI key (stored only in this browser) or set OPENAI_API_KEY on the server.","apiKey":"Personal OpenAI API key","saveKey":"Save key","removeKey":"Remove key","keySaved":"AI key saved in this browser.","keyRemoved":"AI key removed.","clearData":"Clear local data","clearBtn":"Clear this browser's profile and attempts","clearConfirm":"Clear this browser's profile, drafts and attempts? Export a backup first if you need them."},"accountV2":{"connected":"Account connected","cloudBody":"Signed in as","cloudNote":"Your progress is synced with this server.","localTitle":"Local account","localBody":"This account exists only in this browser. Sign in to the Alioth server for cross-device sync — your results stay saved here either way.","saveTitle":"Save & sync your progress","saveLead":"Your practice is saved locally right away. Sign in when the Alioth server is reachable to sync across devices.","signIn":"Sign in","createAcc":"Create account","email":"Email","password":"Password (min 9 characters)","signInSync":"Sign in & sync →","createSync":"Create account & sync →","signOut":"Sign out","localRemains":"Local-only practice remains available without an account."},"profileV2":{"yourIeltsGoal":"YOUR IELTS GOAL","name":"Your name","nameHint":"Shown on your dashboard and personal plan.","target":"Target band","targetHint":"Sets your goal and study plan direction.","level":"Current level","levelHint":"Where you are starting from.","chooseLevel":"Choose your level","examDate":"Exam date","dateOpt":"Optional — we count down to your exam.","dateToday":"Exam is today — good luck!","dateDays":"{n} days left until your exam.","daily":"Daily study time","dailyHint":"≈ {h} hours per week","save":"Save profile →","saveNote":"You can change these anytime.","saved":"Profile saved.","atAGlance":"AT A GLANCE","snapshot":"Your profile in numbers","daysLeft":"Days until exam","perWeek":"Study per week","snapshotNote":"These details shape your daily plan and mock-test recommendations.","account":"ACCOUNT","backup":"Backup & sync"},"ui":{"micDenied":"Microphone unavailable. Check browser permissions.","micUnsupported":"Recording is not supported in this browser.","recFailed":"Recording failed. Please try again.","wordAdded":"Saved.","noWords":"No words yet. Add your first word.","startMock":"Start mock →","answerSaved":"Answers saved automatically."}},"ru":{"status":{"localOnly":"Только локально","synced":"Синхронизировано","localTip":"Хранится только в этом браузере · последнее сохранение","cloudTip":"Синхронизировано с аккаунтом · последнее сохранение","savedAt":"Последнее сохранение","notYet":"ещё не сохранялось","export":"Экспорт JSON","import":"Импорт JSON","exportDone":"Резервная копия скачана.","importDone":"Резервная копия восстановлена.","importBad":"Неверный файл резервной копии Alioth.","backupNote":"Данные хранятся только в этом браузере — перед очисткой сделайте резервную копию.","cloudNote":"Прогресс хранится в аккаунте и синхронизируется между устройствами.","localChip":"Локальное хранилище · этот браузер","localAccChip":"Локальный аккаунт · этот браузер","cloudChip":"Облачная синхронизация · подключено","leaveMock":"Выйти из теста? Незавершённые ответы могут потеряться."},"chrome":{"breadcrumb":"Ваше пространство подготовки к IELTS","yourProfile":"Ваш профиль","setGoal":"Укажите цель IELTS","targetBand":"Целевой банд","profileShort":"Профиль","verified":"Подтверждённый аккаунт"},"settingsV2":{"accountsServer":"Сервер аккаунтов","accountsText":"Когда сервер Alioth доступен, аккаунты и результаты синхронизируются между устройствами. Укажите адрес API или оставьте пустым для локального режима.","serverUrl":"Адрес API-сервера","saveUrl":"Сохранить адрес","useLocal":"Только локально","usingApi":"Используется API","usingLocal":"Локальный режим. При доступном сервере войдите для синхронизации.","yourData":"Ваши данные","colourTheme":"Цветовая тема","light":"Светлая","dark":"Тёмная","accent":"Акцентный цвет","language":"Язык","aiScoring":"AI-оценка (необязательно)","aiConfigured":"Настроено на сервере","aiText":"Встроенная проверка работает офлайн. Для полной AI-оценки добавьте личный ключ OpenAI (только в этом браузере) или задайте OPENAI_API_KEY на сервере.","apiKey":"Личный ключ OpenAI","saveKey":"Сохранить ключ","removeKey":"Удалить ключ","keySaved":"Ключ сохранён в этом браузере.","keyRemoved":"Ключ удалён.","clearData":"Очистить локальные данные","clearBtn":"Очистить профиль и попытки этого браузера","clearConfirm":"Очистить профиль, черновики и попытки? Сначала экспортируйте резервную копию."},"accountV2":{"connected":"Аккаунт подключён","cloudBody":"Вы вошли как","cloudNote":"Прогресс синхронизируется с этим сервером.","localTitle":"Локальный аккаунт","localBody":"Этот аккаунт существует только в этом браузере. Для синхронизации войдите на сервер Alioth — результаты всё равно сохраняются здесь.","saveTitle":"Сохранить и синхронизировать","saveLead":"Практика сразу сохраняется локально. Когда доступен сервер Alioth, войдите для синхронизации между устройствами.","signIn":"Войти","createAcc":"Создать аккаунт","email":"Email","password":"Пароль (мин. 9 символов)","signInSync":"Войти и синхронизировать →","createSync":"Создать аккаунт и синхронизировать →","signOut":"Выйти","localRemains":"Локальная практика доступна и без аккаунта."},"profileV2":{"yourIeltsGoal":"ВАША ЦЕЛЬ IELTS","name":"Ваше имя","nameHint":"Показывается на главной и в персональном плане.","target":"Целевой банд","targetHint":"Задаёт цель и направление плана.","level":"Текущий уровень","levelHint":"С какого уровня вы начинаете.","chooseLevel":"Выберите уровень","examDate":"Дата экзамена","dateOpt":"Необязательно — посчитаем дни до экзамена.","dateToday":"Экзамен сегодня — удачи!","dateDays":"До экзамена {n} дн.","daily":"Время в день","dailyHint":"≈ {h} часов в неделю","save":"Сохранить профиль →","saveNote":"Можно изменить в любое время.","saved":"Профиль сохранён.","atAGlance":"КОРОТКО О ВАС","snapshot":"Ваш профиль в цифрах","daysLeft":"Дней до экзамена","perWeek":"Занятий в неделю","snapshotNote":"Эти данные используются в ежедневном плане и подборе мок-тестов.","account":"АККАУНТ","backup":"Резервная копия и синхронизация"},"ui":{"micDenied":"Микрофон недоступен. Проверьте разрешения браузера.","micUnsupported":"Запись не поддерживается этим браузером.","recFailed":"Не удалось записать. Попробуйте ещё раз.","wordAdded":"Сохранено.","noWords":"Пока нет слов. Добавьте первое слово.","startMock":"Начать тест →","answerSaved":"Ответы сохраняются автоматически."}},"uz":{"status":{"localOnly":"Faqat lokal","synced":"Sinxronlangan","localTip":"Faqat shu brauzerda saqlanadi · oxirgi saqlash","cloudTip":"Hisob bilan sinxron · oxirgi saqlash","savedAt":"Oxirgi saqlash","notYet":"hali saqlanmagan","export":"JSON eksport","import":"JSON import","exportDone":"Zaxira nusxasi yuklab olindi.","importDone":"Zaxira nusxasi tiklandi.","importBad":"Alioth zaxira fayli noto‘g‘ri.","backupNote":"Maʼlumotlar faqat shu brauzerda — tozalashdan oldin zaxira oling.","cloudNote":"Natijalaringiz hisobda saqlanadi va qurilmalar orasida sinxronlanadi.","localChip":"Lokal xotira · shu brauzer","localAccChip":"Lokal hisob · shu brauzer","cloudChip":"Bulutli sinxron · ulangan","leaveMock":"Testdan chiqishni xohlaysizmi? Yuborilmagan javoblar yo‘qolishi mumkin."},"chrome":{"breadcrumb":"IELTS mashq maydoni","yourProfile":"Profilingiz","setGoal":"IELTS maqsadini belgilang","targetBand":"Maqsad ball","profileShort":"Profil","verified":"Tasdiqlangan hisob"},"settingsV2":{"accountsServer":"Hisoblar serveri","accountsText":"Alioth serveri mavjud bo‘lsa, hisoblar va natijalar qurilmalar orasida sinxronlanadi. API manzilini kiriting yoki lokal rejim uchun bo‘sh qoldiring.","serverUrl":"API server manzili","saveUrl":"Manzilni saqlash","useLocal":"Faqat lokal","usingApi":"API ishlatilmoqda","usingLocal":"Lokal rejim. Sinxron uchun server mavjud bo‘lganda kiring.","yourData":"Maʼlumotlaringiz","colourTheme":"Rang mavzusi","light":"Yorug‘","dark":"To‘q","accent":"Aksent rangi","language":"Til","aiScoring":"AI baholash (ixtiyoriy)","aiConfigured":"Serverda sozlangan","aiText":"Ichki tekshiruv oflayn ishlaydi. To‘liq AI uchun shaxsiy OpenAI kalitini kiriting yoki serverda OPENAI_API_KEY o‘rnating.","apiKey":"Shaxsiy OpenAI kaliti","saveKey":"Kalitni saqlash","removeKey":"Kalitni o‘chirish","keySaved":"Kalit shu brauzerda saqlandi.","keyRemoved":"Kalit o‘chirildi.","clearData":"Lokal maʼlumotlarni tozalash","clearBtn":"Bu brauzerning profili va natijalarini tozalash","clearConfirm":"Profil, qoralamalar va natijalar tozalansinmi? Avval zaxira oling."},"accountV2":{"connected":"Hisob ulangan","cloudBody":"Sifatida kirdingiz","cloudNote":"Natijalar ushbu server bilan sinxronlanadi.","localTitle":"Lokal hisob","localBody":"Bu hisob faqat shu brauzerda mavjud. Qurilmalararo sinxron uchun Alioth serveriga kiring.","saveTitle":"Natijani saqlash va sinxronlash","saveLead":"Mashqingiz darhol lokal saqlanadi. Server mavjud bo‘lganda kiring va qurilmalararo sinxronlang.","signIn":"Kirish","createAcc":"Hisob yaratish","email":"Email","password":"Parol (kamida 9 belgi)","signInSync":"Kirish va sinxron →","createSync":"Hisob yaratish va sinxron →","signOut":"Chiqish","localRemains":"Hisobsiz ham lokal mashq mavjud."},"profileV2":{"yourIeltsGoal":"IELTS MAQSADINGIZ","name":"Ismingiz","nameHint":"Bosh sahifa va shaxsiy rejada ko‘rsatiladi.","target":"Maqsad ball","targetHint":"Maqsad va reja yo‘nalishini belgilaydi.","level":"Joriy daraja","levelHint":"Qaysi darajadan boshlayotganingiz.","chooseLevel":"Darajangizni tanlang","examDate":"Imtihon sanasi","dateOpt":"Ixtiyoriy — imtihongacha kunlarni hisoblaymiz.","dateToday":"Imtihon bugun — omad!","dateDays":"Imtihongacha {n} kun qoldi.","daily":"Kunlik mashq vaqti","dailyHint":"≈ {h} soat haftasiga","save":"Profilni saqlash →","saveNote":"Istalgan vaqtda o‘zgartirishingiz mumkin.","saved":"Profil saqlandi.","atAGlance":"QISQACHA","snapshot":"Profil raqamlarda","daysLeft":"Imtihongacha kun","perWeek":"Haftalik mashq","snapshotNote":"Bu maʼlumotlar kunlik reja va mock tavsiyalarida ishlatiladi.","account":"HISOB","backup":"Zaxira va sinxron"},"ui":{"micDenied":"Mikrofon mavjud emas. Brauzer ruxsatlarini tekshiring.","micUnsupported":"Yozib olish bu brauzerda qo‘llab-quvvatlanmaydi.","recFailed":"Yozib olish muvaffaqiyatsiz. Qayta urining.","wordAdded":"Saqlandi.","noWords":"Hozircha so‘z yo‘q. Birinchi so‘zni qo‘shing.","startMock":"Mockni boshlash →","answerSaved":"Javoblar avtomatik saqlanadi."}}};
Object.keys(EXTRA3).forEach(function(lang){Object.keys(EXTRA3[lang]).forEach(function(g){TR[lang][g]=Object.assign(TR[lang][g]||{},EXTRA3[lang][g]);});});
var EXTRA4={"en":{"data":{"title":"Data & backup","status":"Storage status","account":"Account & sign in","reset":"Reset / clear local data","resetConfirm":"Clear this browser's profile, drafts, attempts and vocabulary? Export a backup first."},"guard":{"writing":"Leave the Writing editor? Your draft is saved locally, but the timer will stop.","speaking":"Leave while a Speaking recording is in progress? The recording will be discarded."},"misc":{"footer":"Alioth (@alioth by selvaro) · Original IELTS-style practice","listen":"Listen to word","dueNow":"due now","newWord":"new","days":"d","day":"Day","min":"min","total":"total","provenanceDet":"Deterministic key-based estimate · not an official IELTS score","provenanceAi":"AI estimate · unofficial, never an official IELTS score","sampleCompare":"Band 6 vs Band 7 — sample comparison","sampleCompareNote":"Illustrative phrasing only, not a model answer to this exact prompt.","sample6":"Band 6: 'Many people think technology is good because it helps people a lot in daily life.' (clear but general)","sample7":"Band 7: 'While digital tools save time in routine tasks, over-reliance can erode face-to-face communication.' (extended, precise, balanced)","backLibrary":"← Mock library","reviewLead":"Review your answers and use the explanations to choose what to practise next."}},"ru":{"data":{"title":"Данные и резервная копия","status":"Статус хранения","account":"Аккаунт и вход","reset":"Сбросить / очистить данные","resetConfirm":"Очистить профиль, черновики, попытки и словарь этого браузера? Сначала экспортируйте копию."},"guard":{"writing":"Выйти из редактора Writing? Черновик сохранён локально, но таймер остановится.","speaking":"Выйти во время записи Speaking? Запись будет удалена."},"misc":{"footer":"Alioth (@alioth by selvaro) · Оригинальная практика в стиле IELTS","listen":"Прослушать слово","dueNow":"повторить","newWord":"новое","days":"д","day":"День","min":"мин","total":"итого","provenanceDet":"Детерминированная оценка по ключам · не официальный балл IELTS","provenanceAi":"AI-оценка · неофициальная, не является официальным баллом IELTS","sampleCompare":"Band 6 vs Band 7 — сравнение образцов","sampleCompareNote":"Иллюстративные формулировки, не образец ответа на это задание.","sample6":"Band 6: «Многие считают технологию полезной, потому что она очень помогает в жизни» (ясно, но обще)","sample7":"Band 7: «Хотя цифровые инструменты экономят время в рутинных задачах, чрезмерная зависимость может ослабить живое общение» (развито, точно, сбалансировано)","backLibrary":"← Библиотека тестов","reviewLead":"Проверьте ответы и используйте объяснения, чтобы выбрать, что практиковать дальше."}},"uz":{"data":{"title":"Maʼlumot va zaxira","status":"Saqlash holati","account":"Hisob va kirish","reset":"Tozalash / qayta boshlash","resetConfirm":"Bu brauzerning profili, qoralamalari, natijalari va lugʼati tozalansinmi? Avval zaxira oling."},"guard":{"writing":"Writing muharriridan chiqishni xohlaysizmi? Qoralama lokal saqlanadi, lekin taymer to‘xtaydi.","speaking":"Speaking yozuvi davomida chiqishni xohlaysizmi? Yozuv o‘chiriladi."},"misc":{"footer":"Alioth (@alioth by selvaro) · Original IELTS uslubidagi mashq","listen":"So‘zni tinglash","dueNow":"takrorlash","newWord":"yangi","days":"к","day":"Kun","min":"daq","total":"jami","provenanceDet":"Kalit asosidagi taxminiy baho · rasmiy IELTS balli emas","provenanceAi":"AI taxmini · norasmiy, rasmiy IELTS balli emas","sampleCompare":"Band 6 vs Band 7 — namuna taqqoslash","sampleCompareNote":"Faqat namunali iboralar, ushbu topshiriqqa tayyor javob emas.","sample6":"Band 6: «Ko‘pchilik texnologiyani foydali deb hisoblaydi, chunki u kundalik hayotda yordam beradi» (aniq, lekin umumiy)","sample7":"Band 7: «Raqamli vositalar kundalik ishlarda vaqtni tejasa-da, ularga haddan tashqari tayanish yuzma-yuz muloqotni zaiflashtirishi mumkin» (kengaytirilgan, aniq, muvozanatli)","backLibrary":"← Mock kutubxonasi","reviewLead":"Javoblaringizni tekshiring va tushuntirishlar asosida keyingi mashqni tanlang."}}};
Object.keys(EXTRA4).forEach(function(lang){Object.keys(EXTRA4[lang]).forEach(function(g){TR[lang][g]=Object.assign(TR[lang][g]||{},EXTRA4[lang][g]);});});
var EXTRA5={"en":{"oauth":{"continueGoogle":"Continue with Google","continueApple":"Continue with Apple","or":"or","signingIn":"Connecting…","welcome":"Signed in with {provider} ✓","failed":"Could not sign in with {provider}. Check the provider configuration.","notConfigured":"Google and Apple sign-in need public Client IDs. Add them in Settings → Sign-in providers.","setupTitle":"Sign-in providers (OAuth)","setupText":"Enter the public Client ID from Google Cloud Console and the Services ID from your Apple Developer account. Your account and progress then sync across devices via the Alioth server.","googleId":"Google Client ID","appleId":"Apple Services ID","save":"Save provider IDs","clear":"Remove provider IDs","saved":"Provider IDs saved.","cleared":"Provider IDs removed.","hint":"Google: Authorized JavaScript origin https://selavroco.github.io · Apple: Return URL https://selavroco.github.io/alioth/","googleLabel":"Google","appleLabel":"Apple"}},"ru":{"oauth":{"continueGoogle":"Продолжить через Google","continueApple":"Продолжить через Apple","or":"или","signingIn":"Подключаемся…","welcome":"Вход через {provider} выполнен ✓","failed":"Не удалось войти через {provider}. Проверьте настройки входа.","notConfigured":"Для входа через Google и Apple нужны публичные Client ID. Добавьте их в Настройки → Вход через провайдеров.","setupTitle":"Вход через провайдеров (OAuth)","setupText":"Укажите публичный Client ID из Google Cloud Console и Services ID из Apple Developer. После этого аккаунт и прогресс синхронизируются через сервер Alioth.","googleId":"Google Client ID","appleId":"Apple Services ID","save":"Сохранить ID провайдеров","clear":"Удалить ID провайдеров","saved":"ID провайдеров сохранены.","cleared":"ID провайдеров удалены.","hint":"Google: разрешённый источник https://selavroco.github.io · Apple: Return URL https://selavroco.github.io/alioth/","googleLabel":"Google","appleLabel":"Apple"}},"uz":{"oauth":{"continueGoogle":"Google bilan davom etish","continueApple":"Apple bilan davom etish","or":"yoki","signingIn":"Ulanmoqda…","welcome":"{provider} orqali kirildi ✓","failed":"{provider} orqali kirish muvaffaqiyatsiz. Sozlamalarni tekshiring.","notConfigured":"Google va Apple kirishi uchun ommaviy Client ID kerak. Sozlamalar → Kirish provayderlariga kiriting.","setupTitle":"Kirish provayderlari (OAuth)","setupText":"Google Cloud Console dan ommaviy Client ID va Apple Developer dan Services ID kiriting. Hisob va natijalar Alioth serveri orqali sinxronlanadi.","googleId":"Google Client ID","appleId":"Apple Services ID","save":"Provayder ID larini saqlash","clear":"ID larni o‘chirish","saved":"Provayder ID lari saqlandi.","cleared":"Provayder ID lari o‘chirildi.","hint":"Google: ruxsat etilgan origin https://selavroco.github.io · Apple: Return URL https://selavroco.github.io/alioth/","googleLabel":"Google","appleLabel":"Apple"}}};
Object.keys(EXTRA5).forEach(function(lang){Object.keys(EXTRA5[lang]).forEach(function(g){TR[lang][g]=Object.assign(TR[lang][g]||{},EXTRA5[lang][g]);});});
var EXTRA6={"en":{"hub":{"fullMocks":"full mocks","prompts":"prompts","cueCards":"cue cards","promptsDesc":"Task 1 & Task 2 · timed editor","speakingDesc":"Part 1 interview, Part 2 cue cards and Part 3 follow-ups.","writingTitle":"Writing studio","writingDesc":"Timed Task 1/2 editor, word counter and criteria feedback.","speakingTitle":"Speaking room","openStudio":"Open studio →","openRoom":"Open room →","examMode":"Exam mode · one playback","reviewMode":"Review mode · transcript & replay","replaySection":"▶ Replay Section","again":"Again","hard":"Hard","good":"Good","easy":"Easy","studyPlan":"Study plan","total":"total","day":"Day"}},"ru":{"hub":{"fullMocks":"полных тестов","prompts":"заданий","cueCards":"карточек","promptsDesc":"Задание 1 и 2 · редактор на время","speakingDesc":"Часть 1, карточки Части 2 и вопросы Части 3.","writingTitle":"Мастер письма","writingDesc":"Редактор Задания 1/2 на время, счётчик слов и разбор по критериям.","speakingTitle":"Комната говорения","openStudio":"Открыть мастерскую →","openRoom":"Открыть комнату →","examMode":"Режим экзамена · один проигрыш","reviewMode":"Режим разбора · транскрипт и повтор","replaySection":"▶ Повторить раздел","again":"Снова","hard":"Трудно","good":"Хорошо","easy":"Легко","studyPlan":"План занятий","total":"итого","day":"День"}},"uz":{"hub":{"fullMocks":"to‘liq mock","prompts":"topshiriq","cueCards":"kartochka","promptsDesc":"Task 1 va 2 · vaqtli muharrir","speakingDesc":"1-qism, 2-qism kartochkalari va 3-qism savollari.","writingTitle":"Writing studiya","writingDesc":"Vaqtli Task 1/2 muharriri, so‘z hisoblagich va mezonlar bo‘yicha fikr.","speakingTitle":"Speaking xona","openStudio":"Studiyani ochish →","openRoom":"Xonani ochish →","examMode":"Imtihon rejimi · bir marta tinglash","reviewMode":"Tahlil rejimi · transkript va qayta tinglash","replaySection":"▶ Bo‘limni qayta tinglash","again":"Yana","hard":"Qiyin","good":"Yaxshi","easy":"Oson","studyPlan":"O‘quv rejasi","total":"jami","day":"Kun"}}};
Object.keys(EXTRA6).forEach(function(lang){Object.keys(EXTRA6[lang]).forEach(function(g){TR[lang][g]=Object.assign(TR[lang][g]||{},EXTRA6[lang][g]);});});
var EXTRA7={"en":{"syncUI":{"syncing":"Saving…","synced":"Synced","local":"Local only","offline":"Offline · saved locally","conflict":"Sync conflict","error":"Sync error","keepLocal":"Keep this device","useServer":"Use server version","conflictText":"This device and the server both changed since the last sync. Choose which copy to keep — attempts from both are merged either way.","diag":"Download diagnostics"}},"ru":{"syncUI":{"syncing":"Сохраняем…","synced":"Синхронизировано","local":"Только локально","offline":"Офлайн · сохранено локально","conflict":"Конфликт синхронизации","error":"Ошибка синхронизации","keepLocal":"Оставить этот прибор","useServer":"Взять серверную версию","conflictText":"Это устройство и сервер менялись с последней синхронизации. Выберите копию — попытки с обоих устройств всё равно объединятся.","diag":"Скачать диагностику"}},"uz":{"syncUI":{"syncing":"Saqlanmoqda…","synced":"Sinxronlangan","local":"Faqat lokal","offline":"Oflayn · lokal saqlandi","conflict":"Sinxron ziddiyati","error":"Sinxron xatosi","keepLocal":"Shu qurilmani qoldirish","useServer":"Server versiyasini olish","conflictText":"Bu qurilma va server oxirgi sinxrondan beri o‘zgardi. Qaysi nusxani saqlashni tanlang — urinishlar baribir birlashadi.","diag":"Diagnostikani yuklash"}}};
Object.keys(EXTRA7).forEach(function(lang){Object.keys(EXTRA7[lang]).forEach(function(g){TR[lang][g]=Object.assign(TR[lang][g]||{},EXTRA7[lang][g]);});});
var BUILD_ID="2027.01.02-3";
var EXTRA8={"en":{"mvp":{"preliminary":"Preliminary estimate","preliminaryShort":"Preliminary","vsPrevious":"vs previous"}},"ru":{"mvp":{"preliminary":"Предварительная оценка","preliminaryShort":"Предварительно","vsPrevious":"к предыдущей"}},"uz":{"mvp":{"preliminary":"Dastlabki baho","preliminaryShort":"Dastlabki","vsPrevious":"oldingisiga nisbatan"}}};
Object.keys(EXTRA8).forEach(function(lang){Object.keys(EXTRA8[lang]).forEach(function(g){TR[lang][g]=Object.assign(TR[lang][g]||{},EXTRA8[lang][g]);});});
var CURRENT_LANG = localStorage.getItem('fp.lang') || 'en';
function t(path, vars){
  var parts = path.split('.');
  function look(lang){ var o = TR[lang]; for(var i=0;i<parts.length;i++){ if(!o || o[parts[i]]===undefined) return undefined; o = o[parts[i]]; } return o; }
  var obj = look(CURRENT_LANG);
  if(typeof obj !== 'string') obj = look('en');
  if(typeof obj !== 'string') return path;
  if(vars){ for(var k in vars) obj = obj.replace(new RegExp('\\{'+k+'\\}','g'), vars[k]); }
  return obj;
}
function tr(path,vars){return t(path,vars);}
function setLang(lang){ CURRENT_LANG = lang; localStorage.setItem('fp.lang', lang); render(); }
function applyLangToNodes(){
  document.querySelectorAll('[data-i18n]').forEach(function(el){
    var val = t(el.dataset.i18n); if(!val) return;
    var label = null;
    for(var i=0;i<el.children.length;i++){
      var c = el.children[i];
      if(c.tagName === 'SPAN' && !c.classList.contains('nav-icon') && !c.classList.contains('nav-count')){ label = c; break; }
    }
    if(label){ label.textContent = val; } else { el.innerHTML = val; }
  });
}
var C=window.FP_CONTENT||{},tests=C.tests||[],app=document.getElementById("view"),root=document.getElementById("modalRoot"),KEY="fluentpath.local.v3";
function fresh(){return {mockDrafts:{},mistakes:[],profile:null,settings:{theme:"light",accent:"sage",dailyGoal:20,reminders:false,reminderTime:"19:00"},attempts:[],drafts:{},vocab:[],plan:{target:"",date:"",days:[]},memo:{}};}
function fnv1a(str){var h=0x811c9dc5;for(var i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,0x01000193)>>>0;}return ("0000000"+h.toString(16)).slice(-8);}
function stateChecksum(obj){var c=JSON.parse(JSON.stringify(obj||{}));if(c.meta)delete c.meta.checksum;return fnv1a(JSON.stringify(c));}
function validState(x){return !!(x&&typeof x==="object"&&Array.isArray(x.attempts));}
function parseStored(raw){
  if(!raw)return null;
  var x=JSON.parse(raw);
  if(!validState(x))return null;
  if(x.meta&&x.meta.checksum&&x.meta.checksum!==stateChecksum(x))return null;
  return x;
}
function ensureMeta(){
  S.meta=S.meta||{};
  S.meta.schemaVersion=4;
  if(!S.meta.deviceId){try{S.meta.deviceId=localStorage.getItem('fp.deviceId')||("d_"+fnv1a(String(Date.now())+Math.random()));localStorage.setItem('fp.deviceId',S.meta.deviceId);}catch(e){S.meta.deviceId="d_local";}}
  if(typeof S.meta.rev!=="number")S.meta.rev=0;
}
function withDefaults(x){
  x=x||fresh();
  x.settings=Object.assign({theme:"light",accent:"coral",dailyGoal:20,reminders:false,reminderTime:"19:00"},x.settings||{});
  x.attempts=Array.isArray(x.attempts)?x.attempts:[];
  x.drafts=x.drafts||{};x.mockDrafts=x.mockDrafts||{};x.mistakes=Array.isArray(x.mistakes)?x.mistakes:[];
  x.vocab=Array.isArray(x.vocab)?x.vocab:[];x.plan=x.plan||{target:"",date:"",days:[]};x.memo=x.memo||{};
  x.meta=Object.assign({schemaVersion:4,rev:0,updatedAt:null,deviceId:""},x.meta||{});
  return x;
}
function load(){
  try{
    var x=parseStored(localStorage.getItem(KEY));
    if(!x){
      var o=null;try{o=JSON.parse(localStorage.getItem("fluentpath.local.v2")||"null");}catch(e){}
      if(o&&validState(o)){x=fresh();x.profile=o.profile||null;x.attempts=(o.attempts||[]).filter(function(a){return a.skill&&a.estimatedBand;});}
    }
    if(!x){
      x=parseStored(localStorage.getItem('fp.state.bak1'))||parseStored(localStorage.getItem('fp.state.bak2'));
      if(x)setTimeout(function(){try{toast(L("Restored from backup copy.","Восстановлено из резервной копии.","Zaxira nusxadan tiklandi."));}catch(e){}},1200);
    }
    return withDefaults(x||fresh());
  }catch(e){return withDefaults(fresh());}
}

var listenPrep={active:false,sec:0,timer:null},examSheet="questions";
var S=load(),page="home",run=null,server=false,csrf="",account="",admin=false,ai=false,wp=null,wf="task1",wq="",wcat="All",ci=0,mode="cue",fullStep=0,cq="",ccat="All",rec=null,stream=null,parts=[],blob=null,blobUrl="",recSec=0,lastTranscript="",recog=null,examTick,recTick,writeInt=null,writeLeft=0,authKind="login",mockFilter="All",game=null,gameTick=null,pricingTick=null,planLoadTick=null,saleTick=null,pendingPhoto=null,audioSeqN=0,audioMidTimer=null,audioPreTimer=null;
function nextInterval(level){ var levels=[1,3,7,14,30]; return levels[Math.min(level,levels.length-1)]||1; }
function reviewWord(id,grade){
  var w=S.vocab.find(function(x){return x.id===id;});if(!w)return;
  var now=Date.now();w.ease=Number(w.ease)||2.2;w.interval=Number(w.interval)||0;w.reviews=(Number(w.reviews)||0)+1;
  if(grade===0){w.level=0;w.ease=Math.max(1.3,w.ease-0.2);w.interval=0.006;}
  else if(grade===1){w.level=Math.max(0,w.level);w.ease=Math.max(1.3,w.ease-0.1);w.interval=Math.max(1,w.interval||1);}
  else if(grade===2){w.level=Math.min(5,w.level+1);w.interval=Math.max(1,Math.round((w.interval||1)*w.ease));}
  else{w.level=Math.min(5,w.level+2);w.ease=Math.min(3.0,w.ease+0.15);w.interval=Math.max(3,Math.round((w.interval||2)*w.ease*1.3));}
  w.nextReview=now+w.interval*86400000;w.lastReview=now;save();
}
function esc(v){return String(v==null?"":v).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function wc(v){return String(v||"").trim()?String(v).trim().split(/\s+/).length:0;}
function localeTag(){return CURRENT_LANG==='ru'?'ru-RU':CURRENT_LANG==='uz'?'uz-UZ':'en-GB';}
function date(v){
  var d=new Date(v||Date.now());
  if(CURRENT_LANG==="uz"){var mn=["yan","fev","mar","apr","may","iyn","iyl","avg","sen","okt","noy","dek"];return d.getDate()+" "+mn[d.getMonth()]+" "+d.getFullYear();}
  return new Intl.DateTimeFormat(localeTag(),{month:"short",day:"numeric"}).format(d);
}
function fmtToday(){
  var d=new Date();
  if(CURRENT_LANG==="uz"){
    var wd=["yakshanba","dushanba","seshanba","chorshanba","payshanba","juma","shanba"];
    var mo=["yanvar","fevral","mart","aprel","may","iyun","iyul","avgust","sentabr","oktabr","noyabr","dekabr"];
    return wd[d.getDay()]+", "+d.getDate()+" "+mo[d.getMonth()];
  }
  return new Intl.DateTimeFormat(localeTag(),{weekday:"long",month:"long",day:"numeric"}).format(d);
}
function fmtMin(m){
  m=Math.round(Number(m)||0);
  if(m<60)return m+" "+L("min","мин","daq");
  var h=Math.floor(m/60),r=m%60;
  return h+" "+L("h","ч","soat")+(r?" "+r+" "+L("min","мин","daq"):"");
}
function fmtHours(m){var h=(Number(m||0)*7/60);return (Math.round(h*10)/10)+" "+L("h/week","ч/нед","soat/hafta");}
function clock(v){return String(Math.floor(v/60)).padStart(2,"0")+":"+String(v%60).padStart(2,"0");}
function toast(s){var x=document.getElementById("toast");x.textContent=s;x.classList.add("show");clearTimeout(toast.t);toast.t=setTimeout(function(){x.classList.remove("show");},3200);}
var saveT,essaySaveT,searchT;
var DEFAULT_PUBLIC_API="https://fluentpath-api.onrender.com";
function apiBase(){
  var b=(localStorage.getItem('fp.apiBase')||"").trim();
  if(b)return b.replace(/\/+$/,"");
  if(/\.github\.io$/i.test(location.hostname))return DEFAULT_PUBLIC_API;
  return location.protocol==="http:"||location.protocol==="https:"?"":null;
}
async function serverFetch(path,opts){
  var base=apiBase();
  if(base===null)throw new Error("offline");
  opts=opts||{};
  opts.credentials=opts.credentials||"include";
  return fetch(base+path,opts);
}
async function serverAvailable(){
  if(apiBase()===null)return false;
  try{var r=await serverFetch("/api/health");return r.ok;}catch(e){return false;}
}
var syncStatus="local-only",syncRetryT=null,serverPending=null;
function renderSyncPill(){
  var ab=document.getElementById("accountButton");if(!ab)return;
  var labels={"syncing":t('syncUI.syncing'),"synced":t('syncUI.synced'),"local-only":t('syncUI.local'),"offline":t('syncUI.offline'),"conflict":t('syncUI.conflict'),"error":t('syncUI.error')};
  var dots={"syncing":"#f59e0b","synced":"#16a34a","local-only":"#f59e0b","offline":"#ef4444","conflict":"#dc2626","error":"#dc2626"};
  ab.innerHTML='<span class="status-dot" style="background:'+(dots[syncStatus]||"#f59e0b")+'"></span>'+(labels[syncStatus]||labels["local-only"]);
  ab.title=(syncStatus==="synced"?t('status.cloudTip'):syncStatus==="local-only"?t('status.localTip'):labels[syncStatus])+" · "+t('status.savedAt')+": "+savedLabel();
  ab.dataset.sync=syncStatus;
}
function setSync(st){syncStatus=st;renderSyncPill();}
function save(){
  ensureMeta();
  try{
    S.meta.rev=(S.meta.rev||0)+1;S.meta.updatedAt=new Date().toISOString();
    delete S.meta.checksum;S.meta.checksum=stateChecksum(S);
    var raw=JSON.stringify(S);
    try{
      var cur=localStorage.getItem(KEY);
      if(cur){var b1=localStorage.getItem('fp.state.bak1');if(b1)localStorage.setItem('fp.state.bak2',b1);localStorage.setItem('fp.state.bak1',cur);}
    }catch(e){}
    localStorage.setItem(KEY,raw);
    localStorage.setItem("fp.lastSaved",S.meta.updatedAt);
    var ls=document.getElementById("lastSavedText");if(ls)ls.textContent=savedLabel();
  }catch(e){try{logError("save: "+e.message);}catch(err){}}
  if(server&&csrf){
    setSync("syncing");
    clearTimeout(saveT);
    saveT=setTimeout(function(){
      serverFetch("/api/data",{method:"PUT",headers:{"Content-Type":"application/json","X-CSRF-Token":csrf},body:JSON.stringify(S)})
        .then(function(r){if(!r.ok)throw new Error("sync");
          try{localStorage.setItem('fp.lastSyncRev',String(S.meta.rev));}catch(e){}
          setSync("synced");})
        .catch(function(){
          setSync("offline");
          clearTimeout(syncRetryT);
          syncRetryT=setTimeout(function(){if(server&&csrf)save();},30000);
        });
    },400);
  }else if(syncStatus!=="conflict"){setSync("local-only");}
}
function mergeServerState(srv){
  srv=withDefaults(srv);
  var localRev=(S.meta&&S.meta.rev)||0,srvRev=(srv.meta&&srv.meta.rev)||0;
  var lastSync=Number(localStorage.getItem('fp.lastSyncRev')||0);
  if(srvRev>lastSync&&localRev>lastSync&&srvRev!==localRev&&srv.meta&&S.meta&&srv.meta.deviceId&&S.meta.deviceId&&srv.meta.deviceId!==S.meta.deviceId){
    serverPending=srv;setSync("conflict");logError("sync conflict local rev "+localRev+" server rev "+srvRev);return false;
  }
  var byId={};
  (srv.attempts||[]).concat(S.attempts||[]).forEach(function(a){byId[a.id]=a;});
  var mergedAttempts=Object.values(byId).sort(function(a,b){return new Date(b.date||0)-new Date(a.date||0);});
  var vById={};
  (srv.vocab||[]).forEach(function(w){vById[w.id]=w;});
  (S.vocab||[]).forEach(function(w){var ex=vById[w.id];if(!ex||(w.lastReview||0)>=(ex.lastReview||0))vById[w.id]=w;});
  var mByKey={};
  (srv.mistakes||[]).concat(S.mistakes||[]).forEach(function(m){mByKey[m.testId+"|"+m.q+"|"+m.date]=m;});
  var srvNewer=srv.meta&&S.meta&&String(srv.meta.updatedAt||"")>String(S.meta.updatedAt||"");
  var keepProfile=S.profile;
  S=srv;
  S.attempts=mergedAttempts;S.vocab=Object.values(vById);S.mistakes=Object.values(mByKey).slice(0,120);
  if(!srvNewer&&keepProfile&&(keepProfile.target||keepProfile.name))S.profile=keepProfile;
  if((!S.plan||!S.plan.days||!S.plan.days.length)&&keepProfile){/* keep server plan if any */}
  withDefaults(S);ensureMeta();
  S.meta.rev=Math.max(localRev,srvRev);
  try{localStorage.setItem(KEY,JSON.stringify(S));localStorage.setItem('fp.lastSyncRev',String(S.meta.rev));}catch(e){}
  setSync("synced");
  return true;
}
function flushSave(){if(!(server&&csrf))return Promise.resolve(true);clearTimeout(saveT);return serverFetch("/api/data",{method:"PUT",headers:{"Content-Type":"application/json","X-CSRF-Token":csrf},body:JSON.stringify(S)}).then(function(r){return r.ok;}).catch(function(){return false;});}
function nav(p){if(!guardLeave())return;
  try{var rt=sessionStorage.getItem('fp.returnTo');if(rt){var rp=rt.slice(1);if(["mocks","writing","speaking","vocab","results","plan"].indexOf(rp)>=0){sessionStorage.removeItem('fp.returnTo');p=rp;}}}catch(e){}page=p;run=null;clearInterval(examTick);clearInterval(gameTick);clearInterval(writeInt);clearInterval(recTick);clearInterval(pricingTick);clearInterval(planLoadTick);clearInterval(saleTick);if(rec&&rec.state==="recording")stopRec();location.hash=p;render();}
function exportBackup(){
  var env={app:"Alioth (@alioth by selvaro)",version:2,schemaVersion:4,build:BUILD_ID,exported:new Date().toISOString(),checksum:stateChecksum(S),data:S};
  var blob=new Blob([JSON.stringify(env,null,2)],{type:"application/json"});
  var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="alioth-backup-"+new Date().toISOString().slice(0,10)+".json";a.click();setTimeout(function(){URL.revokeObjectURL(a.href);},1000);toast(t('status.exportDone'));
}
function importBackup(file){
  var r=new FileReader();r.onload=function(){try{
    var j=JSON.parse(String(r.result||"")),d=j&&j.data?j.data:j;
    if(!d||typeof d!=="object"||!Array.isArray(d.attempts))throw new Error("bad");
    if(j.checksum&&stateChecksum(d)!==j.checksum)throw new Error("checksum");
    var cur=localStorage.getItem(KEY);if(cur)localStorage.setItem('fp.state.preImport',cur);
    S=withDefaults(d);ensureMeta();
    save();render();toast(t('status.importDone'));
  }catch(e){toast(t('status.importBad'));} };r.readAsText(file);
}
function savedLabel(){var ts=localStorage.getItem("fp.lastSaved");return ts?new Intl.DateTimeFormat(undefined,{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}).format(new Date(ts)):t("status.notYet");}
function modal(t,h){root.innerHTML='<div class="modal-backdrop" data-action="close"><section class="modal"><button class="modal-x" data-action="close" aria-label="Close">×</button><p class="eyebrow">ALIOTH · BY SELVARO</p><h2>'+esc(t)+'</h2><div class="modal-body">'+h+'</div></section></div>';}
function heading(k,t,s,x){return '<div class="page-heading"><div><span class="eyebrow">'+k+'</span><h1 class="page-title">'+t+'</h1><p class="page-subtitle">'+s+'</p></div>'+(x||"")+'</div>';}
function latest(s){return S.attempts.filter(function(a){return a.skill===s&&Number.isFinite(Number(a.estimatedBand));}).sort(function(a,b){return new Date(b.date)-new Date(a.date);})[0]||null;}
function chrome(){var defName=t('chrome.yourProfile'),n=S.profile&&S.profile.name?S.profile.name:defName;(document.getElementById("sidebarName")||{}).innerHTML=esc(n)+(isVerified()?' <span class="verified-tick" title="'+esc(t('chrome.verified'))+'">\u2713</span>':"");(document.getElementById("sidebarGoal")||{}).textContent=S.profile&&S.profile.target?t('chrome.targetBand')+" "+S.profile.target:t('chrome.setGoal');var avHtml=avatarInner(S.profile||{name:defName});(document.getElementById("avatarInitial")||{}).innerHTML=avHtml;document.getElementById("topAvatar").innerHTML=avHtml;document.getElementById("topName").textContent=n===defName?t('chrome.profileShort'):n.split(" ")[0];document.getElementById("todayDate").textContent=fmtToday();var bf=document.getElementById("appBuild");if(bf)bf.textContent="Build "+BUILD_ID;document.body.classList.toggle("theme-dark",S.settings.theme==="dark");applyAccent();document.getElementById("themeToggle").innerHTML='<img class="theme-logo-img" src="logo.svg" alt="" '+(S.settings.theme==="dark"?'style="filter:invert(1)"':"")+'>';renderSyncPill();document.querySelectorAll("[data-page]").forEach(function(b){b.classList.toggle("active",b.dataset.page===page);});document.querySelectorAll(".lang-btn").forEach(function(b){b.classList.toggle("active",b.dataset.value===CURRENT_LANG);});applyLangToNodes();}
function L(en,ru,uz){return CURRENT_LANG==="uz"?(uz||ru||en):CURRENT_LANG==="ru"?ru:en;}
function greeting(n){
  var h=new Date().getHours();
  if(CURRENT_LANG==="uz"){var gu=h<12?"Xayrli tong":h<18?"Xayrli kun":"Xayrli kech";return n==="there"?gu+"!":gu+", "+n+".";}
  if(CURRENT_LANG==="ru"){
    var g=h<12?"Доброе утро":h<18?"Добрый день":"Добрый вечер";
    return n==="there"?g+"!":g+", "+n+".";
  }
  var e=h<12?"morning":h<18?"afternoon":"evening";
  return "Good "+e+(n==="there"?".":", "+n+".");
}
function timeOfDay(){var h=new Date().getHours(); return h<12?"morning":h<18?"afternoon":"evening";}
function nyCountdownText(){
  var now=new Date(), year=now.getFullYear(), target=new Date(year,11,31,23,59,59);
  if(now.getTime()>target.getTime())target=new Date(year+1,11,31,23,59,59);
  var days=Math.max(0,Math.ceil((target.getTime()-now.getTime())/86400000));
  if(days===0)return L("Happy New Year!","С Новым годом!","Yangi yil muborak!");
  return L("New Year in "+days+(days===1?" day":" days"),"До Нового года "+days+" дн.","Yangi yilga "+days+" kun");
}
function home(){
  if(localStorage.getItem('fp.funnel')!=='v2'){
    var stg='';try{stg=localStorage.getItem('fp.stage')||'';}catch(e){}
    if(stg==='loading'){planLoading();return;}
    if(stg==='sale'){showSale();return;}
    if(stg==='wheel'){wheel();return;}
    onboarding();return;
  }
  var n=S.profile&&S.profile.name?S.profile.name.split(" ")[0]:"there",targetNum=Number(S.profile&&S.profile.target)||0,target=S.profile&&S.profile.target||"—";
  var prompts=(C.writingPrompts||[]).length,cues=(C.speakingCues||[]).length;
  var rt=tests.filter(function(x){return x.skill==="Reading";})[0],lt=tests.filter(function(x){return x.skill==="Listening";})[0];
  function tile(skill,cls,icon,meta,pageName,testId){
    var a2=latest(skill);
    var action=testId?'<button class="skill-tile-btn" data-action="start-test" data-id="'+testId+'">'+t('home.start')+' →</button>':'<button class="skill-tile-btn" data-page="'+pageName+'">'+t('home.open')+' →</button>';
    return '<article class="skill-tile '+cls+'">'
      +'<div class="skill-tile-top"><span class="skill-tile-icon">'+icon+'</span><span class="skill-tile-band" title="'+t('mvp.preliminary')+'">'+(a2?Number(a2.estimatedBand).toFixed(1):'–')+'</span></div>'
      +'<h3>'+skill+'</h3><p>'+meta+'</p>'
      +'<div class="skill-tile-foot"><small>'+(a2?L('Latest · ','Последний · ')+date(a2.date):L('No practice yet','Пока нет практики'))+'</small>'+action+'</div>'
      +'</article>';
  }
  var deck=tile("Listening","tile-listening","◖",L("4 sections · 40 questions · 30 min","4 секции · 40 вопросов · 30 мин"),null,lt?lt.id:"")
    +tile("Reading","tile-reading","▤",L("3 passages · 40 questions · 60 min","3 текста · 40 вопросов · 60 мин"),null,rt?rt.id:"")
    +tile("Writing","tile-writing","✎",L(prompts+" prompts · Task 1 &amp; 2",prompts+" заданий · Task 1 и 2"),"writing",null)
    +tile("Speaking","tile-speaking","◉",L(cues+" cue cards · Part 1–3",cues+" карточек · Части 1–3"),"speaking",null);
  var a3=S.attempts[0];
  var last=a3?'<div class="latest-result"><div class="result-stamp">'+esc(a3.skill.charAt(0))+'</div><div class="latest-copy"><span>LAST PRACTICE · '+date(a3.date)+'</span><b>'+esc(a3.title)+'</b><small>'+esc(a3.skill)+(a3.rawScore!=null?" · "+a3.rawScore+" / 40 correct":"")+'</small></div><strong class="latest-band">'+Number(a3.estimatedBand).toFixed(1)+'</strong></div>'
    :'<div class="empty-latest"><div><b>'+t('home.progressStarts')+'</b><small>'+t('home.completePractice')+'</small></div></div>';

  // Latest overall estimate & target-band gap
  var skillBands=["Listening","Reading","Writing","Speaking"].map(function(sk){var x=latest(sk);return x?{skill:sk,band:Number(x.estimatedBand)}:null;}).filter(Boolean);
  var overall=skillBands.length?Math.round((skillBands.reduce(function(s,x){return s+x.band;},0)/skillBands.length)*2)/2:0;
  var gap=targetNum?Math.max(0,targetNum-overall):0;
  var gapPct=targetNum?Math.min(100,Math.round((overall/9)*100)):0,targetPct=targetNum?Math.min(100,Math.round((targetNum/9)*100)):0;
  var gapBlock=targetNum?'<div class="gap-card surface"><div class="section-head"><div><span class="eyebrow">'+t('homeV2.gapTitle')+'</span><h3>'+esc(target)+'</h3></div><span class="gap-delta">'+(overall?(gap>0?'-'+gap.toFixed(1):t('homeV2.gapClosed')):'—')+'</span></div>'
    +'<div class="gap-track"><div class="gap-fill" style="width:'+gapPct+'%"></div><div class="gap-marker" style="left:'+targetPct+'%" title="'+esc(target)+'"></div></div>'
    +'<div class="gap-labels"><span>'+t('homeV2.gapFrom')+': <b>'+(overall?overall.toFixed(1):'—')+'</b></span><span>'+t('homeV2.gapTarget')+': <b>'+esc(target)+'</b></span></div>'
    +'<p class="gap-note">'+(overall?(gap>0?L('Close the gap with one focused skill session per day.','Закрывайте разрыв одной focused-сессией в день.'):t('homeV2.gapClosed')):t('homeV2.gapNone'))+'</p></div>':"";

  // Single primary CTA: first win for new users, smart next step for returning users
  var cta,ctaSub,ctaAction="",firstWin="";
  var activeDraft=Object.keys(S.mockDrafts||{})[0];
  var due=(S.vocab||[]).filter(function(w){return (w.nextReview||0)<=Date.now();}).length;
  if(!S.attempts.length&&!activeDraft&&!due){
    cta=t('homeV2.firstCta');ctaAction='data-action="start-test" data-id="'+(lt?lt.id:(tests[0]||{}).id)+'"';
    ctaSub=t('homeV2.firstWinSub');
    firstWin='<div class="first-win"><span class="eyebrow">'+t('homeV2.firstWinKicker')+'</span><div class="first-win-steps">'
      +'<div><b>01</b><span><strong>'+t('homeV2.step1')+'</strong><small>'+t('homeV2.step1Sub')+'</small></span></div>'
      +'<div><b>02</b><span><strong>'+t('homeV2.step2')+'</strong><small>'+t('homeV2.step2Sub')+'</small></span></div>'
      +'<div><b>03</b><span><strong>'+t('homeV2.step3')+'</strong><small>'+t('homeV2.step3Sub')+'</small></span></div></div></div>';
  }else{
    ctaSub=t('homeV2.todayNote');
    if(activeDraft){cta=t('homeV2.resumeCta');ctaAction='data-action="resume-test" data-id="'+esc(activeDraft)+'"';}
    else if(due){cta=t('homeV2.dueCta',{n:due});ctaAction='data-page="vocab"';}
    else{
      var weakest=skillBands.slice().sort(function(x,y){return x.band-y.band;})[0];
      if(weakest){cta=t('homeV2.weakCta',{skill:weakest.skill});ctaAction='data-page="'+(weakest.skill==="Writing"?"writing":weakest.skill==="Speaking"?"speaking":"mocks")+'"';}
      else{cta=t('homeV2.continueCta');ctaAction='data-page="mocks"';}
    }
  }
  var nyEyebrow=new Date().getMonth()===11?'<span class="focus-kicker ny-eyebrow">NEW YEAR EDITION</span><span class="focus-kicker">'+t('home.kicker')+'</span>':'<span class="focus-kicker">'+t('home.kicker')+'</span>';
  app.innerHTML='<section class="home-hero"><div class="focus-copy">'+nyEyebrow+'<h1>'+t('home.title')+'</h1><p>'+t('home.desc')+'</p>'
    +firstWin
    +'<div class="focus-actions"><button class="btn btn-primary" '+ctaAction+'>'+cta+'</button></div>'
    +'<div class="hero-trust"><span>'+tests.length+' '+L("full mocks","полных тестов","to‘liq mock")+'</span><i></i><span>'+prompts+' '+t('hub.prompts')+'</span><i></i><span>'+cues+' '+t('hub.cueCards')+'</span><i></i><span>EN · RU · UZ</span></div>'
    +'<div class="hero-foot"><span>'+(n==="there"?t('home.littleProgress'):t('home.welcomeBack').replace("{name}",n))+'</span><span>'+t('home.freePractice')+'</span><span class="ny-countdown">'+nyCountdownText()+'</span></div></div>'
    +'<div class="focus-score-orb" data-page="profile" role="button" tabindex="0" title="Set your target"><div class="orb-ring"></div><span class="orb-caption">'+t('home.yourTarget')+'</span><strong>'+esc(target)+'</strong><span class="orb-sub">'+t('home.ieltsBand')+'</span><div class="orb-target">'+(target==="—"?L("Set your target →","Укажите цель →"):t('home.everyStep'))+'</div></div></section>'
  +'<div class="dashboard-meta"><div><span class="eyebrow">'+greeting(n)+'</span><h2>'+t('home.oneStep')+'</h2><div class="next-lesson"><span>'+L("Next lesson","Следующее занятие","Keyingi dars")+'</span><p>'+ctaSub+'</p></div></div><button class="btn btn-outline" data-page="profile">'+t('profile.saveProfile')+'</button></div>'
  +'<div class="home-bottom-grid"><div class="latest-panel surface"><div class="section-head"><div><span class="eyebrow">'+t('home.keepMomentum')+'</span><h2>'+t('home.latestResult')+'</h2></div><span class="quiet-count">'+S.attempts.length+' '+t('home.attempts')+'</span></div>'+last+'<div class="quick-links"><button data-page="writing"><span class="quick-icon">✎</span><span><b>'+t('home.writingStudio')+'</b><small>'+L(prompts+' prompts · editor &amp; timer',prompts+' заданий · редактор и таймер')+'</small></span><i>↗</i></button><button data-page="speaking"><span class="quick-icon">◉</span><span><b>'+t('home.speakingRoom')+'</b><small>'+L(cues+' cue cards · recorded practice',cues+' карточек · запись ответа')+'</small></span><i>↗</i></button></div></div>'+gapBlock+'</div>'
  +'<section class="skill-deck"><div class="section-head"><div><span class="eyebrow">'+t('home.fourSkills')+'</span><h2>'+t('home.practiceSkills')+'</h2></div><button class="link-button" data-page="results">'+t('home.seeProgress')+'</button></div><div class="skill-deck-grid">'+deck+'</div></section>'
  ;
}
var AUDIO_MANIFEST={};
function buildAudioManifest(){
  (C.tests||[]).filter(function(x){return x.skill==="Listening";}).forEach(function(t){
    AUDIO_MANIFEST[t.id]=t.sections.map(function(sec,i){return {section:i+1,title:sec.title,voice2:!!sec.voice2,files:sectionAudioFiles(sec)};});
  });
  return AUDIO_MANIFEST;
}
function mocks(){
  if(run){exam();return;}
  var skills=["All","Reading","Listening","Writing","Speaking"];
  var totalQ=tests.reduce(function(n,x){return n+(x.questions?x.questions.length:0);},0);
  var nRead=tests.filter(function(x){return x.skill==="Reading";}).length,nList=tests.filter(function(x){return x.skill==="Listening";}).length;
  var nWrite=(C.writingPrompts||[]).length,nSpeak=(C.speakingCues||[]).length;
  var hub=[
    {count:nRead,unit:t('hub.fullMocks'),desc:L("3 passages · 40 questions · 60 min","3 текста · 40 вопросов · 60 мин"),act:'data-action="mock-filter" data-value="Reading"',cls:"chip-reading",name:"Reading"},
    {count:nList,unit:t('hub.fullMocks'),desc:L("4 sections · 40 questions · 30 min","4 секции · 40 вопросов · 30 мин"),act:'data-action="mock-filter" data-value="Listening"',cls:"chip-listening",name:"Listening"},
    {count:nWrite,unit:t('hub.prompts'),desc:t('hub.promptsDesc'),act:'data-page="writing"',cls:"chip-writing",name:"Writing"},
    {count:nSpeak,unit:t('hub.cueCards'),desc:t('hub.speakingDesc'),act:'data-page="speaking"',cls:"chip-speaking",name:"Speaking"}
  ].map(function(h){
    return '<button class="skill-hub-card" '+h.act+'><span class="hub-chip '+h.cls+'">'+h.name.toUpperCase()+'</span><b>'+h.count+'</b><small>'+h.unit+'</small><span class="hub-desc">'+h.desc+'</span><i>→</i></button>';
  }).join("");
  var filters=skills.map(function(sk){return '<button class="filter-pill '+(mockFilter===sk?'active':'')+'" data-action="mock-filter" data-value="'+sk+'">'+sk+'</button>';}).join("");
  var cards=tests.filter(function(x){return mockFilter==="All"||mockFilter===x.skill;}).map(function(test){
    var a=S.attempts.find(function(x){return x.testId===test.id;});
    return '<article class="mock-card surface"><div class="mock-top"><span class="skill-chip">'+test.skill.toUpperCase()+'</span><span class="mock-free">'+t('common.free')+' · '+t('common.original')+'</span></div><div class="mock-card-title"><h2>'+esc(test.title)+'</h2><p>'+esc(test.skill==='Reading'?L('Original Academic-style paper: three passages and 40 questions. Not official IELTS material.','Оригинальный тест: 3 текста и 40 вопросов. Не официальный IELTS.','Original Akademik uslub: 3 matn va 40 savol. Rasmiy IELTS emas.'):L('Original Listening paper: four sections, 40 questions, 30 minutes. Not official IELTS material.','Оригинальный Listening: 4 секции, 40 вопросов, 30 минут. Не официальный IELTS.','Original Listening: 4 bo‘lim, 40 savol, 30 daqiqa. Rasmiy IELTS emas.'))+'</p></div><div class="mock-stats"><div class="mock-stat"><b>'+test.questions.length+'</b><small>'+t('mocks.questions')+'</small></div><div class="mock-stat"><b>'+test.duration+'<i>m</i></b><small>'+t('mocks.suggestedTime')+'</small></div><div class="mock-stat"><b>4.0–9.0</b><small>'+t('mocks.bandEstimate')+'</small></div></div><div class="mock-card-foot"><span>'+(a?t('mocks.lastScore',{band:Number(a.estimatedBand).toFixed(1)}):t('mocks.notAttempted'))+'</span><button class="btn btn-primary" data-action="start-test" data-id="'+test.id+'">'+(a?t('mocks.practiseAgain'):t('mocks.startMock'))+' →</button></div></article>';
  }).join("");
  if(mockFilter==="All"||mockFilter==="Writing"){
    cards+='<article class="mock-card surface studio-card"><div class="mock-top"><span class="skill-chip chip-writing">WRITING</span><span class="mock-free">'+t('common.free')+' · '+t('common.original')+'</span></div><div class="mock-card-title"><h2>'+t('hub.writingTitle')+'</h2><p>'+t('hub.writingDesc')+'</p></div><div class="mock-stats"><div class="mock-stat"><b>'+nWrite+'</b><small>'+t('hub.prompts')+'</small></div><div class="mock-stat"><b>60<i>m</i></b><small>'+t('mocks.suggestedTime')+'</small></div><div class="mock-stat"><b>4</b><small>'+t('writing.grammar')+'</small></div></div><div class="mock-card-foot"><span>'+t('writing.yourResponse')+'</span><button class="btn btn-primary" data-page="writing">'+t('hub.openStudio')+'</button></div></article>';
  }
  if(mockFilter==="All"||mockFilter==="Speaking"){
    cards+='<article class="mock-card surface studio-card"><div class="mock-top"><span class="skill-chip chip-speaking">SPEAKING</span><span class="mock-free">'+t('common.free')+' · '+t('common.original')+'</span></div><div class="mock-card-title"><h2>'+t('hub.speakingTitle')+'</h2><p>'+t('hub.speakingDesc')+'</p></div><div class="mock-stats"><div class="mock-stat"><b>'+nSpeak+'</b><small>'+t('hub.cueCards')+'</small></div><div class="mock-stat"><b>14<i>m</i></b><small>'+t('mocks.suggestedTime')+'</small></div><div class="mock-stat"><b>3</b><small>'+t('common.part')+'</small></div></div><div class="mock-card-foot"><span>'+t('speaking.yourSpeaking')+'</span><button class="btn btn-primary" data-page="speaking">'+t('hub.openRoom')+'</button></div></article>';
  }
  app.innerHTML=heading(t('mocks.kicker'),t('mocks.title'),t('mocks.subtitle'),'<span class="library-count"><b>'+totalQ+'</b><small>'+t('mocks.questions')+'</small></span>')
    +'<div class="skill-hub-grid">'+hub+'</div>'
    +'<div class="mock-filter-row">'+filters+'</div>'
    +'<div class="mock-card-grid">'+cards+'</div>';
}
function cur(){return tests.find(function(t){return run&&t.id===run.id;});}
function sec(t,i){if(t.skill==="Listening")return Math.floor(i/10);var n=0;for(var j=0;j<t.passages.length;j++){n+=t.passages[j].questions.length;if(i<n)return j;}return 2;}
function saveMockDraft(){if(!run)return;S.mockDrafts=S.mockDrafts||{};S.mockDrafts[run.id]={answers:run.answers.slice(),left:run.left,sec:run.sec,saved:Date.now()};save();}
function startTest(id){var t=tests.find(function(x){return x.id===id;});if(!t)return;var d=(S.mockDrafts||{})[id];if(d&&d.answers&&!confirm(L("Resume your saved answers for this mock?","Продолжить сохранённые ответы этого теста?")))delete S.mockDrafts[id];var ans=d&&d.answers&&d.answers.length===40?d.answers:new Array(40).fill(null);run={id:id,i:0,sec:0,left:t.duration*60,answers:ans};examSheet="questions";page="mocks";examClock();render();if(t.skill==="Listening")listenPrepStart(0);}
function examClock(){clearInterval(examTick);examTick=setInterval(function(){if(!run)return;run.left=Math.max(0,run.left-1);var x=document.getElementById("examClock");if(x)x.textContent=clock(run.left);if(!run.left)finish(true);},1000);}
function updateAnsweredCount(){if(!run||!cur())return;var t2=cur();var n=t2.questions.filter(function(qq,jj){return hasAns(qq,run.answers[jj]);}).length;var h=document.querySelector(".sheet-head p");if(h){var parts=h.textContent.split("\u00b7");if(parts.length>=3){parts[2]=" "+n+" / 40 answered";h.textContent=parts.join(" \u00b7 ");}}var pr=document.querySelector(".exam-progress span");if(pr)pr.style.width=(n/40*100)+"%";}
function sheetRange(t,s){var a=0;for(var j=0;j<s;j++)a+=t.skill==="Reading"?t.passages[j].questions.length:t.sections[j].questions.length;var n=t.skill==="Reading"?t.passages[s].questions.length:t.sections[s].questions.length;return [a,a+n];}
function scrollToQ(qn){var el=document.getElementById("q-"+qn);if(!el)return;var y=el.getBoundingClientRect().top+window.scrollY-180;window.scrollTo(0,Math.max(0,y));}
function normAns(v){return String(v==null?"":v).toLowerCase().trim().replace(/[.,;:!?]+$/g,"").replace(/\s+/g," ");}
function hasAns(q,v){return q.type==="fill"?normAns(v)!=="":q.type==="multi"?(Array.isArray(v)&&v.length>0):(v!==null&&v!==undefined);}
function isCorrect(q,v){if(q.type==="fill"){var n=normAns(v);if(!n)return false;var all=[q.answerText].concat(q.aliases||[]);return all.some(function(z){return normAns(z)===n;});}if(q.type==="multi"){if(!Array.isArray(v))return false;var a=[].concat(q.answer).sort(),b=v.slice().sort();return a.length===b.length&&a.every(function(x,i){return x===b[i];});}return v===q.answer;}
function ansText(q,v){if(v===null||v===undefined||v===""||(Array.isArray(v)&&!v.length))return "Not answered";if(q.type==="fill")return String(v);if(q.type==="multi")return v.slice().sort().map(function(i){return q.options[i];}).join(", ");return q.options&&q.options[v]!==undefined?q.options[v]:"—";}
function correctText(q){if(q.type==="fill")return q.answerText;if(q.type==="multi")return [].concat(q.answer).sort().map(function(i){return q.options[i];}).join(", ");return q.options?q.options[q.answer]:"—";}
function questionControls(q,val,gn){
  var diagram=q.diagram?'<div class="q-diagram">'+q.diagram+'</div>':"";
  if(q.type==="fill"){return diagram+'<label class="fill-label">Write your answer</label><input class="fill-answer" data-q="'+gn+'" type="text" autocomplete="off" placeholder="Type here…" value="'+esc(val==null?"":val)+'">';}
  if(q.type==="multi"){var cur=Array.isArray(val)?val:[];return diagram+'<div class="multi-hint">'+esc(q.instruction||"Choose TWO answers.")+'</div><div class="answer-list">'+q.options.map(function(o,j){var on=cur.indexOf(j)>=0;return '<button class="answer-option '+(on?"chosen":"")+'" data-action="multi-answer" data-q="'+gn+'" data-index="'+j+'"><span class="option-letter">'+String.fromCharCode(65+j)+'</span>'+esc(o)+'<i>'+(on?"√":"")+'</i></button>';}).join("")+'</div>';}
  return diagram+'<div class="answer-list">'+(q.options||[]).map(function(o,j){return '<button class="answer-option '+(val===j?"chosen":"")+'" data-action="answer" data-q="'+gn+'" data-index="'+j+'"><span class="option-letter">'+String.fromCharCode(65+j)+'</span>'+esc(o)+'<i>'+(val===j?"√":"")+'</i></button>';}).join("")+'</div>';
}
function renderListenIntro(section,left){
  var box=document.getElementById('listenIntroBox');if(!box||!run)return;
  var range=sheetRange(cur(),section),a=range[0]+1,b=range[1];
  box.innerHTML='<div class="listen-intro"><span class="eyebrow">IELTS LISTENING · SECTION '+(section+1)+'</span><h2>The Listening is starting</h2>'
    +'<p>You have <b>1 minute</b> to read questions '+a+'\u2013'+b+' before the audio begins.</p>'
    +'<div class="listen-intro-clock" id="listenPrepClock">'+clock(Math.max(0,left))+'</div>'
    +'<button class="btn btn-primary" data-action="listen-start">Start listening now \u2192</button>'
    +'<small>'+t('hub.examMode')+' · '+L("seeking is disabled during the exam; replay and transcript unlock in Review Mode.","перемотка отключена во время экзамена; повтор и транскрипт доступны в режиме разбора.")+'</small></div>';
}
function listenPrepStart(section){
  if(!run||cur().skill!=="Listening")return;
  stopAudio(true);
  clearInterval(listenPrep.timer);
  run.sec=section;
  listenPrep={active:true,sec:section,timer:null,left:60};
  render();
  renderListenIntro(section,60);
  listenPrep.timer=setInterval(function(){
    if(!listenPrep.active||!run){clearInterval(listenPrep.timer);return;}
    listenPrep.left--;
    var el=document.getElementById('listenPrepClock');if(el)el.textContent=clock(Math.max(0,listenPrep.left));
    if(listenPrep.left<=0)listenPrepFinish();
  },1000);
}
function listenPrepFinish(){
  clearInterval(listenPrep.timer);listenPrep.timer=null;
  var was=listenPrep.active;listenPrep.active=false;
  if(!run)return;
  render();
  if(was)playAudio(run.sec);
}
function answerSheetHTML(t){
  var sections=t.skill==="Reading"?t.passages:t.sections;
  var label=t.skill==="Reading"?"PASSAGE":"SECTION";
  return '<div class="answer-sheet paper"><div class="as-head"><span class="eyebrow">IELTS '+t.skill.toUpperCase()+' · ANSWER SHEET</span><h2>Write one answer for each question 1\u201340</h2><p>Questions '+(run.sec+1)+' highlighted · answers save automatically</p></div>'
    +sections.map(function(sec,si){
      var r=sheetRange(t,si),rows=[];
      for(var q=r[0];q<r[1];q++){
        rows.push('<label class="as-row '+(si===run.sec?'as-current':'')+'"><span>'+(q+1)+'</span><input class="fill-answer" data-q="'+q+'" type="text" autocomplete="off" value="'+esc(run.answers[q]==null?"":run.answers[q])+'" placeholder="'+(t.questions[q].type==="fill"?"answer":"A/B/C or option")+'"></label>');
      }
      return '<div class="as-block"><div class="as-block-head">'+label+' '+(si+1)+' · Questions '+(r[0]+1)+'\u2013'+r[1]+'</div><div class="as-rows">'+rows.join('')+'</div></div>';
    }).join('')+'</div>';
}
function audioSkip(delta){
  if(!run||cur().skill!=="Listening")return;
  if(!audioObj||audioObj.paused){playAudio(run.sec);return;}
  var nextT=(audioObj.currentTime||0)+delta;
  if(nextT>=0&&audioObj.duration&&nextT<audioObj.duration){audioObj.currentTime=nextT;return;}
  var idx=Math.max(0,Math.min(audioFiles.length-1,audioIdx+(delta>0?0:-2)));
  if(idx!==audioIdx-1){audioIdx=idx;playAudio(run.sec);}
}
function paperListeningHTML(secQs,start,secObj){
  var groups=[];
  secQs.forEach(function(q,k){
    var gn=start+k,type=q.type||'mcq';
    var last=groups[groups.length-1];
    if(!last||last.type!==type){groups.push({type:type,q0:gn,q1:gn,items:[]});last=groups[groups.length-1];}
    last.q1=gn;last.items.push({q:q,gn:gn});
  });
  function fillRow(it){
    var q=it.q,parts=String(q.q||'').split(/_{3,}/);
    var label='',text='';
    if(parts.length>1&&parts[0].indexOf(':')>=0&&parts[0].trim().length<42){label=parts[0].trim();text=parts.slice(1).join('');}
    else text=String(q.q||'');
    var segs=text.split(/_{3,}/).map(esc);
    var blank='<input class="fill-answer pq-blank" data-q="'+it.gn+'" type="text" autocomplete="off" value="'+esc(run.answers[it.gn]==null?"":run.answers[it.gn])+'">';
    var body=label?('<span class="pq-label">'+esc(label)+'</span><span class="pq-text">'+blank+esc(text.trim())+'</span>')
      :('<span class="pq-text">'+segs.join(blank)+'</span>');
    return '<div class="pq-row"><span class="pq-num">'+(it.gn+1)+'</span>'+body+'</div>';
  }
  function wordbankRow(it){
    var q=it.q,segs=String(q.q||'').split(/_{3,}/).map(esc);
    var sel='<select class="pq-select" data-q="'+it.gn+'"><option value="">···</option>'+(q.options||[]).map(function(o,j){return '<option value="'+j+'" '+(run.answers[it.gn]===j?'selected':'')+'>'+esc(o)+'</option>';}).join('')+'</select>';
    return '<div class="pq-row"><span class="pq-num">'+(it.gn+1)+'</span><span class="pq-text">'+segs.join(sel)+'</span></div>';
  }
  function mcqBlock(it){
    var q=it.q;
    var opts=(q.options||[]).map(function(o,j){
      return '<button class="pq-opt '+(run.answers[it.gn]===j?'chosen':'')+'" data-action="answer" data-q="'+it.gn+'" data-index="'+j+'"><span class="pq-letter">'+String.fromCharCode(65+j)+'</span><span>'+esc(o)+'</span></button>';
    }).join('');
    return '<div class="pq-mcq"><div class="pq-row pq-qline"><span class="pq-num">'+(it.gn+1)+'</span><span class="pq-text">'+esc(q.q)+'</span></div><div class="pq-opts">'+opts+'</div></div>';
  }
  function matchingBlock(g){
    var box='<div class="pq-optbox">'+(g.items[0].q.options||[]).map(function(o,j){return '<div><b>'+String.fromCharCode(65+j)+'</b><span>'+esc(o)+'</span></div>';}).join('')+'</div>';
    var rows=g.items.map(function(it){
      var sel='<select class="pq-select pq-match-select" data-q="'+it.gn+'"><option value="">···</option>'+(it.q.options||[]).map(function(o,j){return '<option value="'+j+'" '+(run.answers[it.gn]===j?'selected':'')+'>'+String.fromCharCode(65+j)+' — '+esc(o)+'</option>';}).join('')+'</select>';
      return '<div class="pq-row"><span class="pq-num">'+(it.gn+1)+'</span><span class="pq-text">'+esc(it.q.q)+'</span><span class="pq-dots">'+sel+'</span></div>';
    }).join('');
    return box+rows;
  }
  function multiBlock(it){
    var q=it.q,cur=Array.isArray(run.answers[it.gn])?run.answers[it.gn]:[];
    var opts=(q.options||[]).map(function(o,j){
      var on=cur.indexOf(j)>=0;
      return '<button class="pq-opt '+(on?'chosen':'')+'" data-action="multi-answer" data-q="'+it.gn+'" data-index="'+j+'"><span class="pq-letter">'+String.fromCharCode(65+j)+'</span><span>'+esc(o)+'</span><i>'+(on?'✓':'')+'</i></button>';
    }).join('');
    return '<div class="pq-mcq"><div class="pq-row pq-qline"><span class="pq-num">'+(it.gn+1)+'</span><span class="pq-text">'+esc(q.q)+'</span></div><div class="pq-opts">'+opts+'</div></div>';
  }
  var instrFor=function(g){
    var first=g.items[0].q;
    if(first.instruction)return first.instruction;
    if(g.type==='fill')return 'Complete the notes below. Write NO MORE THAN THREE WORDS AND/OR A NUMBER for each answer.';
    if(g.type==='wordbank')return 'Choose the correct word from the box for each answer.';
    if(g.type==='mcq')return 'Choose the correct letter, A, B or C.';
    if(g.type==='multi')return 'Choose TWO answers.';
    if(g.type==='matching')return 'Write the correct letter next to each question.';
    return '';
  };
  var html='<div class="paper-sheet pq-sheet"><div class="pq-sec">SECTION '+(run.sec+1)+'</div><div class="pq-range">Questions '+(groups[0].q0+1)+'\u2013'+(groups[groups.length-1].q1+1)+'</div>';
  html+='<div class="pq-title">'+esc((secObj.title||'').replace(/^.*?· /,'').toUpperCase())+'</div>';
  groups.forEach(function(g){
    html+='<div class="pq-group"><p class="pq-instr">'+esc(instrFor(g))+'</p>';
    if(g.type==='fill')html+=g.items.map(fillRow).join('');
    else if(g.type==='wordbank')html+=g.items.map(wordbankRow).join('');
    else if(g.type==='mcq')html+=g.items.map(mcqBlock).join('');
    else if(g.type==='multi')html+=g.items.map(multiBlock).join('');
    else if(g.type==='matching')html+=matchingBlock(g);
    else html+=g.items.map(mcqBlock).join('');
    html+='</div>';
  });
  return html+'</div>';
}
function exam(){
  var t=cur(); if(!t)return;
  var sections=t.skill==="Reading"?t.passages:t.sections;
  if(run.sec===undefined||run.sec===null)run.sec=sec(t,run.i||0);
  var s=run.sec;
  var range=sheetRange(t,s), start=range[0], end=range[1], count=end-start;
  var secQs=t.questions.slice(start,end);
  var done=t.questions.filter(function(qq,jj){return hasAns(qq,run.answers[jj]);}).length;
  var partLabel=(t.skill==="Reading"?"PASSAGE ":"SECTION ")+(s+1);
  var partTitle=esc((t.skill==="Reading"?t.passages[s].title:t.sections[s].title).replace(/^.*?· /,""));
  var rangeLabel="Questions "+(start+1)+"\u2013"+end;
  var dots=t.questions.map(function(qq,j){return '<button class="question-dot '+(hasAns(qq,run.answers[j])?"answered":"")+(j>=start&&j<end?" inpart":"")+'" data-action="jump" data-index="'+j+'" title="Q'+(j+1)+'">'+(j+1)+'</button>';}).join("");
  var navBtns=sections.map(function(x,j){return '<button class="part-nav-btn '+(j===s?"selected":"")+'" data-action="jump-section" data-section="'+j+'"><span>0'+(j+1)+'</span><b>'+esc(x.title.replace(/^.*?· /,""))+'</b></button>';}).join("");
  var source;
  if(t.skill==="Reading"){
    var p=t.passages[s];
    source='<aside class="sheet-passage"><div class="passage-head"><span class="eyebrow">'+partLabel+' · '+esc(p.category.toUpperCase())+' · '+rangeLabel+'</span><h2>'+esc(p.title)+'</h2></div><div class="passage-body">'+p.passage+'</div></aside>';
  } else {
    var secObj=t.sections[s];
    source='<aside class="sheet-passage listening-panel"><div class="lp-head"><span class="eyebrow">'+partLabel+' · '+rangeLabel+'</span><h2>'+esc(secObj.title.replace(/^.*?· /,""))+'</h2><small>'+(secObj.voice2?L("Two speakers · conversation","Два голоса · диалог"):L("One speaker · monologue","Один голос · монолог"))+'</small></div>'
      +'<div class="listen-player"><div class="lp-row"><button class="lp-btn" data-action="audio-prev" disabled title="Exam mode · seeking disabled">↺ 10s</button><button class="lp-btn lp-main" data-action="audio" data-section="'+s+'">▶ Play</button><button class="lp-btn" data-action="audio-next" disabled title="Exam mode · seeking disabled">10s ↻</button></div><div class="lp-track"><i id="lpBar" style="width:0%"></i></div><div class="listen-status" id="listenStatus" aria-live="polite">'+tr('hub.examMode')+'</div><div id="listenIntroBox"></div></div></aside>';
  }
  var cards=t.skill==="Listening"?paperListeningHTML(secQs,start,t.sections[s]):secQs.map(function(q,k){
    var gn=start+k;
    return '<article class="sheet-q" id="q-'+gn+'"><div class="question-card-top"><span class="question-number">Q'+String(gn+1).padStart(2,"0")+'</span><span class="question-kind">'+esc(q.kind||"Choose one answer")+'</span></div><h3>'+esc(q.q)+'</h3>'+(q.instruction?'<p class="q-instruction">'+esc(q.instruction)+'</p>':"")+questionControls(q,run.answers[gn],gn)+'</article>';
  }).join("");
  var prevBtn=s>0?'<button class="btn btn-outline" data-action="jump-section" data-section="'+(s-1)+'">\u2190 Previous part</button>':"";
  var nextBtn=s<sections.length-1?'<button class="btn btn-primary" data-action="jump-section" data-section="'+(s+1)+'">Next part \u2192</button>':'<button class="btn btn-primary" data-action="submit">Finish mock \u2192</button>';
  var sheetToggle=(t.skill==="Reading")?'<div class="sheet-toggle"><button class="'+(examSheet==="questions"?"active":"")+'" data-action="sheet-view" data-value="questions">Question sheet</button><button class="'+(examSheet==="answers"?"active":"")+'" data-action="sheet-view" data-value="answers">Answer sheet</button></div>':"";
  var bodyHtml=examSheet==="answers"&&t.skill==="Reading"?answerSheetHTML(t):'<div class="sheet-layout">'+source+'<section class="sheet-qs">'+cards+'</section></div>';
  app.innerHTML='<div class="exam-top"><button class="back-link" data-action="leave">\u2190 Back</button><div class="exam-name"><span class="skill-chip">'+t.skill.toUpperCase()+'</span><b>'+esc(t.title)+'</b></div>'+sheetToggle+'<button class="qnav-btn" data-action="qnav-toggle" aria-expanded="false">▦ '+L('Questions','Вопросы','Savollar')+'</button><button class="focus-btn" data-action="focus-mode" title="Focus">⛶</button><div class="exam-clock"><span>TIME LEFT</span><b id="examClock">'+clock(run.left)+'</b></div></div><div class="exam-progress"><span style="width:'+done/40*100+'%"></span></div><div class="sheet-head"><div><span class="eyebrow">'+partLabel+'</span><h1>'+partTitle+'</h1><p>'+rangeLabel+' \u00b7 '+count+' questions \u00b7 '+done+' / 40 answered</p></div><div class="part-nav">'+navBtns+'</div></div>'+bodyHtml+'<div class="sheet-foot"><div class="sheet-foot-nav">'+prevBtn+nextBtn+'</div><div class="mini-map"><span class="mini-map-label">Jump to question</span><div class="mini-map-dots">'+dots+'</div></div></div>';
  if(t.skill==="Listening"&&listenPrep.active)renderListenIntro(run.sec,listenPrep.left);

}
function band(t,n){for(var i=0;i<t.rawBand.length;i++)if(n>=t.rawBand[i][0])return t.rawBand[i][1];return 1;}
function finish(auto){if(!run)return;var t=cur(),n=0;run.answers.forEach(function(a,i){if(isCorrect(t.questions[i],a)){n++;}});clearInterval(examTick);var a={id:"mock-"+Date.now(),testId:t.id,title:t.title,skill:t.skill,date:new Date().toISOString(),rawScore:n,total:40,estimatedBand:band(t,n),answers:run.answers.slice(),official:false};S.attempts.unshift(a);S.mockDrafts=S.mockDrafts||{};delete S.mockDrafts[t.id];(S.mistakes=S.mistakes||[]);t.questions.forEach(function(q,i){if(!isCorrect(q,a.answers[i]))S.mistakes.unshift({testId:t.id,skill:t.skill,q:q.q,answer:ansText(q,a.answers[i]),correct:correctText(q),why:q.why,date:a.date});});S.mistakes=S.mistakes.slice(0,120);
try{S.trainWords=t.questions.filter(function(q,i){return q.type==="fill"&&!isCorrect(q,a.answers[i]);}).map(function(q){return correctText(q);}).filter(Boolean).slice(0,12);}catch(e){}
save();run=null;resultsMock(a,t,auto);}
function resultsMock(a,tt,auto){
  var list=tt.questions.map(function(q,i){var ok=isCorrect(q,a.answers[i]);return '<details class="review-item '+(ok?"correct":"incorrect")+'"><summary><span class="review-mark">'+(ok?"✓":"×")+'</span><span class="review-question"><b>'+t('mocks.q')+(i+1)+' · '+esc(q.q)+'</b><small>'+t('mocks.yourAnswer')+' '+esc(ansText(q,a.answers[i]))+'</small></span><strong>'+esc(correctText(q))+'</strong></summary><div class="review-why">'+esc(q.why)+'</div>'+(Array.isArray(q.distractors)&&!ok&&q.distractors[a.answers[i]]?'<div class="distractor-note">'+esc(q.distractors[a.answers[i]])+'</div>':'')+'</details>';}).join(""),trans=tt.skill==="Listening"?'<details class="transcript-box"><summary>'+t('mocks.readTranscript')+'</summary>'+tt.sections.map(function(s,i){return '<div class="review-audio-row"><h3>'+t('common.section')+' '+(i+1)+'</h3><button class="btn btn-outline btn-sm" data-action="review-audio" data-id="'+tt.id+'" data-section="'+i+'">'+t('hub.replaySection')+' '+(i+1)+'</button></div><p>'+esc(s.script)+'</p>';}).join("")+'</details><div id="reviewAudioSlot"></div><p class="fine-print">'+t('hub.reviewMode')+'</p>':"";
  app.innerHTML='<div class="result-page"><button class="back-link" data-action="back-mocks">'+t('misc.backLibrary')+'</button><section class="result-hero"><div><span class="eyebrow">'+(auto?t('mocks.timeComplete'):t('mocks.mockComplete'))+' · '+a.skill.toUpperCase()+'</span><h1>'+esc(a.title)+'</h1><p>'+t('misc.reviewLead')+'</p></div><div class="result-band"><span>'+L('PRELIMINARY<br>ESTIMATE','ПРЕДВАРИТЕЛЬНАЯ<br>ОЦЕНКА','DASTLABKI<br>BAHO')+'</span><b>'+Number(a.estimatedBand).toFixed(1)+'</b><small>'+a.rawScore+' / 40 · '+t('mvp.preliminary')+'</small></div></section><div class="result-caveat">'+t('misc.provenanceDet')+'</div><div class="result-toolbar"><div><span class="eyebrow">ANSWER REVIEW</span><h2>Learn from every answer</h2></div><button class="btn btn-primary" data-page="mocks">Choose another mock →</button></div>'+trans+'<div class="review-list">'+list+'</div>'+nextStepHTML();
}
var CHART_COLORS=["#ff4d4d","#7c3aed","#f59e0b","#0d9488","#2563eb","#ec4899"];
function chartSVG(v){
  if(!v)return "";
  var cap='<figcaption>'+esc(v.title||"")+(v.unit?' · '+esc(v.unit):"")+'</figcaption>';
  if(v.kind==="table"){
    var th=v.headers.map(function(h){return '<th>'+esc(h)+'</th>';}).join("");
    var tr=v.rows.map(function(r){return '<tr>'+r.map(function(c){return '<td>'+esc(c)+'</td>';}).join("")+'</tr>';}).join("");
    return '<figure class="chart-figure">'+cap+'<div class="chart-table-wrap"><table class="chart-table"><thead><tr>'+th+'</tr></thead><tbody>'+tr+'</tbody></table></div></figure>';
  }
  if(v.kind==="process"){
    return '<figure class="chart-figure">'+cap+'<div class="process-flow">'+v.steps.map(function(st,i){return '<div class="process-step"><b>0'+(i+1)+'</b><span>'+esc(st)+'</span></div>'+(i<v.steps.length-1?'<div class="process-arrow">\u2192</div>':"");}).join("")+'</div></figure>';
  }
  if(v.kind==="pie"){
    var cx=170,cy=118,r=86,a0=-Math.PI/2,total=v.slices.reduce(function(n,x){return n+Number(x.value||0);},0)||100,paths="";
    v.slices.forEach(function(sl,i){var ang=Number(sl.value||0)/total*Math.PI*2,a1=a0+ang,x1=cx+r*Math.cos(a0),y1=cy+r*Math.sin(a0),x2=cx+r*Math.cos(a1),y2=cy+r*Math.sin(a1),large=ang>Math.PI?1:0;paths+='<path d="M'+cx+' '+cy+' L'+x1.toFixed(1)+' '+y1.toFixed(1)+' A'+r+' '+r+' 0 '+large+' 1 '+x2.toFixed(1)+' '+y2.toFixed(1)+' Z" fill="'+CHART_COLORS[i%CHART_COLORS.length]+'" stroke="#fff" stroke-width="2"/>';a0=a1;});
    var legend=v.slices.map(function(sl,i){return '<span><i style="background:'+CHART_COLORS[i%CHART_COLORS.length]+'"></i>'+esc(sl.label)+' · '+esc(sl.value)+'%</span>';}).join("");
    return '<figure class="chart-figure">'+cap+'<svg class="chart-svg" viewBox="0 0 340 236" role="img" aria-label="'+esc(v.title||"chart")+'">'+paths+'</svg><div class="chart-legend">'+legend+'</div></figure>';
  }
  if(v.kind==="map"){
    var W=640,H=340,shapes="";
    shapes+='<rect x="2" y="2" width="'+(W-4)+'" height="'+(H-4)+'" rx="12" fill="#f8fafc"/>';
    shapes+='<path d="M0 250 C160 215 300 285 640 235 L640 340 L0 340 Z" fill="#dbeafe"/>';
    shapes+='<path d="M0 150 H640 M170 0 V340 M430 0 V340" stroke="#cbd5e1" stroke-width="10"/>';
    shapes+='<path d="M0 150 H640 M170 0 V340 M430 0 V340" stroke="#f8fafc" stroke-width="2" stroke-dasharray="10 8"/>';
    v.places.forEach(function(pl,i){
      var col=CHART_COLORS[i%CHART_COLORS.length],x=Number(pl.x||100),y=Number(pl.y||100),shape="";
      if(pl.type==="water")shape='<ellipse cx="'+x+'" cy="'+y+'" rx="52" ry="20" fill="#38bdf8"/>';
      else if(pl.type==="park")shape='<ellipse cx="'+x+'" cy="'+y+'" rx="56" ry="24" fill="#86efac"/>';
      else if(pl.type==="transport")shape='<rect x="'+(x-46)+'" y="'+(y-18)+'" width="92" height="36" rx="8" fill="#64748b"/>';
      else shape='<rect x="'+(x-48)+'" y="'+(y-18)+'" width="96" height="36" rx="8" fill="'+col+'"/>';
      shapes+=shape+'<text x="'+x+'" y="'+(y+38)+'" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">'+esc(pl.label)+'</text>';
    });
    shapes+='<text x="'+(W-34)+'" y="30" font-size="15" font-weight="800" fill="#7c3aed">N \u2191</text>';
    return '<figure class="chart-figure">'+cap+'<svg class="chart-svg" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc(v.title||"map")+'">'+shapes+'</svg></figure>';
  }
  var labels=v.labels||[],series=v.series||[],max=0;
  series.forEach(function(sr){sr.values.forEach(function(x){max=Math.max(max,Number(x||0));});});
  max=max*1.18||10;
  var W2=640,H2=300,padL=54,padR=16,padT=24,padB=48,cw=W2-padL-padR,ch=H2-padT-padB,grid="",ylab="";
  for(var g=0;g<=4;g++){var gy=padT+ch-(ch*g/4),gv=max*g/4;grid+='<line x1="'+padL+'" y1="'+gy+'" x2="'+(W2-padR)+'" y2="'+gy+'" stroke="#e2e8f0"/><text x="'+(padL-8)+'" y="'+(gy+4)+'" text-anchor="end" font-size="11" fill="#64748b">'+Math.round(gv*10)/10+'</text>';}
  var body="";
  if(v.kind==="bar"){
    var sr0=series[0]||{values:[]},slot=cw/Math.max(labels.length,1);
    labels.forEach(function(lb,i){var val=Number(sr0.values[i]||0),bh=ch*val/max,bw=Math.min(54,slot*0.55),bx=padL+slot*i+(slot-bw)/2,by=padT+ch-bh;body+='<rect x="'+bx+'" y="'+by+'" width="'+bw+'" height="'+bh+'" rx="6" fill="'+CHART_COLORS[0]+'"/><text x="'+(bx+bw/2)+'" y="'+(by-6)+'" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">'+val+'</text><text x="'+(padL+slot*i+slot/2)+'" y="'+(H2-16)+'" text-anchor="middle" font-size="12" fill="#475569">'+esc(lb)+'</text>';});
  } else {
    series.forEach(function(sr,si){var col=CHART_COLORS[si%CHART_COLORS.length],pts=sr.values.map(function(x,i){var px=labels.length<2?padL+cw/2:padL+cw*i/(labels.length-1),py=padT+ch-ch*Number(x||0)/max;return px.toFixed(1)+','+py.toFixed(1);}).join(" ");var dots=sr.values.map(function(x,i){var px=labels.length<2?padL+cw/2:padL+cw*i/(labels.length-1),py=padT+ch-ch*Number(x||0)/max;return '<circle cx="'+px+'" cy="'+py+'" r="4.5" fill="#fff" stroke="'+col+'" stroke-width="2.5"/>';}).join("");body+='<polyline points="'+pts+'" fill="none" stroke="'+col+'" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>'+dots;});
    labels.forEach(function(lb,i){var px=labels.length<2?padL+cw/2:padL+cw*i/(labels.length-1);body+='<text x="'+px+'" y="'+(H2-16)+'" text-anchor="middle" font-size="12" fill="#475569">'+esc(lb)+'</text>';});
  }
  var legend2=series.length>1?'<div class="chart-legend">'+series.map(function(sr,i){return '<span><i style="background:'+CHART_COLORS[i%CHART_COLORS.length]+'"></i>'+esc(sr.name)+'</span>';}).join("")+'</div>':"";
  return '<figure class="chart-figure">'+cap+legend2+'<svg class="chart-svg" viewBox="0 0 '+W2+' '+H2+'" role="img" aria-label="'+esc(v.title||"chart")+'">'+grid+body+'<line x1="'+padL+'" y1="'+(padT+ch)+'" x2="'+(W2-padR)+'" y2="'+(padT+ch)+'" stroke="#94a3b8"/></svg></figure>';
}
function personalKey(){return localStorage.getItem('fp.openaiKey')||"";}
function localWritingAssessment(p,text){
  var words=wc(text),lower=" "+text.toLowerCase()+" ",paras=text.split(/\n\s*\n/).filter(function(x){return x.trim();}),sents=text.split(/[.!?]+/).filter(function(x){return x.trim();});
  var tokens=text.toLowerCase().match(/[a-z']+/g)||[],uniq={};tokens.forEach(function(w){uniq[w]=1;});var uniqRatio=tokens.length?Object.keys(uniq).length/tokens.length:0;
  var links=["however","moreover","furthermore","consequently","in addition","on the other hand","for example","in conclusion","overall","firstly","secondly","finally","nevertheless","in contrast"].reduce(function(n,w){return n+(lower.indexOf(" "+w)>=0?1:0);},0);
  var lowStart=sents.filter(function(st){return /^[a-z]/.test(st.trim());}).length;
  var avgLen=sents.length?words/sents.length:0;
  var taName=p.task==="task1"?"Task Achievement":"Task Response";
  var ta=words>=p.minimum?(paras.length>=4?7.0:6.5):words>=p.minimum*0.8?6.0:words>=120?5.5:5.0;
  if(p.task==="task1"&&!/(overall|in general|mainly|it is clear)/i.test(text)&&ta>6.0)ta=6.0;
  var cc=links>=6&&paras.length>=4?7.0:links>=3&&paras.length>=3?6.5:paras.length>=2?6.0:5.0;
  var lr=uniqRatio>=0.55&&words>=p.minimum?7.0:uniqRatio>=0.45?6.5:uniqRatio>=0.35?6.0:5.5;
  var gra=(avgLen>=11&&avgLen<=26&&lowStart===0)?6.5:(avgLen>30||lowStart>2)?5.5:6.0;
  var overall=Math.round(((ta+cc+lr+gra)/4)*2)/2;overall=Math.max(4,Math.min(8.5,overall));
  var strengths=[],next=[];
  if(words>=p.minimum)strengths.push("You reached the minimum word count ("+words+" words).");else next.push("Write at least "+p.minimum+" words — you have "+words+".");
  if(paras.length>=4)strengths.push("Your essay has a clear paragraph structure.");else next.push("Use 4 paragraphs: introduction, two main points, conclusion.");
  if(links>=3)strengths.push("You used linking words such as however / moreover / for example.");else next.push("Add linking words: however, moreover, consequently, for example.");
  if(p.task==="task1"&&/(overall|in general|mainly|it is clear)/i.test(text))strengths.push("You included an overview of the main trends.");else if(p.task==="task1")next.push("Add an overview sentence (Overall, ... / In general, ...).");
  if(uniqRatio>=0.45)strengths.push("Your vocabulary has good variety.");else next.push("Try synonyms and academic words instead of repeating the same words.");
  if(lowStart>0)next.push("Check capital letters at the start of sentences ("+lowStart+" found).");
  if(!strengths.length)strengths.push("You started a response — keep developing it with examples.");
  return {estimated_band:overall,criteria:[{name:taName,band:ta,evidence:words+" words · target "+p.minimum+" · "+paras.length+" paragraphs"},{name:"Coherence & Cohesion",band:cc,evidence:links+" linking expressions found"},{name:"Lexical Resource",band:lr,evidence:" vocabulary variety "+Math.round(uniqRatio*100)+"%"},{name:"Grammar Range & Accuracy",band:gra,evidence:"average sentence length "+Math.round(avgLen)+" words"}],summary:"Built-in IELTS checker estimate based on length, structure, linking words, vocabulary variety and sentence control. It is not an official band.",strengths:strengths,next_steps:next};
}
function showWritingReport(a,source){
  var band=Number(a.estimated_band||a.band||a.overallBand);if(!Number.isFinite(band)){toast("No estimated band returned.");return;}
  var x={id:"w"+Date.now(),skill:"Writing",title:wp.title,date:new Date().toISOString(),estimatedBand:band,assessment:a,official:false,source:source};S.attempts.unshift(x);save();
  var cs=(a.criteria||[]).map(function(c){return '<div class="criterion-row"><span>'+esc(c.name)+'</span><b>'+Number(c.band).toFixed(1)+'</b><small>'+esc(c.evidence||"")+'</small></div>';}).join("");
  app.innerHTML='<section class="assessment-hero"><div><span class="eyebrow">'+esc(source.toUpperCase())+' · UNOFFICIAL ESTIMATE</span><h1>'+esc(x.title)+'</h1></div><div class="assessment-band"><span>ESTIMATED TASK BAND</span><b>'+band.toFixed(1)+'</b></div></section><div class="surface assessment-section"><span class="eyebrow">IELTS CRITERIA</span><div class="criteria-list">'+cs+'</div><p>'+esc(a.summary||"")+'</p><h3>Strengths</h3><p>'+esc((a.strengths||[]).join(" · "))+'</p><h3>Next steps</h3><p>'+esc((a.next_steps||[]).join(" · "))+'</p>'+(source==="Built-in checker"?'<p class="ai-note">Built-in checker used. For full AI feedback, paste a personal OpenAI key in Settings, or run the server with OPENAI_API_KEY.</p>':"")+'</div><button class="btn btn-primary" data-page="results">My results \u2192</button>';
  window.scrollTo(0,0);
}
function aiWritingOnline(text){
  if(!confirm("Send your essay to OpenAI for AI feedback?"))return;
  var b=document.querySelector('[data-action="eval-write"]');if(b){b.disabled=true;b.textContent="Assessing\u2026";}
  fetch("https://api.openai.com/v1/chat/completions",{method:"POST",headers:{"Content-Type":"application/json","Authorization":"Bearer "+personalKey()},body:JSON.stringify({model:"gpt-4o-mini",response_format:{type:"json_object"},messages:[{role:"system",content:"You are an IELTS examiner. Return JSON only: estimated_band, criteria [{name,band,evidence}], summary, strengths [], next_steps []. Bands are unofficial estimates."},{role:"user",content:"Task: "+wp.task+"\nPrompt: "+wp.prompt+"\nResponse:\n"+text}]})}).then(function(r){return r.json().then(function(x){if(!r.ok)throw Error((x.error&&x.error.message)||"AI request failed");return JSON.parse(x.choices[0].message.content);});}).then(function(a){showWritingReport(a,"AI estimate");}).catch(function(e){toast(e.message||"AI failed — use the built-in checker.");if(b){b.disabled=false;b.textContent="Request AI feedback \u2192";}});
}
function getPrompt(id){return C.writingPrompts.find(function(p){return p.id===id;});}
var QUIZ_QS=[
  {q:"Как к вам обращаться?",opts:[]},
  {q:"Ваш email",opts:[]},
  {q:"Ваш текущий уровень IELTS?",opts:["Начальный (4.0–5.0)","Средний (5.5–6.5)","Продвинутый (7.0+)"]},
  {q:"Какой банд нужен для цели?",opts:["6.0","6.5","7.0","7.5+"]},
  {q:"Когда запланирован экзамен?",opts:["Через 2–4 недели","Через 1–2 месяца","Через 3+ месяца","Ещё не знаю"]},
  {q:"Какая секция сложнее всего?",opts:["Listening","Reading","Writing","Speaking"]},
  {q:"Сколько времени в день готовы заниматься?",opts:["До 30 мин","30–60 мин","1–2 часа","2+ часа"]},
  {q:"Цель сдачи?",opts:["Поступление в вуз","Иммиграция / работа","Саморазвитие","Другое"]}
];
var QUIZ_STEP=0,QUIZ_ANS={},wheelTick=null;
var MINI={answers:{},name:"",startedAt:0};
var miniAudio={idx:0,audio:null,playing:false,files:[]};
function miniSaveState(step){
  try{localStorage.setItem('fp.miniState',JSON.stringify({step:step,name:MINI.name,answers:MINI.answers,startedAt:MINI.startedAt,savedAt:Date.now()}));}catch(e){}
}
function miniLoadState(){try{return JSON.parse(localStorage.getItem('fp.miniState')||'null');}catch(e){return null;}}
function miniQuestions(){
  var t=tests.find(function(x){return x.id==="listen-course-01";})||tests[0];
  return {test:t,qs:t?t.questions.slice(0,5):[]};
}
function finishOnboarding(){
  try{localStorage.setItem('fp.funnel','v2');localStorage.removeItem('fp.stage');localStorage.removeItem('fp.quizState');}catch(e){}
  if(MINI.name){S.profile=S.profile||{};if(!S.profile.name)S.profile.name=MINI.name;save();}
}
function onboarding(){
  document.body.classList.add("in-funnel");
  var st=miniLoadState();
  if(st&&st.step==="mock"){MINI.name=st.name||"";MINI.answers=st.answers||{};renderMiniMock();return;}
  if(st&&st.step==="done"){MINI.name=st.name||"";MINI.answers=st.answers||{};renderMiniDone(st);return;}
  app.innerHTML='<section class="quiz-page"><div class="quiz-card mini-card"><div class="quiz-head"><span class="quiz-kicker">Alioth · Быстрый старт</span><h2>Как к вам обращаться?</h2><p class="mini-sub">2 минуты — и вы уже делаете первое задание. Цель по IELTS и дату экзамена добавите позже в профиле.</p></div><div class="quiz-body"><input id="quizName" type="text" placeholder="Ваше имя" autocomplete="given-name" style="padding:14px;width:100%;border:1px solid var(--border);border-radius:12px;margin-top:6px"></div><div class="quiz-foot"><button class="btn btn-primary btn-wide" data-action="onboard-next">Далее →</button></div><button class="link-button" data-action="onboard-skip">Пропустить — позже в профиле</button></div></section>';
  var inp=document.getElementById('quizName');if(inp)setTimeout(function(){inp.focus();},60);
}
function renderMiniReady(){
  document.body.classList.add("in-funnel");
  app.innerHTML='<section class="quiz-page"><div class="quiz-card mini-card"><div class="quiz-head"><span class="quiz-kicker">Alioth · Мини-тест</span><h2>Ваш старт готов, '+esc(MINI.name||"")+'!</h2><p class="mini-sub">5 вопросов по Listening (Section 1) — около 2 минут. Без регистрации и без обязательств: цель и дату экзамена вы укажете позже в профиле.</p></div><div class="mini-ready-list"><span>🎧 Аудио с двумя голосами</span><span>✏️ Пропуски прямо в тексте</span><span>✓ Разбор ошибок сразу после</span></div><div class="quiz-foot"><button class="btn btn-primary btn-wide" data-action="mini-start">Начать мини-тест →</button></div><button class="link-button" data-action="mini-skip">Пропустить мини-тест</button></div></section>';
}
function renderMiniMock(){
  document.body.classList.add("in-funnel");
  var m=miniQuestions(),t=m.test,qs=m.qs;
  var rows=qs.map(function(q,k){
    var gn=k,val=MINI.answers[gn];
    var ctrl='';
    if(q.type==="fill"){
      var segs=String(q.q||'').split(/_{3,}/).map(esc);
      ctrl='<span class="pq-text">'+segs.join('<input class="fill-answer pq-blank" data-mini-q="'+gn+'" type="text" autocomplete="off" value="'+esc(val==null?"":val)+'">')+'</span>';
    }else{
      ctrl='<div class="pq-opts mini-opts">'+(q.options||[]).map(function(o,j){
        return '<button class="pq-opt '+(val===j?'chosen':'')+'" data-action="mini-ans" data-q="'+gn+'" data-index="'+j+'"><span class="pq-letter">'+String.fromCharCode(65+j)+'</span><span>'+esc(o)+'</span></button>';
      }).join('')+'</div>';
    }
    return '<div class="pq-row mini-row"><span class="pq-num">'+(gn+1)+'</span><span class="pq-text">'+esc(q.q)+'</span></div>'+ctrl;
  }).join("");
  app.innerHTML='<section class="quiz-page mini-page"><div class="mini-top"><span class="skill-chip">LISTENING · MINI-MOCK</span><b>'+esc(t.title)+'</b><span class="mini-count" id="miniCount">0 / 5</span></div>'
    +'<div class="listen-player mini-player"><div class="lp-row"><button class="lp-btn lp-main mini-play-btn" data-action="mini-play">▶ Play audio</button></div><div class="listen-status" id="miniStatus">Section 1 · press Play, then answer questions 1–5</div></div>'
    +'<div class="paper-sheet pq-sheet mini-sheet"><div class="pq-sec">SECTION 1</div><div class="pq-range">Questions 1\u20135</div><div class="pq-title">'+esc((t.sections[0].title||'').replace(/^.*?· /,'').toUpperCase())+'</div>'
    +'<div class="pq-group"><p class="pq-instr">Complete the notes below. Write NO MORE THAN THREE WORDS AND/OR A NUMBER for each answer.</p>'+rows+'</div></div>'
    +'<button class="btn btn-primary btn-wide mini-submit" data-action="mini-submit">Завершить мини-тест →</button></section>';
  miniUpdateCount();
}
function miniUpdateCount(){
  var done=Object.keys(MINI.answers||{}).filter(function(k){return MINI.answers[k]!==""&&MINI.answers[k]!=null;}).length;
  var el=document.getElementById('miniCount');if(el)el.textContent=done+" / 5";
}
function miniPlayToggle(){
  var m=miniQuestions();
  if(miniAudio.playing){miniStopAudio();return;}
  miniStopAudio();
  miniAudio.files=sectionAudioFiles(m.test.sections[0]);miniAudio.idx=0;miniAudio.playing=true;
  var btn=document.querySelector('[data-action="mini-play"]');if(btn)btn.textContent="⏸ Stop";
  miniPlayNext();
}
function miniPlayNext(){
  if(!miniAudio.playing)return;
  if(miniAudio.idx>=miniAudio.files.length){miniStopAudio();return;}
  if(audioBase===null){
    if(!miniAudio.probing){miniAudio.probing=true;var pf=String(miniAudio.files[miniAudio.idx]).replace(/^audio\//,"");fetch("audio/"+pf,{method:"HEAD",cache:"no-store"}).then(function(r){audioBase=r.ok?"audio/":"";miniAudio.probing=false;miniPlayNext();}).catch(function(){audioBase="";miniAudio.probing=false;miniPlayNext();});}
    return;
  }
  var file=String(miniAudio.files[miniAudio.idx]).replace(/^audio\//,"");
  var a=new Audio((audioBase||"")+file);miniAudio.audio=a;miniAudio.alt=false;
  var stage=0;
  function fail(){
    if(stage===0){stage=1;miniAudio.alt=true;a.src=(audioBase==="audio/")?file:"audio/"+file;try{a.load();}catch(e){}var pr=a.play();if(pr&&pr.catch)pr.catch(function(){if(stage===1){stage=2;miniAudio.idx++;setTimeout(miniPlayNext,180);}});return;}
    if(stage===1){stage=2;miniAudio.idx++;setTimeout(miniPlayNext,180);}
  }
  a.onended=function(){miniAudio.idx++;setTimeout(miniPlayNext,180);};
  a.onerror=fail;
  a.play().catch(fail);
}
function miniStopAudio(){
  miniAudio.playing=false;
  if(miniAudio.audio){try{miniAudio.audio.pause();}catch(e){}miniAudio.audio=null;}
  var btn=document.querySelector('[data-action="mini-play"]');if(btn)btn.textContent="▶ Play audio";
  var st=document.getElementById('miniStatus');if(st)st.textContent="Section 1 · press Play, then answer questions 1–5";
}
function finishMini(){
  miniStopAudio();
  var m=miniQuestions(),qs=m.qs,score=0;
  qs.forEach(function(q,k){if(isCorrect(q,MINI.answers[k]))score++;});
  var estBand=band(m.test||{rawBand:[[38,9],[35,8.5],[32,8],[30,7.5],[27,7],[23,6.5],[19,6],[15,5.5],[13,5],[10,4.5],[7,4],[4,3.5]]},score*8);
  var state={step:'done',name:MINI.name,answers:MINI.answers,score:score,total:qs.length,band:estBand,finishedAt:Date.now()};
  try{localStorage.setItem('fp.miniState',JSON.stringify(state));}catch(e){}
  finishOnboarding();
  renderMiniDone(state);
}
function renderMiniDone(state){
  document.body.classList.add("in-funnel");
  var m=miniQuestions(),qs=m.qs;
  var review=qs.map(function(q,k){
    var ok=isCorrect(q,state.answers[k]);
    return '<details class="review-item '+(ok?'correct':'incorrect')+'"'+(ok?'':' open')+'><summary><span class="review-mark">'+(ok?'✓':'×')+'</span><span class="review-question"><b>Q'+(k+1)+' · '+esc(q.q)+'</b><small>'+esc(L('Your answer: ','Ваш ответ: ','Javobingiz: '))+' '+esc(ansText(q,state.answers[k]))+'</small></span><strong>'+esc(correctText(q))+'</strong></summary><div class="review-why">'+esc(q.why||'')+'</div></details>';
  }).join("");
  var rec;
  if(state.score>=4)rec=L("Strong start. Next: a full Listening Mock 01 (30 min) or a Reading mock to keep momentum.","Сильный старт. Следующий шаг: полный Listening Mock 01 (30 мин) или Reading — для темпа.","Ajoyib boshlanish. Keyingi qadam: to‘liq Listening Mock 01 (30 daqiqa) yoki Reading.");
  else if(state.score===3)rec=L("Good base. Focus on the questions below, then try Listening Section 2 in the full mock.","Хорошая база. Разберите ошибки ниже и попробуйте Section 2 в полном моке.","Yaxshi baza. Quyidagi xatolarni tahlil qiling va to‘liq mockda Section 2 ni sinab ko‘ring.");
  else rec=L("Let’s build the base: start with the full Listening Mock 01, Section 1, then add due words to Vocabulary.","Начнём с базы: полный Listening Mock 01, Section 1, затем добавьте слова в словарь.","Bazadan boshlaymiz: to‘liq Listening Mock 01, Section 1, keyin so‘zlarni lug‘atga qo‘shing.");
  app.innerHTML='<section class="quiz-page mini-page"><div class="quiz-card mini-result"><span class="quiz-kicker">Alioth · Первый результат</span>'
    +'<div class="mini-score"><b>'+state.score+' / '+state.total+'</b><span>≈ Band '+Number(state.band).toFixed(1)+' · '+t('mvp.preliminary')+'</span></div>'
    +'<p class="mini-sub">'+esc(rec)+'</p>'
    +'<div class="mini-review">'+review+'</div>'
    +'<div class="mini-next"><button class="btn btn-primary full-width" data-action="start-test" data-id="listen-course-01">Слушать полный Listening Mock 01 →</button>'
    +'<button class="btn btn-outline full-width" data-page="plan">Открыть Study Plan →</button>'
    +'<button class="link-button" data-page="profile">Цель, дата экзамена и время — позже в профиле →</button></div>'
    +'<p class="mini-note">'+esc(t('misc.provenanceDet'))+'</p></div></section>';
}
function quiz(){
  document.body.classList.add("in-funnel");
  if(QUIZ_STEP>=QUIZ_QS.length){if(localStorage.getItem('fp.funnel')==='v2'){planResult();return;}saveProfile();planLoading();return;}
  var q=QUIZ_QS[QUIZ_STEP];
  var prog=Math.round((QUIZ_STEP/QUIZ_QS.length)*100);
  var isLast=QUIZ_STEP===QUIZ_QS.length-1;
  var optsHtml="";
  if(q.opts.length){optsHtml=q.opts.map(function(o,i){return '<button class="quiz-opt" data-action="quiz-ans" data-index="'+i+'">'+esc(o)+'</button>';}).join("");}
  else if(QUIZ_STEP===0){optsHtml='<input id="quizName" type="text" placeholder="Ваше имя" autocomplete="given-name" style="padding:14px;width:100%;border:1px solid var(--border);border-radius:12px;margin-top:6px">';}
  else{optsHtml='<input id="quizEmail" type="email" placeholder="your@gmail.com" autocomplete="email" style="padding:14px;width:100%;border:1px solid var(--border);border-radius:12px;margin-top:6px">';}
  app.innerHTML='<section class="quiz-page"><div class="quiz-card"><div class="quiz-head"><span class="quiz-kicker">Alioth · Персональный план</span><h2>'+q.q+'</h2><div class="quiz-prog"><div class="quiz-prog-bar" style="width:'+prog+'%"></div></div><span class="quiz-num">Шаг '+(QUIZ_STEP+1)+' из '+QUIZ_QS.length+'</span></div><div class="quiz-body">'+optsHtml+'</div><div class="quiz-foot">'+(QUIZ_STEP>0?'<button class="btn btn-outline" data-action="quiz-back">← Назад</button>':'')+'<button class="btn btn-primary btn-wide" data-action="quiz-next">'+(isLast?'Крутить барабан →':'Далее →')+'</button></div></div></section>';
}
function quizNext(){
  var q=QUIZ_QS[QUIZ_STEP];
  if(q.opts.length){
    var sel=document.querySelector('.quiz-opt.selected');
    if(!sel){toast("Выберите вариант");return;}
    QUIZ_ANS[QUIZ_STEP]=sel.textContent.trim();
  }else if(QUIZ_STEP===0){
    var nm=document.getElementById("quizName");
    if(!nm||(nm.value||"").trim().length<2){toast("Введите имя, как к вам обращаться");return;}
    QUIZ_ANS[QUIZ_STEP]=nm.value.trim();
  }else{
    var e=document.getElementById("quizEmail");
    if(!e||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.value||"")){toast("Введите корректный email");return;}
    QUIZ_ANS[QUIZ_STEP]=e.value.trim();
  }
  QUIZ_STEP++;
  try{localStorage.setItem('fp.quizState',JSON.stringify({step:QUIZ_STEP,ans:QUIZ_ANS}));}catch(e){}
  quiz();
}
function quizAns(i){
  document.querySelectorAll('.quiz-opt').forEach(function(x){x.classList.remove('selected');});
  var b=document.querySelector('.quiz-opt[data-index="'+i+'"]');
  if(b)b.classList.add('selected');
}
function saveProfile(){
  try{
    S.profile=S.profile||{};
    S.profile.name=QUIZ_ANS[0]||"Участник";
    S.profile.email=QUIZ_ANS[1]||"";
    S.profile.level=QUIZ_ANS[2]||"";
    S.profile.target=QUIZ_ANS[3]||"7.0";
    S.profile.goal=QUIZ_ANS[7]||"";
    save();
    localStorage.setItem('fp.quizDone','1');
  }catch(e){}
}
function wheel(){
  document.body.classList.add("in-funnel");
  try{localStorage.setItem('fp.stage','wheel');}catch(e){}
  var segs=[["20%",22.5],["50%",67.5],["30%",112.5],["100%",157.5],["20%",202.5],["50%",247.5],["30%",292.5],["100%",337.5]]
    .map(function(x){return '<span class="wheel-seg '+(x[0]==="100%"?"wheel-seg-win":"")+'" style="transform:rotate('+x[1]+'deg) translateY(-92px) rotate(-'+x[1]+'deg)">'+x[0]+'</span>';}).join('');
  app.innerHTML='<section class="wheel-page"><div class="wheel-card"><div class="wheel-head"><span class="quiz-kicker">Alioth · Ваш результат</span><h2>Крутите барабан</h2><p>Скидки 20%, 50%, 30% и 100% — ваш приз уже ждёт</p></div><div class="wheel-wrap" id="wheelWrap"><div class="wheel" id="wheel">'+segs+'<span class="wheel-hub">ALIOTH</span></div><div class="wheel-pointer"></div></div><button class="btn btn-primary btn-wide" id="wheelSpin" style="margin-top:20px">Крутить барабан</button></div></section>';
  document.getElementById("wheelSpin").onclick=spinWheel;
}
var wheelSpinning=false;
function spinWheel(){
  if(wheelSpinning)return;
  wheelSpinning=true;
  var btn=document.getElementById("wheelSpin");
  btn.disabled=true;btn.textContent="Крутится…";
  var wrap=document.getElementById("wheelWrap");
  if(wrap)wrap.classList.add("spinning");
  var wheel=document.getElementById("wheel");
  var deg=360*6+22.5; /* pointer stops in the 100% sector */
  wheel.style.transition="transform 4.2s cubic-bezier(.12,1.08,.32,1)";
  wheel.style.transform="rotate("+deg+"deg)";
  setTimeout(function(){if(wrap)wrap.classList.remove("spinning");showSale();},4300);
}
function showSale(){
  document.body.classList.add("in-funnel");
  try{localStorage.setItem('fp.stage','sale');}catch(e){}
  var P=S.profile||{};
  var name=QUIZ_ANS[0]||P.name||"Участник";
  var target=QUIZ_ANS[3]||P.target||"7.0";
  var cols=["#a855f7","#ff4d4d","#0d9488","#f59e0b","#2563eb","#16a34a","#ec4899"];
  var bits="";
  for(var i=0;i<48;i++){
    var ang=(Math.PI*2*i/48)+(Math.random()-.5)*.22;
    var dist=150+Math.random()*240;
    var dx=Math.round(Math.cos(ang)*dist),dy=Math.round(Math.sin(ang)*dist)-40;
    var rot=Math.round((Math.random()-.5)*900);
    var col=cols[i%cols.length];
    var sz=7+Math.round(Math.random()*8);
    var rnd=i%3===0?"50%":"2px";
    bits+='<i style="--dx:'+dx+'px;--dy:'+dy+'px;--rot:'+rot+'deg;background:'+col+';width:'+sz+'px;height:'+sz+'px;border-radius:'+rnd+';animation-delay:'+(Math.random()*.18).toFixed(2)+'s"></i>';
  }
  app.innerHTML='<section class="sale-page"><div class="sale-card"><div class="sale-burst" id="saleBurst" aria-hidden="true"><div class="sale-shock"></div><div class="sale-boom-text">100%</div><div class="sale-confetti">'+bits+'</div></div><div class="sale-head"><span class="sale-kicker">Alioth · Ваш результат</span><h1>Скидка <span id="salePct">0</span>%, '+esc(name)+'!</h1><p>Полный доступ к Alioth — 0 сум. Ниже — ваш персональный маршрут к банду '+esc(target)+'.</p></div><div class="sale-big"><div class="sale-price"><span class="sale-old">230 000 сум</span><b class="sale-new">0 сум</b></div><div class="sale-badge"><span id="saleBadgePct">0</span>% СКИДКА · БЕСПЛАТНЫЙ ДОСТУП</div></div><div class="sale-features"><div><span class="sale-check">✓</span><div><b>Персональный план к банду '+esc(target)+'</b><p>Пошаговый маршрут, сохранён в профиле</p></div></div><div><span class="sale-check">✓</span><div><b>300 полноразмерных мок-тестов</b><p>Listening · Reading · Writing · Speaking</p></div></div><div><span class="sale-check">✓</span><div><b>AI-проверка Writing и Speaking</b><p>Разбор по официальным критериям IELTS</p></div></div><div><span class="sale-check">✓</span><div><b>Гарантия результата</b><p>Прогресс и поддержка до нужного банда</p></div></div></div><div class="sale-actions"><button class="btn btn-primary btn-wide" data-action="sale-enter">Показать мой персональный план →</button></div></div></section>';
  setTimeout(function(){var b=document.getElementById("saleBurst");if(b)b.remove();},2200);
  if(saleTick)clearInterval(saleTick);
  var n=0;
  saleTick=setInterval(function(){
    n=Math.min(100,n+5);
    var a=document.getElementById("salePct"),b=document.getElementById("saleBadgePct");
    if(a)a.textContent=n;if(b)b.textContent=n;
    if(n>=100){clearInterval(saleTick);saleTick=null;}
  },45);
}
function planLoading(){
  document.body.classList.add("in-funnel");
  try{localStorage.setItem('fp.stage','loading');}catch(e){}
  app.innerHTML='<section class="plan-loading-page"><div class="plan-card"><div class="plan-head"><span class="plan-kicker">Alioth · Ваш персональный план</span><h2>Ваш план готовится…</h2><p>Строим персональный маршрут к целевому банду</p></div><div class="plan-load"><div class="plan-meter"><div class="plan-meter-ring"></div><b id="planPct">1%</b></div><div class="plan-bar"><div class="plan-bar-fill" id="planBar" style="width:1%"></div></div><p class="plan-step" id="planStep">Анализируем ваш уровень…</p></div></div></section>';
  if(planLoadTick)clearInterval(planLoadTick);
  var pct=1;
  function label(v){
    if(v<25)return "Анализируем ваш уровень…";
    if(v<50)return "Подбираем мок-тесты и задания…";
    if(v<75)return "Строим недельный маршрут…";
    if(v<100)return "Проверяем гарантию результата…";
    return "План готов ✓";
  }
  planLoadTick=setInterval(function(){
    pct++;
    if(pct>100)pct=100;
    var el=document.getElementById("planPct"),bar=document.getElementById("planBar"),st=document.getElementById("planStep");
    if(el)el.textContent=pct+"%";
    if(bar)bar.style.width=pct+"%";
    if(st)st.textContent=label(pct);
    if(pct>=100){clearInterval(planLoadTick);planLoadTick=null;setTimeout(function(){planResult();},250);}
  },100);
}
function planResult(){
  document.body.classList.add("in-funnel");
  try{localStorage.setItem('fp.funnel','v2');localStorage.removeItem('fp.stage');localStorage.removeItem('fp.quizState');}catch(e){}
  var P=S.profile||{};
  var name=QUIZ_ANS[0]||P.name||"Участник";
  var target=QUIZ_ANS[3]||P.target||"7.0";
  var level=QUIZ_ANS[2]||P.level||"Средний";
  var when=QUIZ_ANS[4]||"Ещё не знаю";
  var goal=QUIZ_ANS[7]||P.goal||"Саморазвитие";
  var weeks=when.indexOf("2–4")>=0?4:(when.indexOf("1–2")>=0?8:12);
  app.innerHTML='<section class="plan-page"><div class="plan-card"><div class="plan-head"><span class="plan-kicker">Alioth · Персональный план</span><h1>Ваш план готов, '+name+'!</h1><p>Целевой банд '+target+' · '+level+' · '+goal+'. Маршрут сохранён в профиле.</p></div><div class="plan-chart"><svg class="plan-curve" viewBox="0 0 700 300" preserveAspectRatio="none"><defs><linearGradient id="planGrad" x1="0" y1="1" x2="1" y2="0"><stop offset="0%" stop-color="#a855f7"/><stop offset="100%" stop-color="#ff4d4d"/></linearGradient></defs><path d="M 60 240 Q 220 220 420 100 T 640 40" fill="none" stroke="url(#planGrad)" stroke-width="5"/><circle cx="60" cy="240" r="6" fill="#fff"/><circle cx="420" cy="100" r="6" fill="#fff"/><circle cx="640" cy="40" r="6" fill="#fff"/><text x="34" y="262" font-size="12" fill="#64748b">'+level.charAt(0)+'.0</text><text x="406" y="122" font-size="12" fill="#64748b">'+target+'</text></svg></div><div class="plan-timeline"><div class="plan-tl-item"><div class="plan-tl-dot"></div><div><b>День 1</b><p>Определяем текущий уровень и сильные стороны.</p></div></div><div class="plan-tl-item"><div class="plan-tl-dot"></div><div><b>2 недели</b><p>Осваиваем структуру всех секций и ловушки экзамена.</p></div></div><div class="plan-tl-item"><div class="plan-tl-dot plan-tl-active"></div><div><b>1 месяц</b><p>Закрываем пробелы и отрабатываем стратегию решения.</p></div></div><div class="plan-tl-item"><div class="plan-tl-dot"></div><div><b>'+weeks+' недели</b><p>Финальная подготовка к экзамену.</p></div></div></div><div class="plan-includes"><h3>Что входит в план:</h3><div class="plan-inc-grid"><div class="plan-inc"><span class="plan-inc-ico">📝</span><div><b>300 полноразмерных мок-тестов</b><p>Все секции — Listening, Reading, Writing, Speaking.</p></div></div><div class="plan-inc"><span class="plan-inc-ico">🎯</span><div><b>Пошаговый план к целевому банду</b><p>Вы всегда знаете, что изучать дальше.</p></div></div><div class="plan-inc"><span class="plan-inc-ico">🤖</span><div><b>AI-проверка Writing и Speaking</b><p>Разбор ошибок по официальным критериям IELTS.</p></div></div></div></div><div class="plan-guarantee"><span class="plan-g-ico">✓</span><div><b>Гарантия результата</b><p>Если не будет прогресса — вернем деньги и оплатим пересдачу IELTS.</p></div></div><div class="plan-actions"><button class="btn btn-primary btn-wide" data-action="plan-get-access">Получить доступ к плану →</button><button class="btn btn-outline btn-wide" data-page="home">Вернуться дому</button></div></div></section>';
}
function planGetAccess(){pricing();}
function pricing(){document.body.classList.add("in-funnel");
  var end=new Date(new Date().getFullYear(),11,31,23,59,59).getTime();
  function left(){var r=end-Date.now();if(r<0)r=0;var h=Math.floor(r/3600000)%24,m=Math.floor(r/60000)%60,s=Math.floor(r/1000)%60;return String(h).padStart(2,"0")+":"+String(m).padStart(2,"0")+":"+String(s).padStart(2,"0");}
  app.innerHTML='<section class="pricing-page"><div class="pricing-top"><div class="pricing-countdown"><span class="pc-label">Скидка истекает через</span><b id="pcTimer">'+left()+'</b></div><div class="pricing-social"><span class="ps-ico">🔥</span><span id="pcSocial">129</span> человек начали подготовку с Alioth за последний час</div></div><div class="pricing-cards"><div class="pricing-card"><div class="pc-head"><span class="pc-tag">Популярно</span><h3>3 месяца</h3><p class="pc-sub">Рекомендуем для стабильного результата</p></div><div class="pc-price"><b>2 600 сум</b><small>/ день · было 4 600 сум</small><span class="pc-discount">-50%</span></div><div class="pc-features"><div><span>✓</span><p>300 мок-тестов всех секций</p></div><div><span>✓</span><p>Пошаговый план к целевому банду</p></div><div><span>✓</span><p>AI-проверка Writing и Speaking</p></div><div><span>✓</span><p>Гарантия возврата денег</p></div></div><button class="btn btn-primary btn-wide" data-action="pricing-buy">Получить план</button></div><div class="pricing-card pc-featured"><div class="pc-badge">Рекомендуем вам</div><div class="pc-head"><span class="pc-tag pc-tag-hot">Хит Нового года</span><h3>12 месяцев</h3><p class="pc-sub">Максимальная скидка и гарантия результата</p></div><div class="pc-price"><b>1 700 сум</b><small>/ день · было 3 500 сум</small><span class="pc-discount pc-discount-hot">-52%</span></div><div class="pc-features"><div><span>✓</span><p>Все из тарифа 3 месяца</p></div><div><span>✓</span><p>Индивидуальный куратор</p></div><div><span>✓</span><p>Сертификат Alioth MOCK</p></div><div><span>✓</span><p>Гарантия результата 12 мес.</p></div></div><button class="btn btn-primary btn-wide" data-action="pricing-buy" style="background:linear-gradient(135deg,#ff4d4d,#a855f7);border:none">Получить план</button></div><div class="pricing-card"><div class="pc-head"><h3>1 месяц</h3><p class="pc-sub">Быстрый старт и диагностика</p></div><div class="pc-price"><b>5 500 сум</b><small>/ день · было 11 000 сум</small><span class="pc-discount">-50%</span></div><div class="pc-features"><div><span>✓</span><p>Доступ к всем мок-тестам</p></div><div><span>✓</span><p>Базовый план подготовки</p></div></div><button class="btn btn-outline btn-wide" data-action="pricing-buy">Начать</button></div></div><div class="pricing-foot"><div class="pf-trust"><span class="pf-ico">🕑</span><span>Защищено Cloudflare · VISA · MasterCard</span></div><div class="pf-reviews"><span class="pf-ico">⭐</span><span>4.8 из 5 · 2 847 отзывов · 700 000+ выбор пользователей · 10 000+ 5★</span></div><p class="pf-note">Никаких обязательств. Отмените в любое время.</p><button class="link-button pricing-back" data-page="home">← Вернуться на главную</button></div></section>';
  if(pricingTick)clearInterval(pricingTick);
  pricingTick=setInterval(function(){var el=document.getElementById("pcTimer");if(el)el.textContent=left();},1000);
}
function updateWritePace(){var el=document.getElementById("writePace");if(!el)return;var d=S.drafts[wp&&wp.id]||{text:""},n=wc(d.text),mins=Math.max(1,Math.round((Date.now()-(writeStart||Date.now()))/60000));el.textContent=n+" words · ~"+Math.round(n/mins)+" w/min";}
var writeStart=0;
function editor(){writeStart=Date.now();var p=wp,d=S.drafts[p.id]||{text:""},text=d.text||"";app.innerHTML='<div class="studio-top"><button class="back-link" data-action="write-back">← Prompt library</button></div><div class="writing-workspace"><section class="writing-brief"><span class="eyebrow">'+p.kind.toUpperCase()+' · '+p.type.toUpperCase()+'</span><h1>'+esc(p.title)+'</h1><div class="task-prompt">'+esc(p.prompt)+'</div>'+(p.visual?chartSVG(p.visual):"")+'<div class="minimum-note">At least '+p.minimum+' words · '+p.minutes+' minutes</div>'+'<details class="band-checklist"><summary>'+L("Band 5–9 descriptor checklist","Чек-лист критериев Band 5–9")+'</summary>'
  +'<div><b>5.0</b> '+L("Answers the task in a basic way; limited cohesion, simple vocabulary, frequent errors.","Базовое выполнение; простые связки, ограниченная лексика, частые ошибки.")+'</div>'
  +'<div><b>6.0</b> '+L("Clear position, organised paragraphs, sufficient vocabulary, understandable despite errors.","Ясная позиция, логичные абзацы, достаточная лексика, ошибки не мешают пониманию.")+'</div>'
  +'<div><b>7.0</b> '+L("Clear progression, ideas extended with examples, less common lexis with control, mostly error-free sentences.","Чёткое развитие идей с примерами, точная лексика, в основном безошибочные предложения.")+'</div>'
  +'<div><b>8.0+</b> '+L("Fully developed argument, wide precise vocabulary, smooth cohesion, flexibility and accuracy.","Полностью раскрытый аргумент, широкая точная лексика, естественная связность.")+'</div></details>'
  +'<div class="rubric-mini"><div>01 · '+(p.task==="task1"?"Task Achievement":"Task Response")+'</div><div>02 · Coherence & Cohesion</div><div>03 · Lexical Resource</div><div>04 · Grammar Range & Accuracy</div></div></section><section class="editor-panel"><div class="editor-top"><span class="eyebrow">'+t('writing.yourResponse')+'</span><button class="focus-btn" data-action="focus-mode">⛶</button><span class="write-pace" id="writePace">0 words</span><button data-action="timer">Start '+p.minutes+' min timer</button><b id="writeClock"></b></div><textarea id="essay" class="essay-editor" placeholder="Start writing… Your draft saves in this browser.">'+esc(text)+'</textarea><div class="editor-bottom"><div class="word-count"><b id="wordCount">'+wc(text)+'</b> words</div><div class="editor-actions"><button data-action="clear-draft" class="btn btn-outline">Clear</button><button data-action="eval-write" class="btn btn-primary">'+t('speaking.requestFeedback2')+'</button></div></div></section></div>';}
function writeScore(){var d=S.drafts[wp.id],text=d&&d.text||"";if(wc(text)<70){toast(t('writing.minWords70'));return;}if(!csrf){if(personalKey()){aiWritingOnline(text);return;}showWritingReport(localWritingAssessment(wp,text),"Built-in checker");return;}if(!confirm("Send your response for an unofficial AI assessment?"))return;var b=document.querySelector('[data-action="eval-write"]');b.disabled=true;b.textContent="Assessing…";fetch("/api/evaluate/writing",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json","X-CSRF-Token":csrf},body:JSON.stringify({type:wp.task,prompt:wp.prompt,response:text})}).then(function(r){return r.json().then(function(x){if(!r.ok)throw Error(x.error);return x.assessment;});}).then(function(a){var x={id:"w"+Date.now(),skill:"Writing",title:wp.title,date:new Date().toISOString(),estimatedBand:Number(a.estimated_band||a.band||a.overallBand),assessment:a,official:false};if(!Number.isFinite(x.estimatedBand))throw Error("No band returned.");S.attempts.unshift(x);save();var cs=(a.criteria||[]).map(function(c){return '<div class="criterion-row"><span>'+esc(c.name)+'</span><b>'+Number(c.band).toFixed(1)+'</b><small>'+esc(c.evidence||"")+'</small></div>';}).join("");app.innerHTML='<section class="assessment-hero"><div><span class="eyebrow">AI FEEDBACK · UNOFFICIAL ESTIMATE</span><h1>'+esc(x.title)+'</h1></div><div class="assessment-band"><span>ESTIMATED TASK BAND</span><b>'+x.estimatedBand.toFixed(1)+'</b></div></section><div class="surface assessment-section"><span class="eyebrow">IELTS CRITERIA</span><div class="criteria-list">'+cs+'</div><p>'+esc(a.summary||"")+'</p><h3>Strengths</h3><p>'+esc((a.strengths||[]).join(" · "))+'</p><h3>Next steps</h3><p>'+esc((a.next_steps||[]).join(" · "))+'</p></div><button class="btn btn-primary" data-page="results">My results →</button>';}).catch(function(e){toast(e.message||"Assessment failed.");b.disabled=false;b.textContent="Request AI feedback →";});}
function writing(){
  if(wp){var p=wp,d=S.drafts[p.id]||{text:""};app.innerHTML='<button class="back-link" data-action="write-back">'+t('writing.backToPromptsShort')+'</button><div class="writing-workspace"><section class="writing-brief"><span class="eyebrow">'+p.kind+' · '+p.type+'</span><h1>'+esc(p.title)+'</h1><p>'+esc(p.prompt)+'</p>'+(p.visual?chartSVG(p.visual):"")+'<p>At least '+p.minimum+' words · '+p.minutes+' minutes</p><details class="band-checklist"><summary>'+L("Band 5–9 descriptor checklist","Чек-лист критериев Band 5–9")+'</summary><div><b>5.0</b> '+L("Basic task answer; limited cohesion, simple vocabulary, frequent errors.","Базовый ответ; простые связки, ограниченная лексика, частые ошибки.")+'</div><div><b>6.0</b> '+L("Clear position, organised paragraphs, sufficient lexis, errors do not impede meaning.","Ясная позиция, логичные абзацы, достаточная лексика, ошибки не мешают смыслу.")+'</div><div><b>7.0</b> '+L("Extended ideas with examples, precise lexis, mostly error-free sentences.","Развитые идеи с примерами, точная лексика, в основном безошибочные предложения.")+'</div><div><b>8.0+</b> '+L("Fully developed argument, wide accurate vocabulary, smooth cohesion.","Полностью раскрытый аргумент, широкая точная лексика, естественная связность.")+'</div></details><details class="band-checklist"><summary>'+t('misc.sampleCompare')+'</summary><p>'+esc(t('misc.sampleCompareNote'))+'</p><div><b>6.0</b> '+esc(t('misc.sample6'))+'</div><div><b>7.0</b> '+esc(t('misc.sample7'))+'</div></details><div class="rubric-mini">'+t('writing.coherence')+' · '+t('writing.lexical')+' · '+t('writing.grammar')+'</div></section><section class="editor-panel"><div class="editor-top"><span>'+t('writing.yourResponse')+'</span><button class="focus-btn" data-action="focus-mode">⛶</button><span class="write-pace" id="writePace">'+wc(d.text)+' words</span><button data-action="timer">'+t('writing.timer',{min:p.minutes})+'</button><b id="writeClock"></b></div><textarea id="essay" class="essay-editor" placeholder="'+L("Start writing…","Начните писать…","Yozishni boshlang…")+'" >'+esc(d.text||"")+'</textarea><div class="editor-bottom"><span><b id="wordCount">'+wc(d.text)+'</b> words · target '+p.minimum+'</span><button class="btn btn-outline" data-action="clear-draft">'+t('writing.clear')+'</button><button class="btn btn-primary" data-action="eval-write">'+t('writing.requestFeedback')+'</button></div></section></div>';return;}
  var all=C.writingPrompts||[],items=all.filter(function(x){return x.task===wf;}),n1=all.filter(function(x){return x.task==="task1";}).length,n2=all.length-n1;
  if(wcat!=="All")items=items.filter(function(x){return (x.kind+x.type).toLowerCase().indexOf(wcat.toLowerCase())>=0;});
  if(wq)items=items.filter(function(x){return (x.title+x.prompt).toLowerCase().indexOf(wq.toLowerCase())>=0;});
  var cats=(wf==="task1"?["All","line graph","bar chart","pie chart","table","map","process"]:["All","Opinion","Discussion","Advantages","Problem","Two-part"]).map(function(x){return '<button class="filter-pill" data-action="wcat" data-value="'+x+'">'+x+'</button>';}).join("");
  var cards=items.map(function(x){return '<article class="prompt-card"><span class="prompt-tag">'+x.kind.toUpperCase()+' · '+x.type+'</span><h3>'+esc(x.title)+'</h3>'+(x.visual?'<div class="prompt-visual">'+chartSVG(x.visual)+'</div>':"")+'<p>'+esc(x.prompt)+'</p><div class="prompt-card-foot"><span>'+x.minutes+' min · '+x.minimum+' words</span><button data-action="open-write" data-id="'+x.id+'">'+t('common.next')+' →</button></div></article>';}).join("");
  app.innerHTML=heading(t('writing.kicker'),t('writing.title'),t('writing.subtitle'),'<span class="library-count"><b>'+all.length+'</b><small>'+t('writing.prompts')+'</small></span>')+'<section class="writing-banner"><div><span class="eyebrow">BUILD A BETTER RESPONSE</span><h2>Practise with purpose.<br><em>Improve one step at a time.</em></h2><p>Task 1 visuals, letters and Task 2 essays.</p></div><div class="banner-stat"><b>'+n1+'</b><span>TASK 1</span><b>'+n2+'</b><span>TASK 2</span></div></section><label class="search-field"><span>⌕</span><input id="writeSearch" placeholder="'+t('writing.searchPlaceholder')+'" value="'+esc(wq)+'"></label><div class="task-switch"><button data-action="wtask" data-value="task1">Task 1 · '+n1+' '+t('writing.prompts')+'</button><button data-action="wtask" data-value="task2">Task 2 · '+n2+' '+t('writing.prompts')+'</button></div><div class="filter-row">'+cats+'<span>'+items.length+' '+t('writing.promptsCount')+'</span></div><div class="prompt-grid">'+cards+'</div>';
}
function speaking(){
  var cues=C.speakingCues||[],tops=C.speakingPart1||[],c=cues[ci]||cues[0],topic=tops[ci%tops.length];
  var topics=tops.map(function(x,i){return '<option value="'+i+'" '+(ci%tops.length===i?"selected":"")+'>'+esc(x[0])+'</option>';}).join("");
  var matches=cues.filter(function(x){return (ccat==="All"||x.category===ccat)&&(!cq||(x.title+x.category).toLowerCase().indexOf(cq.toLowerCase())>=0);});
  var cueList=matches.map(function(x){var i=cues.indexOf(x);return '<button class="cue-library-item '+(i===ci?"active":"")+'" data-action="cue" data-index="'+i+'"><span>'+String(i+1).padStart(2,"0")+'</span><b>'+esc(x.title)+'</b><i>→</i></button>';}).join("");
  var cats=["All","People","Places","Experiences","Objects"].map(function(x){return '<button class="filter-pill" data-action="ccat" data-value="'+x+'">'+x+'</button>';}).join("");
  var p1='<div class="speaking-topic-select"><span class="eyebrow">PART 1 TOPIC</span><select id="topicSelect">'+topics+'</select></div><article class="part1-card"><div class="part1-title"><span class="part1-icon">01</span><div><span class="eyebrow">INTRODUCTION & INTERVIEW</span><h2>'+esc(topic[0])+'</h2></div></div><div class="part1-questions">'+topic.slice(1).map(function(q,i){return '<div class="part1-question"><span>0'+(i+1)+'</span><p>'+esc(q)+'</p></div>';}).join("")+'</div><div class="part1-tip">Answer in a few connected sentences. Add a reason or example.</div></article>';
  var cueHtml='<article class="cue-card"><div class="cue-card-top"><span class="eyebrow">PART 2 · LONG TURN</span><span class="difficulty-chip">'+esc(c.difficulty)+'</span></div><h2>'+esc(c.title)+'</h2><p>'+esc(c.intro)+'</p><div class="cue-points">'+c.points.map(function(x,i){return '<div><span>0'+(i+1)+'</span>'+esc(x)+'</div>';}).join("")+'</div><div class="cue-timing"><div><b>1 min</b><small>prepare</small></div><i>→</i><div><b>up to 2 min</b><small>speak</small></div><button class="btn btn-outline" data-action="prep">'+t('speaking.startPrep')+'</button></div></article><article class="part3-card"><span class="eyebrow">PART 3 · FOLLOW-UP DISCUSSION</span><h3>Develop the topic</h3>'+c.part3.map(function(x,i){return '<div class="part3-question"><span>0'+(i+1)+'</span><p>'+esc(x)+'</p></div>';}).join("")+'</article>';
  var p2only=cueHtml.slice(0,cueHtml.indexOf('<article class="part3-card">')),p3only=cueHtml.slice(cueHtml.indexOf('<article class="part3-card">'));
  app.innerHTML=heading(t('speaking.kicker'),t('speaking.title'),t('speaking.subtitle'),'<span class="library-count"><b>'+cues.length+'</b><small>original cue cards</small></span>')+'<div class="speaking-modebar"><button class="'+(mode==="full"?"active":"")+'" data-action="mode" data-value="full">'+t('speaking.fullShort')+'</button><button class="'+(mode==="part1"?"active":"")+'" data-action="mode" data-value="part1">'+t('speaking.part1Short')+'</button><button class="'+(mode==="part2"||mode==="cue"?"active":"")+'" data-action="mode" data-value="part2">'+t('speaking.part2Short')+'</button><button class="'+(mode==="part3"?"active":"")+'" data-action="mode" data-value="part3">'+L("Part 3 only","Часть 3","3-qism")+'</button></div><div class="speaking-layout"><section class="speaking-main">'+(mode==="part1"?p1:mode==="part2"||mode==="cue"?p2only:mode==="part3"?p3only:mode==="full"?'<div class="full-practice-note"><b>Part '+(fullStep+1)+' / 3</b><p>'+(fullStep===0?"Part 1 · interview questions":fullStep===1?"Part 2 · preparation and long turn":"Part 3 · discussion follow-ups")+'</p></div>'+(fullStep===0?p1:fullStep===1?cueHtml.slice(0,cueHtml.indexOf('<article class="part3-card">')):cueHtml.slice(cueHtml.indexOf('<article class="part3-card">')))+'<div class="full-step-controls"><button data-action="full-prev" '+(fullStep===0?"disabled":"")+'>'+t('speaking.prevPart')+'</button><button data-action="full-next" '+(fullStep===2?"disabled":"")+'>'+t('speaking.nextPart')+'</button></div>':p2only)+'<div class="recording-panel surface"><div class="recording-copy"><span class="eyebrow">'+t('speaking.yourSpeaking')+'</span><h3>'+(blob?t('speaking.recordingReady'):t('speaking.record'))+'</h3><p>'+t('speaking.micStarts')+'</p></div><button class="focus-btn" data-action="focus-mode">⛶ '+L("Focus","Фокус","Fokus")+'</button><div class="record-controls"><span id="recClock">'+clock(recSec)+'</span><button class="record-button '+(rec?"is-recording":"")+'" data-action="'+(rec?"stop-rec":"start-rec")+'"><i></i><span>'+(rec?t('speaking.stop'):t('speaking.record'))+'</span></button></div>'+(blobUrl?'<audio class="playback-audio" controls src="'+blobUrl+'"></audio>':"")+(lastTranscript?'<div class="rec-transcript"><span class="eyebrow">'+t('speaking.transcript')+'</span><p>'+esc(lastTranscript)+'</p></div>':"")+(blob?'<div class="record-actions"><button class="btn btn-outline btn-sm" data-action="discard-rec">'+t('speaking.discard')+'</button><button class="btn btn-primary btn-sm" data-action="eval-speech">'+t('speaking.requestFeedback2')+'</button></div>':"")+'<div class="speaking-checklist"><b>'+L("Fluency & lexical checklist before you record","Чек-лист перед записью")+'</b>'
  +'<span>✓ '+L("Answer with a reason and an example","Ответ + причина + пример")+'</span>'
  +'<span>✓ '+L("Use linkers: however, because, for example","Используйте связки: however, because, for example")+'</span>'
  +'<span>✓ '+L("Keep speaking 1–2 min without long pauses","Говорите 1–2 мин без долгих пауз")+'</span>'
  +'<span>✓ '+L("Record in a quiet place, then listen back","Запишите в тихом месте и прослушайте")+'</span></div>'
  +''+'</div></section><aside class="speaking-side"><div class="cue-library-head"><span class="eyebrow">CUE CARD LIBRARY</span><b>'+cues.length+'</b></div><label class="search-field"><span>⌕</span><input id="cueSearch" placeholder="Search cue cards…" value="'+esc(cq)+'"></label><div class="filter-row">'+cats+'</div><div class="cue-library-list">'+cueList+'</div></aside></div>';
}
function startSpeechRecog(){try{var SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR)return;recog=new SR();recog.lang="en-GB";recog.continuous=true;recog.interimResults=false;recog.onresult=function(ev){for(var i=ev.resultIndex;i<ev.results.length;i++){if(ev.results[i].isFinal)lastTranscript+=" "+ev.results[i][0].transcript;}};recog.onerror=function(){};recog.start();}catch(e){recog=null;}}
function stopSpeechRecog(){try{if(recog)recog.stop();}catch(e){}recog=null;}
function cleanupRecTracks(){if(stream){stream.getTracks().forEach(function(x){try{x.stop();}catch(e){}});stream=null;}}
function record(){
  if(rec&&rec.state==="recording")return;
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){toast(t('ui.micDenied'));return;}
  navigator.mediaDevices.getUserMedia({audio:true}).then(function(st){
    stream=st;parts=[];lastTranscript="";recSec=0;clearInterval(recTick);
    try{rec=new MediaRecorder(st);}catch(e){toast(t('ui.micUnsupported'));cleanupRecTracks();return;}
    rec.ondataavailable=function(e){if(e.data&&e.data.size)parts.push(e.data);};
    rec.onstop=function(){clearInterval(recTick);stopSpeechRecog();var mime=rec.mimeType||"audio/webm";rec=null;cleanupRecTracks();blob=new Blob(parts,{type:mime});if(blobUrl)URL.revokeObjectURL(blobUrl);blobUrl=URL.createObjectURL(blob);if(page==="speaking")speaking();toast("Recording ready \u00b7 "+clock(recSec)+".");};
    rec.onerror=function(){clearInterval(recTick);stopSpeechRecog();rec=null;cleanupRecTracks();toast(t('ui.recFailed'));if(page==="speaking")speaking();};
    rec.start(250);startSpeechRecog();
    recTick=setInterval(function(){recSec++;var x=document.getElementById("recClock");if(x)x.textContent=clock(recSec);if(recSec>=120)stopRec();},1000);
    speaking();
  }).catch(function(){toast(t('ui.micDenied'));});
}
function stopRec(){clearInterval(recTick);stopSpeechRecog();if(rec&&rec.state==="recording"){try{rec.stop();}catch(e){rec=null;cleanupRecTracks();if(page==="speaking")speaking();}}else{rec=null;cleanupRecTracks();}}
function discardRec(){clearInterval(recTick);stopSpeechRecog();if(rec){try{rec.onstop=null;if(rec.state==="recording")rec.stop();}catch(e){}rec=null;}cleanupRecTracks();blob=null;parts=[];recSec=0;lastTranscript="";if(blobUrl)URL.revokeObjectURL(blobUrl);blobUrl="";}
function prep(){toast("One minute to prepare; then record your response.");var n=60;var t=setInterval(function(){n--;if(!document.querySelector('[data-action="prep"]')){clearInterval(t);return;}if(n===0){clearInterval(t);record();}else document.querySelector('[data-action="prep"]').textContent="Prepare · "+clock(n);},1000);}
function localSpeakingAssessment(){
  var dur=Math.max(recSec,1),tr=(lastTranscript||"").trim(),words=tr?tr.split(/\s+/).filter(Boolean).length:0;
  var wpm=words?Math.round(words/(dur/60)):0;
  var fillers=(tr.match(/\b(um|uh|erm|like|you know|actually)\b/gi)||[]).length;
  var sentences=tr?tr.split(/[.!?]+/).filter(function(x){return x.trim();}).length:0;
  var avgSent=sentences?words/sentences:0;
  var toks=tr.toLowerCase().match(/[a-z']+/g)||[],uniq={};toks.forEach(function(w){uniq[w]=1;});var uniqRatio=toks.length?Object.keys(uniq).length/toks.length:0;
  var flu=dur<20?5.0:dur<40?6.0:words>=80?7.0:6.5;if(fillers>6)flu=Math.max(5.0,flu-0.5);
  var lex=words?uniqRatio>=0.5?7.0:uniqRatio>=0.4?6.5:6.0:5.5;
  var gra=words?(avgSent>=8&&avgSent<=24?6.5:avgSent>24?6.0:5.5):5.5;
  var overall=Math.round(((flu+lex+gra+flu)/4)*2)/2;overall=Math.max(4,Math.min(8.5,overall));
  var strengths=[],next=[];
  if(dur>=45)strengths.push("You sustained your answer for "+clock(dur)+".");else next.push("Speak for at least 45–60 seconds and develop a reason or example.");
  if(words)strengths.push("You spoke about "+words+" words ("+wpm+" words per minute).");else next.push("No transcript was captured. In Chrome, speech recognition can transcribe you automatically.");
  if(fillers>6)next.push("Reduce filler words (um / like / you know) — about "+fillers+" were detected.");else if(words)strengths.push("Your speech sounded fairly fluent, with few fillers.");
  if(lex>=6.5)strengths.push("Good vocabulary variety.");else if(words)next.push("Use a wider range of topic words and less common expressions.");
  return {estimated_band:overall,criteria:[{name:"Fluency & Coherence",band:flu,evidence:clock(dur)+" · "+words+" words · "+fillers+" fillers"},{name:"Lexical Resource",band:lex,evidence:words?"vocabulary variety "+Math.round(uniqRatio*100)+"%":"no transcript"},{name:"Grammar Range & Accuracy",band:gra,evidence:sentences?sentences+" sentences · average "+Math.round(avgSent)+" words":"no transcript"},{name:"Pronunciation",band:flu,evidence:"timing proxy — full AI pronunciation needs server scoring"}],summary:"Built-in speaking checker based on your recording length, pace and transcript (when available). It is not an official band.",strengths:strengths,next_steps:next,transcript:tr};
}
function showSpeakingReport(a,source){
  var bands=(a.criteria||[]).map(function(x){return Number(x.band);}).filter(Number.isFinite);
  var score=Number(a.estimated_band||a.band||(bands.length?bands.reduce(function(x,y){return x+y;},0)/bands.length:NaN));
  if(!Number.isFinite(score)){toast("No estimated band returned.");return;}
  score=Math.round(score*2)/2;
  S.attempts.unshift({id:"s"+Date.now(),skill:"Speaking",title:(C.speakingCues[ci]||{}).title||"Speaking practice",date:new Date().toISOString(),estimatedBand:score,assessment:a,official:false,source:source});save();
  speakingReport(a,score);
}
function aiSpeakingOnline(){
  if(!confirm("Send your transcript to OpenAI for speaking feedback?"))return;
  toast("Assessing\u2026");
  fetch("https://api.openai.com/v1/chat/completions",{method:"POST",headers:{"Content-Type":"application/json","Authorization":"Bearer "+personalKey()},body:JSON.stringify({model:"gpt-4o-mini",response_format:{type:"json_object"},messages:[{role:"system",content:"You are an IELTS speaking examiner. Return JSON only: estimated_band, criteria [{name,band,evidence}] for Fluency, Lexical Resource, Grammar, Pronunciation, summary, strengths [], next_steps [], transcript. Unofficial estimate."},{role:"user",content:"Cue: "+((C.speakingCues[ci]||{}).title||"practice")+"\nDuration seconds: "+recSec+"\nTranscript:\n"+lastTranscript}]})}).then(function(r){return r.json().then(function(x){if(!r.ok)throw Error((x.error&&x.error.message)||"AI request failed");return JSON.parse(x.choices[0].message.content);});}).then(function(a){a.transcript=a.transcript||lastTranscript;showSpeakingReport(a,"AI estimate");}).catch(function(e){toast(e.message||"AI failed — use the built-in checker.");});
}
function speechScore(){
  if(!blob)return;
  var words=wc(lastTranscript);
  if(recSec<12||(!csrf&&words<12)){
    toast(L("Speak for at least 12 seconds and say 12+ words before requesting feedback — otherwise no honest band can be given.","Говорите минимум 12 секунд и 12+ слов перед запросом обратной связи — иначе честный балл невозможен."));
    return;
  }
  if(!csrf){if(personalKey()&&lastTranscript){aiSpeakingOnline();return;}showSpeakingReport(localSpeakingAssessment(),"Built-in checker");return;}
  if(!confirm("Send this audio for an unofficial IELTS speaking assessment?"))return;
  toast("Preparing the audio assessment…");
  blob.arrayBuffer().then(function(b){var ctx=new (window.AudioContext||window.webkitAudioContext)();return ctx.decodeAudioData(b).then(function(src){var rate=16000,len=Math.ceil(src.duration*rate),f=new Float32Array(len);for(var ch=0;ch<src.numberOfChannels;ch++){var a=src.getChannelData(ch);for(var i=0;i<len;i++){var p=i*src.sampleRate/rate,l=Math.floor(p),h=Math.min(l+1,a.length-1);f[i]+=(a[l]+(a[h]-a[l])*(p-l))/src.numberOfChannels;}}var out=new ArrayBuffer(44+len*2),v=new DataView(out),put=function(o,s){for(var j=0;j<s.length;j++)v.setUint8(o+j,s.charCodeAt(j));};put(0,"RIFF");v.setUint32(4,36+len*2,true);put(8,"WAVE");put(12,"fmt ");v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,rate,true);v.setUint32(28,rate*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);put(36,"data");v.setUint32(40,len*2,true);for(var k=0;k<len;k++)v.setInt16(44+k*2,Math.max(-32768,Math.min(32767,f[k]*32767)),true);ctx.close();var bytes=new Uint8Array(out),binary="";for(var z=0;z<bytes.length;z++)binary+=String.fromCharCode(bytes[z]);return btoa(binary);});}).then(function(audio){return fetch("/api/evaluate/speaking",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json","X-CSRF-Token":csrf},body:JSON.stringify({audio:audio,cue:(C.speakingCues[ci]||{}).title||"Part 1 practice"})});}).then(function(r){return r.json().then(function(x){if(!r.ok)throw Error(x.error);return x.assessment;});}).then(function(a){var bands=(a.criteria||[]).map(function(x){return Number(x.band);}).filter(Number.isFinite),score=bands.length?Math.round(bands.reduce(function(x,y){return x+y;},0)/bands.length*2)/2:Number(a.estimated_band||a.band);if(!Number.isFinite(score))throw Error("No estimated band returned.");S.attempts.unshift({id:"s"+Date.now(),skill:"Speaking",title:(C.speakingCues[ci]||{}).title,date:new Date().toISOString(),estimatedBand:score,assessment:a,official:false});save();speakingReport(a,score);}).catch(function(e){toast(e.message||"Assessment failed.");});
}
function speakingReport(a,score){var cs=(a.criteria||[]).map(function(x){return '<div class="criterion-row"><span>'+esc(x.name)+'</span><b>'+Number(x.band).toFixed(1)+'</b><small>'+esc(x.evidence||"")+'</small></div>';}).join("");app.innerHTML='<section class="assessment-hero"><div><span class="eyebrow">SPEAKING FEEDBACK · UNOFFICIAL</span><h1>Your response, reviewed.</h1><p>Feedback is based on your recording.</p></div><div class="assessment-band"><span>ESTIMATED BAND</span><b>'+score.toFixed(1)+'</b></div></section><div class="surface assessment-section"><span class="eyebrow">FOUR IELTS CRITERIA</span><div class="criteria-list">'+cs+'</div><p>'+esc(a.summary||"")+'</p>'+(a.transcript?'<h3>Transcript</h3><p>'+esc(a.transcript)+'</p>':"")+'<button class="btn btn-primary" data-page="results">My results →</button></div>';}
function generatePlanDays(target,dateStr,minutes){
  var days=Math.min(365,Math.max(1,Math.ceil((new Date(dateStr+"T00:00:00")-new Date())/86400000)));
  var bank=[["Listening","Section 1 · form completion",15],["Reading","Passage 1 · headings + True/False/Not Given",20],["Writing","Task 1 · chart description",20],["Speaking","Part 1 · interview questions",10],["Listening","Section 3 · discussion + planning",20],["Reading","Passage 2 · matching information",20],["Writing","Task 2 · essay plan + introduction",15],["Speaking","Part 2 · cue card + recording",15],["Vocabulary","Review due words + add 5 new words",10],["Listening","Section 4 · lecture notes",20],["Reading","Passage 3 · summary completion",20],["Writing","Task 2 · full essay",40],["Speaking","Part 3 · follow-up discussion",15],["Listening","Full mock · 40 questions",40],["Reading","Full mock · 40 questions",60]];
  var wk=["Listening","Reading","Writing","Speaking"].map(function(sk){var a=latest(sk);return {skill:sk,band:a?Number(a.estimatedBand):null};}).filter(function(x){return x.band!==null;}).sort(function(a,b){return a.band-b.band;});
  var weak=wk.length?wk[0].skill:null,planDays=[];
  for(var i=0;i<days;i++){
    var seq=[],off=(i*3)%bank.length;
    for(var k=0;k<bank.length;k++)seq.push(bank[(off+k)%bank.length]);
    if(weak&&i%2===0){for(var w=0;w<seq.length;w++){if(seq[w][0]===weak){seq.unshift(seq.splice(w,1)[0]);break;}}}
    var blocks=[],rem=minutes;
    for(var q=0;q<seq.length&&rem>0;q++){var bl=seq[q];if(bl[2]<=rem){blocks.push({skill:bl[0],task:bl[1],duration:bl[2]});rem-=bl[2];}else if(rem>=10){blocks.push({skill:bl[0],task:bl[1]+" (focused)",duration:rem});rem=0;}}
    if(rem>0&&blocks.length)blocks[blocks.length-1].duration+=rem;
    if(!blocks.length)blocks.push({skill:"Vocabulary",task:"Review due words",duration:minutes});
    planDays.push({date:new Date(Date.now()+i*86400000).toISOString().slice(0,10),skill:blocks[0].skill,task:blocks.map(function(b){return b.task;}).join(" + "),duration:minutes,blocks:blocks,done:false});
  }
  S.plan={target:target,date:dateStr,minutes:minutes,days:planDays};
  S.profile=S.profile||{};S.profile.target=target;S.profile.date=dateStr;S.profile.minutes=minutes;
  save();
}
function plan(){
  var prof=S.profile||{};
  var p=S.plan||{target:"",date:"",days:[]};
  if(!p.target&&prof.target)p.target=prof.target;
  if(!p.date&&prof.date)p.date=prof.date;
  if(!p.minutes&&prof.minutes)p.minutes=prof.minutes;
  // Auto-generate immediately from unified profile goal (no empty dead-end loop)
  if(!p.days.length&&p.date&&p.target&&!sessionStorage.getItem('fp.planAuto')){
    try{sessionStorage.setItem('fp.planAuto','1');}catch(e){}
    generatePlanDays(p.target,p.date,p.minutes||prof.minutes||60);
    p=S.plan;
  }
  var daysLeft = p.date ? Math.max(0, Math.ceil((new Date(p.date+"T00:00:00")-new Date())/86400000)) : 0;
  var skills=["Listening","Reading","Writing","Speaking"];
  var latestBySkill = skills.map(function(sk){var a=latest(sk);return {skill:sk,band:a?Number(a.estimatedBand):null};});
  var weakest = latestBySkill.filter(function(x){return x.band!==null;}).sort(function(a,b){return a.band-b.band;})[0];
  var daysHtml = (p.days||[]).map(function(d,i){var bl=d.blocks?d.blocks.map(function(b){return '<span class="plan-block">'+esc(b.skill)+' · '+esc(b.task)+' · '+fmtMin(b.duration)+'</span>';}).join(""):esc(d.task);return '<div class="plan-day'+(d.done?" done":"")+'"><div><b>'+t('hub.day')+' '+(i+1)+'</b><small>'+esc(d.date)+'</small></div><div><b>'+(d.blocks?fmtMin(d.duration)+' '+t('hub.total'):esc(d.skill))+'</b><small>'+bl+'</small></div><button data-action="plan-done" data-index="'+i+'" aria-label="'+esc(t('plan.completed'))+'">✓</button></div>';}).join("");
  app.innerHTML=heading(t('plan.kicker'),t('plan.title'),t('plan.subtitle'))+'<div class="plan-card"><div class="form-grid"><label>'+t('plan.targetScore')+'<select id="planTarget">'+["5.5","6.0","6.5","7.0","7.5","8.0","8.5","9.0"].map(function(x){return '<option '+(p.target===x?"selected":"")+'>'+x+'</option>';}).join("")+'</select></label><label>'+t('plan.examDate')+'<input id="planDate" type="date" value="'+esc(p.date)+'"></label><label>'+t('profileV2.daily')+'<select id="planMinutes">'+[20,30,45,60,90,120,150,180].map(function(x){return '<option value="'+x+'" '+(((p.minutes||prof.minutes||60)===x)?"selected":"")+'>'+fmtMin(x)+'</option>';}).join("")+'</select></label></div><div style="margin-top:14px">'+(p.date?'<span class="badge accent">'+daysLeft+' '+t('plan.daysLeft')+'</span> ':'')+(weakest?t('plan.weakSkill')+': <b>'+weakest.skill+'</b> ('+Number(weakest.band).toFixed(1)+')':'')+'</div><button class="btn btn-primary" data-action="generate-plan">'+t('plan.generatePlan')+'</button>'+(daysHtml?'<h3 style="margin:18px 0 10px;font-size:16px">'+esc(t('plan.scheduleTitle')||L("Your day-by-day schedule","Ваш план по дням","Kunlik rejangiz"))+'</h3><div class="plan-days">'+daysHtml+'</div>':'<p class="fine-print">'+t('plan.setGoal')+'</p>')+'</div>';
}
function vocab(){
  var now=Date.now(), due=S.vocab.filter(function(w){return w.nextReview<=now;});
  var srsBtns='<button class="srs-btn srs-again" data-action="vocab-rate" data-grade="0">'+t('hub.again')+'</button>'
    +'<button class="srs-btn srs-hard" data-action="vocab-rate" data-grade="1">'+t('hub.hard')+'</button>'
    +'<button class="srs-btn srs-good" data-action="vocab-rate" data-grade="2">'+t('hub.good')+'</button>'
    +'<button class="srs-btn srs-easy" data-action="vocab-rate" data-grade="3">'+t('hub.easy')+'</button>';
  var cards=S.vocab.map(function(w){var overdue=w.nextReview<=now;var meta=w.interval?Math.round(w.interval)+t("misc.days")+" · ease "+(Number(w.ease)||2.2).toFixed(1):t("misc.newWord");return '<div class="vocab-card"><div class="vocab-word">'+esc(w.word)+' <button class="speak-btn" data-action="vocab-speak" data-id="'+w.id+'" title="'+t('misc.listen')+'" aria-label="'+t('misc.listen')+'">\u25b6</button></div><div class="vocab-translate">'+esc(w.translation||"")+'</div>'+(w.example?'<div class="vocab-example">'+esc(w.example)+'</div>':"")+'<div class="vocab-meta">'+meta+(overdue?" · "+t("misc.dueNow"):"")+'</div><div class="vocab-ratings">'+srsBtns.replace(/data-action="vocab-rate"/g,'data-action="vocab-rate" data-id="'+w.id+'"')+'</div><div class="vocab-actions"><button data-action="vocab-delete" data-id="'+w.id+'" class="btn btn-outline btn-sm">'+t('vocab.deleteWord')+'</button></div></div>';}).join("");
  app.innerHTML=heading(t('vocab.kicker'),t('vocab.title'),t('vocab.subtitle'),'<span class="due-pill">'+due.length+' '+L('due today','к повторению','takrorlashga')+'</span>')+'<div class="vocab-add-form"><label class="vocab-add-field"><input id="vocabWord" placeholder="Word"></label><label class="vocab-add-field"><input id="vocabTrans" placeholder="Translation"></label><label class="vocab-add-field"><input id="vocabEx" placeholder="Example"></label><button class="btn btn-primary" data-action="vocab-add">'+t('vocab.saveWord')+'</button></div><div class="vocab-grid">'+(S.vocab.length?cards:'<div class="empty-box">'+t('vocab.noWords')+'</div>')+'</div><div style="margin-top:14px"><span class="badge">'+S.vocab.length+' words</span><span class="badge accent">'+due.length+' due</span></div>';
}
var GAME_WORDS=[
  {w:"meticulous",d:"showing great attention to detail",x:["reluctant","spacious","temporary"]},
  {w:"abundant",d:"existing in large quantities",x:["scarce","fragile","willing"]},
  {w:"reluctant",d:"unwilling to do something",x:["eager","careless","polite"]},
  {w:"feasible",d:"possible to do successfully",x:["expensive","forbidden","sudden"]},
  {w:"tedious",d:"boring because it lasts too long",x:["thrilling","simple","noisy"]},
  {w:"vivid",d:"producing clear, strong images in the mind",x:["faint","ancient","formal"]},
  {w:"sustainable",d:"able to continue without damaging resources",x:["temporary","costly","popular"]},
  {w:"obsolete",d:"no longer used because something newer exists",x:["essential","modern","portable"]},
  {w:"concise",d:"giving information clearly in few words",x:["lengthy","vague","friendly"]},
  {w:"resilient",d:"able to recover quickly from difficulty",x:["fragile","stubborn","silent"]},
  {w:"ambiguous",d:"having more than one possible meaning",x:["obvious","precise","honest"]},
  {w:"innovative",d:"introducing new and original ideas",x:["traditional","expensive","cautious"]}
];
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),x=a[i];a[i]=a[j];a[j]=x;}return a;}
function gameHud(label,extra){
  return '<div class="game-hud"><div><span class="eyebrow">'+label+'</span><b id="gameClock">'+clock(game.left)+'</b></div><button class="back-link" data-action="back-games">← All games</button></div>'+(extra||"");
}
function startRunner(){
  clearInterval(gameTick);
  game={mode:"runner",left:60,score:0,i:0,locked:false,order:shuffle(GAME_WORDS.slice()).slice(0,10),correct:0,opts:[]};
  gameTick=setInterval(function(){
    if(!game||game.mode!=="runner")return;
    game.left=Math.max(0,game.left-1);
    var el=document.getElementById("gameClock");if(el)el.textContent=clock(game.left);
    if(game.left===0)endRunner();
  },1000);
  runner();
}
function runner(){
  if(!game||game.mode!=="runner")return;
  var q=game.order[game.i];
  game.opts=shuffle([q.w].concat(q.x));
  game.correct=game.opts.indexOf(q.w);
  app.innerHTML=heading("IELTS GAMES","Word sprint.","Choose the word that matches the definition before the clock runs out.")
    +'<div class="game-stage"><div class="surface game-panel">'
    +gameHud("READING SPEED")
    +'<div class="game-meta"><span>Word '+(game.i+1)+' / '+game.order.length+'</span><span>Score '+game.score+'</span></div>'
    +'<div class="game-def">'+esc(q.d)+'</div>'
    +'<div class="game-options">'+game.opts.map(function(o,i){return '<button class="game-option" data-action="runner-answer" data-index="'+i+'">'+esc(o)+'</button>';}).join("")+'</div>'
    +'<div class="game-hint">Read carefully. A wrong answer does not stop the clock.</div>'
    +'</div></div>';
}
function runnerAnswer(i){
  if(!game||game.mode!=="runner"||game.locked)return;
  game.locked=true;
  var els=document.querySelectorAll(".game-option"),ok=i===game.correct;
  if(ok){game.score++;els[i].classList.add("correct");} else {els[i].classList.add("wrong");if(els[game.correct])els[game.correct].classList.add("correct");}
  setTimeout(function(){
    if(!game||game.mode!=="runner")return;
    game.locked=false;
    if(game.i>=game.order.length-1){endRunner();return;}
    game.i++;runner();
  },ok?350:650);
}
function endRunner(){
  clearInterval(gameTick);
  if(!game)return;
  var score=game.score,total=game.order.length;game=null;
  app.innerHTML=heading("IELTS GAMES","Round complete.","Fast reading and precise vocabulary come from short, regular rounds.")
    +'<div class="game-stage"><div class="surface game-panel game-finish"><span class="eyebrow">WORD SPRINT</span><b>'+score+' / '+total+'</b><p>'+(score>=8?"Excellent speed and accuracy.":score>=5?"Solid round. Review the words you missed.":"Good start — slow down and read each definition closely.")+'</p><div class="game-actions"><button class="btn btn-primary" data-action="game-runner">Play again</button><button class="btn btn-outline" data-action="back-games">All games</button></div></div></div>';
}
function startSpeak(){
  clearInterval(gameTick);
  var pool=(C.speakingPart1||[]).reduce(function(acc,set){return acc.concat(set.slice(1));},[]);
  if(!pool.length)pool=["What do you enjoy doing at the weekend?","Describe a place you like to visit.","How do you usually relax?"];
  game={mode:"speak",left:45,q:pool[Math.floor(Math.random()*pool.length)],round:1};
  gameTick=setInterval(function(){
    if(!game||game.mode!=="speak")return;
    game.left=Math.max(0,game.left-1);
    var el=document.getElementById("gameClock");if(el)el.textContent=clock(game.left);
    if(game.left===0)endSpeak();
  },1000);
  speakOrDie();
}
function speakOrDie(){
  if(!game||game.mode!=="speak")return;
  app.innerHTML=heading("IELTS GAMES","Speak or die.","One question, 45 seconds. Keep talking until the timer stops — no notes.")
    +'<div class="game-stage"><div class="surface game-panel">'
    +gameHud("QUICK SPEAKING DRILL")
    +'<div class="game-question">'+esc(game.q)+'</div>'
    +'<div class="game-rules"><span>PART 1 STYLE</span><span>45 SECONDS</span><span>NO PREPARATION</span></div>'
    +'<p class="game-copy">Answer in full sentences. Give a reason and a short example.</p>'
    +'<div class="game-actions"><button class="btn btn-outline" data-action="game-speak">New question</button></div>'
    +'</div></div>';
}
function endSpeak(){
  clearInterval(gameTick);
  app.innerHTML=heading("IELTS GAMES","Time is up.","The drill ends when the clock reaches zero. Start again whenever you are ready.")
    +'<div class="game-stage"><div class="surface game-panel game-finish"><span class="eyebrow">SPEAK OR DIE</span><b>45s complete</b><p>Did you keep speaking for the whole minute? Start another question and aim for a fuller answer.</p><div class="game-actions"><button class="btn btn-primary" data-action="game-speak">Another question</button><button class="btn btn-outline" data-action="back-games">All games</button></div></div></div>';
}
function startChallenge(){
  clearInterval(gameTick);
  var cues=C.speakingCues||[],cue=cues[Math.floor(Math.random()*cues.length)];
  game={mode:"challenge",cue:cue,phase:"idle",left:60};
  challenge();
}
function challengePhase(phase){
  if(!game||game.mode!=="challenge")return;
  game.phase=phase;
  game.left=phase==="prep"?60:120;
  clearInterval(gameTick);
  gameTick=setInterval(function(){
    if(!game||game.mode!=="challenge")return;
    game.left=Math.max(0,game.left-1);
    var el=document.getElementById("challengeClock");if(el){el.textContent=clock(game.left);el.className=game.left<=10?"danger":"";}
    if(game.left===0){clearInterval(gameTick);game.phase=game.phase==="prep"?"ready":"done";challenge();}
  },1000);
  challenge();
}
function challenge(){
  var c=game.cue;
  app.innerHTML=heading("IELTS GAMES","Speaking challenge.","One cue card, one minute to prepare, two minutes to speak. No second takes.")
    +'<div class="game-stage"><div class="surface game-panel">'
    +'<div class="game-hud"><div><span class="eyebrow">PART 2 CHALLENGE</span><b id="challengeClock">'+clock(game.left)+'</b></div><button class="back-link" data-action="back-games">← All games</button></div>'
    +'<div class="game-cue"><span class="eyebrow">CUE CARD</span><h2>'+esc(c.title)+'</h2><p>'+esc(c.intro)+'</p><div class="game-points">'+c.points.map(function(x,i){return '<div><span>0'+(i+1)+'</span>'+esc(x)+'</div>';}).join("")+'</div></div>'
    +'<p class="game-copy">'+(game.phase==="idle"?"Start with one minute of preparation, then speak for up to two minutes.":game.phase==="prep"?"Preparation time. Make brief notes, not a script.":game.phase==="speak"?"Speak now. Develop each point and add a short example.":"Time is up. Notice which points you covered and which you skipped.")+'</p>'
    +'<div class="game-actions"><button class="btn btn-outline" data-action="challenge-prep">'+ (game.phase==="prep"?"Restart 1 min prep":"Start 1 min prep")+'</button><button class="btn btn-primary" data-action="challenge-speak">Start 2 min speak</button><button class="btn btn-outline" data-action="challenge-new">New card</button></div>'
    +'</div></div>';
}
var NY_TREE=['⭐','🎄','🎁','🔔','🕯','🍬','🍭','❄','✦','🎉'];
var NY_WORDS=[
  {w:"festive",d:"relating to a celebration or festival",x:["dull","sad","ordinary"]},
  {w:"celebration",d:"the act of celebrating an important event",x:["mourning","silence","boredom"]},
  {w:"resolution",d:"a firm decision to do or not do something",x:["confusion","doubt","hesitation"]},
  {w:"midnight",d:"twelve o'clock at night",x:["noon","sunset","dawn"]},
  {w:"fireworks",d:"explosive devices used for display at celebrations",x:["candles","flowers","cards"]},
  {w:"gathering",d:"a meeting or social event",x:["isolation","solitude","separation"]},
  {w:"tradition",d:"a custom passed down through generations",x:["invention","novelty","change"]},
  {w:"countdown",d:"counting backwards to an event",x:["countup","delay","pause"]},
  {w:"ornament",d:"an object used to make something look attractive",x:["tool","weapon","waste"]},
  {w:"sparkle",d:"to shine with bright flashes of light",x:["dim","dull","fade"]}
];
var COLLOCATIONS=[
  {p:"___ progress",a:"make",o:["do","take","have","make"]},
  {p:"___ a break",a:"take",o:["make","do","have","take"]},
  {p:"___ homework",a:"do",o:["make","take","do","have"]},
  {p:"___ a presentation",a:"give",o:["make","do","take","give"]},
  {p:"___ dinner",a:"have",o:["make","do","take","have"]}
];
function startNYTree(){
  clearInterval(gameTick);
  game={mode:"nytree",left:90,score:0,i:0,locked:false,order:nyTreeOrder(),tree:[]};
  gameTick=setInterval(function(){
    if(!game||game.mode!=="nytree")return;
    game.left=Math.max(0,game.left-1);
    var el=document.getElementById("gameClock");if(el)el.textContent=clock(game.left);
    if(game.left===0)endNYTree();
  },1000);
  nytreeRound();
}
function nytreeRound(){
  if(!game||game.mode!=="nytree")return;
  var q=game.order[game.i];
  game.opts=shuffle([q.w].concat(q.x));
  game.correct=game.opts.indexOf(q.w);
  var ornaments=game.tree.map(function(o){return '<span class="ny-orn">'+o+'</span>';}).join("");
  app.innerHTML=heading("NEW YEAR WORD TREE","Learn IELTS vocabulary and decorate the New Year tree.","Each correct answer adds an ornament to your tree.")
    +'<div class="game-stage"><div class="surface game-panel nytree-panel">'
    +gameHud("WORD TREE")
    +'<div class="nytree"><div class="nytree-top">'+ornaments+'</div><div class="nytree-trunk">🪵</div></div>'
    +'<div class="game-meta"><span>Word '+(game.i+1)+' / '+game.order.length+'</span><span>Score '+game.score+'</span></div>'
    +'<div class="game-def">'+esc(q.d)+'</div>'
    +'<div class="game-options">'+game.opts.map(function(o,i){return '<button class="game-option" data-action="nytree-answer" data-index="'+i+'">'+esc(o)+'</button>';}).join("")+'</div>'
    +'<div class="game-hint">Choose the word that matches the definition.</div>'
    +'</div></div>';
}
function nytreeAnswer(i){
  if(!game||game.mode!=="nytree"||game.locked)return;
  game.locked=true;
  var els=document.querySelectorAll(".game-option"),ok=i===game.correct;
  if(ok){game.score++;game.tree.push(NY_TREE[game.tree.length%NY_TREE.length]);els[i].classList.add("correct");}
  else {els[i].classList.add("wrong");if(els[game.correct])els[game.correct].classList.add("correct");}
  setTimeout(function(){
    if(!game||game.mode!=="nytree")return;
    game.locked=false;
    if(game.i>=game.order.length-1){endNYTree();return;}
    game.i++;nytreeRound();
  },ok?350:650);
}
function endNYTree(){
  clearInterval(gameTick);
  if(!game)return;
  var score=game.score,total=game.order.length;game=null;
  var ornaments=(game.tree||[]).map(function(o){return '<span class="ny-orn">'+o+'</span>';}).join("");
  app.innerHTML=heading("NEW YEAR WORD TREE","Tree decorated!","Your New Year vocabulary tree is complete.")
    +'<div class="game-stage"><div class="surface game-panel game-finish nytree-finish">'
    +'<div class="nytree"><div class="nytree-top">'+ornaments+'</div><div class="nytree-trunk">🪵</div></div>'
    +'<span class="eyebrow">WORD TREE</span><b>'+score+' / '+total+'</b>'
    +'<p>'+(score>=8?"Wonderful! Your tree sparkles — excellent vocabulary.":score>=5?"Nice work. A few more words and the tree will shine.":"Good start — play again to grow a fuller tree.")+'</p>'
    +'<div class="game-actions"><button class="btn btn-primary" data-action="game-nytree">Decorate again</button><button class="btn btn-outline" data-action="back-games">All games</button></div>'
    +'</div></div>';
}
function dueVocabRounds(){
  var due=(S.vocab||[]).filter(function(w){return (w.nextReview||0)<=Date.now();});
  if(!due.length)return [];
  var pool=(S.vocab||[]).map(function(w){return w.word;});
  return due.map(function(w){
    var ex=String(w.example||""),phrase;
    var ix=w.word?ex.toLowerCase().indexOf(String(w.word).toLowerCase()):-1;
    if(ix>=0)phrase=ex.slice(0,ix)+"___"+ex.slice(ix+String(w.word).length);
    else phrase='"'+(w.translation||w.word)+'" \u2192 ___';
    var others=shuffle(pool.filter(function(x){return x!==w.word;})).slice(0,3);
    var fb=["make","take","do","have"];var fi=0;
    while(others.length<3){var cand=fb[fi++%fb.length];if(cand!==w.word&&others.indexOf(cand)<0)others.push(cand);}
    return {p:phrase,a:w.word,o:shuffle([w.word].concat(others))};
  });
}
function collocOrder(){
  var custom=dueVocabRounds();
  return custom.length?custom.concat(shuffle(COLLOCATIONS.slice())):shuffle(COLLOCATIONS.slice());
}
function nyTreeOrder(){
  var due=(S.vocab||[]).filter(function(w){return (w.nextReview||0)<=Date.now();});
  if(!due.length)return shuffle(NY_WORDS.slice());
  var all=(S.vocab||[]).map(function(w){return w.word;});
  var custom=due.map(function(w){
    var xs=shuffle(all.filter(function(x){return x!==w.word;})).slice(0,3);
    while(xs.length<3)xs.push("serene");
    return {w:w.word,x:xs};
  });
  return shuffle(custom).concat(shuffle(NY_WORDS.slice()).slice(0,6));
}
function startColloc(){
  clearInterval(gameTick);
  game={mode:"colloc",left:90,score:0,i:0,locked:false,order:collocOrder()};
  gameTick=setInterval(function(){
    if(!game||game.mode!=="colloc")return;
    game.left=Math.max(0,game.left-1);
    var el=document.getElementById("gameClock");if(el)el.textContent=clock(game.left);
    if(game.left===0)endColloc();
  },1000);
  collocRound();
}
function collocRound(){
  if(!game||game.mode!=="colloc")return;
  var q=game.order[game.i];
  game.opts=shuffle(q.o.slice());
  game.correct=game.opts.indexOf(q.a);
  app.innerHTML=heading("COLLOCATIONS","Pick the word that completes the phrase.","Natural word partnerships sound more fluent and score higher.")
    +'<div class="game-stage"><div class="surface game-panel">'
    +gameHud("COLLOCATIONS")
    +'<div class="game-meta"><span>Phrase '+(game.i+1)+' / '+game.order.length+'</span><span>Score '+game.score+'</span></div>'
    +'<div class="game-def" style="font-size:26px">'+esc(q.p).replace("___",'<b style="color:var(--accent)">___</b>')+'</div>'
    +'<div class="game-options">'+game.opts.map(function(o,i){return '<button class="game-option" data-action="colloc-answer" data-index="'+i+'">'+esc(o)+'</button>';}).join("")+'</div>'
    +'<div class="game-hint">Choose the word that naturally completes the phrase.</div>'
    +'</div></div>';
}
function collocAnswer(i){
  if(!game||game.mode!=="colloc"||game.locked)return;
  game.locked=true;
  var els=document.querySelectorAll(".game-option"),ok=i===game.correct;
  if(ok){game.score++;els[i].classList.add("correct");}
  else {els[i].classList.add("wrong");if(els[game.correct])els[game.correct].classList.add("correct");}
  setTimeout(function(){
    if(!game||game.mode!=="colloc")return;
    game.locked=false;
    if(game.i>=game.order.length-1){endColloc();return;}
    game.i++;collocRound();
  },ok?350:650);
}
function endColloc(){
  clearInterval(gameTick);
  if(!game)return;
  var score=game.score,total=game.order.length;game=null;
  app.innerHTML=heading("COLLOCATIONS","Round complete.","Natural collocations make your English sound fluent.")
    +'<div class="game-stage"><div class="surface game-panel game-finish">'
    +'<span class="eyebrow">COLLOCATIONS</span><b>'+score+' / '+total+'</b>'
    +'<p>'+(score>=5?"Great feel for natural English.":score>=3?"Good start — review the phrases above.":"Keep practising; collocations come with repetition.")+'</p>'
    +'<div class="game-actions"><button class="btn btn-primary" data-action="game-colloc">Play again</button><button class="btn btn-outline" data-action="back-games">All games</button></div>'
    +'</div></div>';
}
function games(){
  app.innerHTML=heading(t('games.kicker'),t('games.title'),t('games.subtitle'))+'<div class="games-grid"><div class="game-card"><h3>IELTS Runner</h3><p>Reading speed game — spot the correct word before time runs out.</p><button class="btn btn-primary" data-action="game-runner">Play</button></div><div class="game-card"><h3>Speak or Die</h3><p>Quick speaking drills on a timer.</p><button class="btn btn-primary" data-action="game-speak">Play</button></div><div class="game-card"><h3>Speaking Challenge</h3><p>Answer cue-card questions under pressure.</p><button class="btn btn-primary" data-action="game-challenge">Play</button></div><div class="game-card ny-card"><h3 style="color:#b45309">✦ New Year Word Tree</h3><p>'+L("Educational New Year game — learn vocabulary and decorate the tree.","Новогодняя игра — учите слова и украшайте ёлку.","Yangi yil o‘yini — so‘z o‘rganing va daraxtni bezang.")+'</p><button class="btn btn-primary" data-action="game-nytree">Play</button></div><div class="game-card"><h3>Collocations</h3><p>Complete phrases with the word that fits best.</p><button class="btn btn-primary" data-action="game-colloc">Play</button></div></div>';
}
function tools(){
  app.innerHTML=heading(t('tools.kicker'),t('tools.title'),t('tools.subtitle'))+'<div class="tools-grid"><div class="tool-card"><h3>IELTS band score calculator</h3><p>Average your four skill bands.</p><div class="calc-row"><input id="calcL" placeholder="Listening 0-40"><input id="calcR" placeholder="Reading 0-40"></div><div class="calc-row"><input id="calcW" placeholder="Writing 0-9"><input id="calcS" placeholder="Speaking 0-9"></div><button class="btn btn-primary" data-action="calc-band">Calculate</button><div class="calc-result" id="calcResult"></div></div><div class="tool-card"><h3>Listening score calculator</h3><p>Get your Listening band from correct answers out of 40.</p><div class="calc-row"><input id="calcListening" placeholder="Correct answers 0-40"></div><button class="btn btn-primary" data-action="calc-listening">Calculate</button><div class="calc-result" id="calcListeningResult"></div></div><div class="tool-card"><h3>Reading score calculator</h3><p>Get your Academic Reading band from correct answers out of 40.</p><div class="calc-row"><input id="calcReading" placeholder="Correct answers 0-40"></div><button class="btn btn-primary" data-action="calc-reading">Calculate</button><div class="calc-result" id="calcReadingResult"></div></div></div>';
}
function overallBand(){
  var skills=["Listening","Reading","Writing","Speaking"],vals=skills.map(function(sk){var x=latest(sk);return x?Number(x.estimatedBand):null;});
  var known=vals.map(function(v){return v!==null&&v!==undefined;});
  if(!known.every(Boolean))return null;
  var avg=vals.reduce(function(a,b){return a+b;},0)/4;
  return Math.round(avg*2)/2;
}
function provisionalBand(){
  var skills=["Listening","Reading","Writing","Speaking"],vals=skills.map(function(sk){var x=latest(sk);return x?Number(x.estimatedBand):null;}).filter(function(v){return v!==null&&v!==undefined&&isFinite(Number(v));});
  if(vals.length<2)return null;
  var avg=vals.reduce(function(a,b){return a+b;},0)/vals.length;
  return Math.round(avg*2)/2;
}
function certName(){return (S.profile&&S.profile.name)||"IELTS Learner";}
function certBandText(v){return v===null||v===undefined||v===""||isNaN(Number(v))?"\u2014":Number(v).toFixed(1);}
function certAttemptsCount(){return (S.attempts||[]).length;}
function certDateStr(){var d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
function certScore(ob){if(ob===null||ob===undefined)return "\u2014";var n=Number(ob);if(!isFinite(n))return "\u2014";return String(Math.round(n*2)/2).replace(/\.0$/,"");}
function certHTML(){
  var ob=overallBand();
  var pb=ob===null?provisionalBand():null;
  var displayBand=ob!==null?ob:pb;
  var skills=["Listening","Reading","Writing","Speaking"];
  var chips=skills.map(function(sk){var x=latest(sk);return '<div class="cert-skill"><span>'+sk+'</span><b>'+certBandText(x?x.estimatedBand:null)+'</b></div>';}).join("");
  var bandTxt=certBandText(displayBand);
  var scoreTxt=certScore(displayBand);
  var attempts=certAttemptsCount();
  var hasBand=ob!==null&&ob!==undefined;
  var hasProvisional=!hasBand&&pb!==null&&pb!==undefined;
  var photoHtml="";
  var ph=(S.profile&&S.profile.photo)||"";
  if(ph)photoHtml='<img class="cert-photo" src="'+ph+'" alt="Candidate photo">';
  else photoHtml='<div class="cert-photo-empty">'+esc((certName()||"F").charAt(0).toUpperCase())+'</div>';
  return '<section class="cert-trf" id="certCard" aria-label="Alioth IELTS mock certificate">'
    +'<div class="cert-trf-top"><div class="cert-trf-brand"><img class="cert-logo-sm" src="assets/alioth-logo.png" alt=""><div><b>Alioth</b><small>IELTS MOCK TEST \u00b7 by selvaro</small></div></div>'
    +'<div class="cert-trf-title"><h2>Test Report Form</h2><span>MOCK \u00b7 PRACTICE CERTIFICATE \u00b7 NOT AN OFFICIAL IELTS RESULT</span></div>'
    +'<div class="cert-trf-mark"><span class="cert-mark-big">MOCK</span><small>Practice only</small></div></div>'
    +'<div class="cert-trf-body"><div class="cert-trf-photo">'+photoHtml+'</div>'
    +'<div class="cert-trf-fields"><div class="cert-field"><span>Candidate name</span><b>'+esc(certName())+'</b></div>'
    +'<div class="cert-field"><span>Test type</span><b>Alioth IELTS Mock (Academic)</b></div>'
    +'<div class="cert-field cert-field-wide"><span>Certificate date</span><b>'+esc(certDateStr())+'</b></div></div>'
    +'<div class="cert-trf-overall"><small>'+(hasProvisional?L("Provisional Overall Band","Предварительный общий балл","Dastlabki umumiy ball"):L("Overall Band Score · preliminary","Общий балл · предварительная оценка","Umumiy ball · dastlabki baho"))+'</small><b>'+bandTxt+'</b>'+(hasProvisional?'<span class="cert-prov">'+L("after 2+ mocks","после 2+ моков","2+ mockdan keyin")+'</span>':"")+'</div></div>'
    +'<div class="cert-trf-scores">'+chips+'</div>'
    +'<div class="cert-trf-foot"><p class="cert-trf-note">This is a <b>practice</b> certificate from Alioth mock tests. It is <b>not</b> an official IELTS result and cannot be used for university or visa applications. Official IELTS results are issued by IELTS partners (British Council / IDP / Cambridge).</p>'
    +'<div class="cert-trf-meta"><span>Attempts completed: <b>'+attempts+'</b></span><span>Overall: <b>'+scoreTxt+'</b></span><span>Issued: '+esc(certDateStr())+'</span></div>'
    +(hasBand?'<p class="cert-trf-ready">Band ready \u2014 share it with friends or print it as PDF.</p>':hasProvisional?'<p class="cert-trf-ready">Provisional band after 2+ mocks \u2014 complete all 4 skills for the final overall band.</p>':'<p class="cert-trf-ready">Complete at least 2 mocks to see a provisional band, or all 4 skills for the final overall band.</p>')
    +'<div class="cert-actions"><button class="btn btn-primary" data-action="share-cert">'+L("Share certificate","Поделиться сертификатом","Sertifikatni ulashish")+'</button><button class="btn btn-outline" data-action="print-cert">'+L("Print / Save PDF","Печать / PDF","Chop etish / PDF")+'</button></div></div>'
    +'</section>';
}
function nextStepHTML(){
  var target=Number((S.profile&&S.profile.target)||7);
  var bySkill={};
  (S.attempts||[]).forEach(function(a){var b=Number(a.estimatedBand);if(!isFinite(b))return;(bySkill[a.skill]=bySkill[a.skill]||[]).push(b);});
  var avgs=Object.keys(bySkill).map(function(k){var arr=bySkill[k];return {skill:k,avg:arr.reduce(function(x,y){return x+y;},0)/arr.length,count:arr.length};}).sort(function(a,b){return a.avg-b.avg;});
  var weakest=avgs[0];
  var now=provisionalBand();
  var progress=now===null?0:Math.min(100,Math.round(now/target*100));
  var title,text,action,page;
  if(!S.attempts.length){title="Start with a full mock";text="One Listening or Reading mock gives you a baseline band and unlocks this report.";action=L("Open mock tests","Открыть тесты","Mock testlarni ochish");page="mocks";}
  else if(weakest&&weakest.avg<target){title=L("Focus on ","Сфокусируйтесь на ","Eʼtibor bering: ")+weakest.skill;text=L("Your average ","Ваш средний ","O‘rtacha ")+weakest.skill+" "+L("band is ","балл ","balli ")+weakest.avg.toFixed(1)+" "+L("across ","по ","bo‘yicha ")+weakest.count+" "+(CURRENT_LANG==="en"?("attempt"+(weakest.count===1?"":"s")):L("attempt","попытке","urinish"))+" · "+L("Target is ","Цель ","Maqsad ")+target.toFixed(1)+" — "+L("practise this skill next.","практикуйте этот навык дальше.","bu ko‘nikmani mashq qiling.");action="Practice "+weakest.skill.toLowerCase();page=weakest.skill==="Writing"?"writing":weakest.skill==="Speaking"?"speaking":"mocks";}
  else{title="You are at your target level";text="Your provisional band is "+certBandText(now)+", at or above your target of "+target.toFixed(1)+". Keep the momentum with another full mock.";action="Take another mock";page="mocks";}
  return '<section class="next-step surface"><div class="next-step-top"><span class="eyebrow">'+L("RECOMMENDED NEXT STEP","РЕКОМЕНДУЕМЫЙ СЛЕДУЮЩИЙ ШАГ","KEYINGI QADAM")+'</span><span class="badge accent">'+L("target","цель","maqsad")+' '+target.toFixed(1)+'</span></div><h2>'+title+'</h2><p>'+text+'</p><div class="next-progress" role="progressbar" aria-valuenow="'+progress+'" aria-valuemin="0" aria-valuemax="100"><i style="width:'+progress+'%"></i></div><div class="next-progress-label"><span>'+(now===null?"0.0":certBandText(now))+' '+L("now","сейчас","hozir")+'</span><span>'+target.toFixed(1)+' '+L("target","цель","maqsad")+'</span></div><button class="btn btn-primary btn-sm" data-page="'+page+'">'+action+' →</button></section>';
}
function results(){
  var names=["Listening","Reading","Writing","Speaking"],cards=names.map(function(s){var x=latest(s);var prev=x?S.attempts.filter(function(a){return a.skill===s&&a.id!==x.id;}).sort(function(a,b){return new Date(b.date)-new Date(a.date);})[0]:null;var delta=(x&&prev)?Number(x.estimatedBand)-Number(prev.estimatedBand):null;var trend=delta===null?"":(delta>0?" ▲ +":delta<0?" ▼ ":" — ±")+Math.abs(delta).toFixed(1);return '<div class="score-skill"><small>'+s.toUpperCase()+'</small><b>'+(x?Number(x.estimatedBand).toFixed(1):"—")+'</b><span>'+(x?L("Latest","Последняя","Oxirgi")+" · "+date(x.date)+" · "+t('mvp.preliminaryShort')+trend:L("No assessed practice yet","Пока нет оценённых попыток","Hali baholangan urinish yo‘q"))+'</span></div>';}).join("");
  var rows=S.attempts.map(function(x,xi){var prevA=S.attempts.slice(xi+1).filter(function(a){return a.skill===x.skill;})[0];var dA=prevA?Number(x.estimatedBand)-Number(prevA.estimatedBand):null;var dHtml=dA===null?"":'<small class="hist-delta '+(dA>0?"up":dA<0?"down":"")+'">'+(dA>0?"▲ +":dA<0?"▼ ":"±")+Math.abs(dA).toFixed(1)+' '+t('mvp.vsPrevious')+'</small>';return '<div class="history-row"><div class="history-date">'+date(x.date)+'</div><div class="history-main"><b>'+esc(x.title)+'</b><small>'+x.skill+(x.rawScore!=null?" · "+x.rawScore+" / 40":" · AI estimate")+' · '+t('mvp.preliminaryShort')+'</small></div><div class="history-band"><strong>'+Number(x.estimatedBand).toFixed(1)+'</strong>'+dHtml+'</div></div>';}).join("");
  var mistakes=(S.mistakes||[]),mRows=mistakes.length?mistakes.map(function(m,i){
    return '<details class="mistake-item"><summary><span class="mistake-skill">'+esc(m.skill||"Mock")+'</span><b>'+esc(String(m.q||"").slice(0,110))+'</b><small>'+date(m.date)+'</small></summary>'
      +'<div class="mistake-body"><p><span>'+L("Your answer:","Ваш ответ:")+'</span> '+esc(m.answer||"—")+'</p><p><span>'+L("Correct:","Правильно:")+'</span> '+esc(m.correct||"—")+'</p><p><span>'+L("Why:","Почему:")+'</span> '+esc(m.why||"—")+'</p>'
      +'<button class="link-button" data-action="mistake-delete" data-index="'+i+'">'+L("Remove from notebook","Убрать из тетради")+'</button></div></details>';
  }).join(''):'<p class="fine-print">'+L("Wrong mock answers appear here automatically with explanations.","Неверные ответы из мок-тестов появятся здесь с разбором.")+'</p>';
  var notebook='<section class="history-panel surface"><div class="section-head"><div><span class="eyebrow">'+L("MISTAKE NOTEBOOK","ТЕТРАДЬ ОШИБОК")+'</span><h2>'+L("Learn from every miss","Разбор ошибок")+'</h2></div>'
    +(mistakes.length?'<button class="link-button" data-action="mistake-clear">'+L("Clear all","Очистить")+'</button>':'')+'</div>'+mRows+'</section>';
  app.innerHTML=heading(t('results.kicker'),t('results.title'),t('results.subtitle'))+'<div class="score-skill-grid">'+cards+'</div>'+certHTML()+nextStepHTML()+notebook+'<section class="history-panel surface"><span class="eyebrow">'+L("YOUR ATTEMPTS","ВАШИ ПОПЫТКИ","URINISHLARINGIZ")+'</span><h2>'+L("Practice history","История попыток","Urinishlar tarixi")+'</h2>'+(rows||'<div class="empty-box">Complete a mock or request AI feedback to see a result.</div>')+'</section><p class="score-disclaimer">'+t('results.allScoresEstimate')+' · '+t('misc.provenanceDet')+'</p>';
}
function profile(){
  var p=S.profile||{name:"",target:"7.0",level:"",date:"",minutes:60};
  var verified=isVerified();
  var optsTarget=["5.5","6.0","6.5","7.0","7.5","8.0","8.5","9.0"];
  var optsLevel=["Beginner","Elementary","Intermediate","Upper Intermediate","Advanced"];
  var optsMin=[20,30,45,60,90,120,150,180];
  var daysLeft=function(){if(!p.date)return null;return Math.max(0,Math.ceil((new Date(p.date+"T00:00:00")-new Date())/86400000));};
  var dateHint=function(d){
    if(d===null)return t('profileV2.dateOpt');
    if(d===0)return t('profileV2.dateToday');
    return t('profileV2.dateDays',{n:d});
  };
  var d0=daysLeft();
  var targetOpts=optsTarget.map(function(x){return '<option '+(p.target===x?"selected":"")+'>'+x+'</option>';}).join("");
  var levelOpts='<option value="">'+t('profileV2.chooseLevel')+'</option>'+optsLevel.map(function(x){return '<option '+(p.level===x?"selected":"")+'>'+x+'</option>';}).join("");
  var minOpts=optsMin.map(function(x){return '<option value="'+x+'" '+(Number(p.minutes)===x?"selected":"")+'>'+fmtMin(x)+'</option>';}).join("");
  app.innerHTML=heading(t('profile.kicker'),t('profile.title'),t('profile.subtitle'))
  +'<form id="profileForm" class="prof-simple surface">'
    +'<div class="prof-head"><span class="avatar avatar-lg" id="profileAvatar">'+avatarInner(p)+'</span>'
    +'<div class="prof-head-copy"><b id="profNamePreview">'+esc(p.name||t('chrome.yourProfile'))+(verified?' <span class="verified-tick" title="'+esc(t('chrome.verified'))+'">✓</span>':'')+'</b>'
    +'<small>'+(verified?L("Account connected · progress synced","Аккаунт подключён · прогресс синхронизируется","Hisob ulangan · natijalar sinxron"):t('status.localChip'))+'</small>'
    +'<div class="photo-actions"><label class="btn btn-outline btn-sm photo-upload">'+L("Upload photo","Загрузить фото","Rasm yuklash")+'<input id="photoInput" type="file" accept="image/*"></label>'
    +(p.photo?'<button type="button" class="btn btn-outline btn-sm" data-action="remove-photo">'+L("Remove","Удалить","O‘chirish")+'</button>':'')+'</div></div></div>'
    +'<p class="prof-summary-line">'+t('profileV2.target')+': <b id="sumTarget">'+esc(p.target||"—")+'</b> · '+t('profileV2.daysLeft')+': <b id="sumDays">'+(d0===null?"—":d0)+'</b> · '+t('profileV2.perWeek')+': <b id="sumHours">'+fmtHours(p.minutes)+'</b> · '+t('profileV2.level')+': <b id="sumLevel">'+esc(p.level||"—")+'</b></p>'
    +'<div class="form-grid prof-fields">'
      +'<label class="prof-field"><span>'+t('profileV2.name')+'</span><input name="name" value="'+esc(p.name)+'" placeholder="'+L("e.g. Ali","например, Али","masalan, Ali")+'"></label>'
      +'<label class="prof-field"><span>'+t('profileV2.target')+'</span><select name="target">'+targetOpts+'</select></label>'
      +'<label class="prof-field"><span>'+t('profileV2.level')+'</span><select name="level">'+levelOpts+'</select></label>'
      +'<label class="prof-field"><span>'+t('profileV2.examDate')+'</span><input name="date" type="date" value="'+esc(p.date)+'"><small id="profDateHint">'+dateHint(d0)+'</small></label>'
      +'<label class="prof-field"><span>'+t('profileV2.daily')+'</span><select name="minutes">'+minOpts+'</select><small id="profTimeHint">'+fmtHours(p.minutes)+'</small></label>'
    +'</div>'
    +'<div class="prof-actions"><button class="btn btn-primary" type="submit">'+t('profileV2.save')+'</button><span class="prof-save-note">'+t('profileV2.saveNote')+'</span></div>'
    +'<div class="prof-backup"><div><span class="eyebrow">'+t('status.savedAt')+'</span><b id="lastSavedText">'+esc(savedLabel())+'</b><p class="fine-print">'+(server?t('status.cloudNote'):t('status.backupNote'))+'</p></div><div class="ai-key-actions"><button type="button" class="btn btn-outline btn-sm" data-action="export-data">'+t('status.export')+'</button><button type="button" class="btn btn-outline btn-sm" data-action="import-data">'+t('status.import')+'</button><input id="importFile" type="file" accept="application/json,.json" hidden></div></div>'
  +'</form>';
  var f=document.getElementById("profileForm");
  function refresh(){
    var nm=(f.elements.name.value||"").trim(),tg=f.elements.target.value,mn=Number(f.elements.minutes.value)||60,lv=f.elements.level.value,dt=f.elements.date.value;
    var d=dt?Math.max(0,Math.ceil((new Date(dt+"T00:00:00")-new Date())/86400000)):null;
    document.getElementById("sumTarget").textContent=tg;
    document.getElementById("sumDays").textContent=d===null?"—":d;
    document.getElementById("sumHours").textContent=fmtHours(mn);
    document.getElementById("sumLevel").textContent=lv||"—";
    document.getElementById("profDateHint").textContent=dateHint(d);
    document.getElementById("profTimeHint").textContent=fmtHours(mn);
    document.getElementById("profNamePreview").innerHTML=esc(nm||t('chrome.yourProfile'))+(verified?' <span class="verified-tick" title="'+esc(t('chrome.verified'))+'">✓</span>':'');
  }
  f.addEventListener("input",refresh);f.addEventListener("change",refresh);
}
function settings(){
  var st=S.settings||{};
  var langBtn=function(v,label){return '<button class="set-seg '+(CURRENT_LANG===v?'active':'')+'" data-action="lang" data-value="'+v+'">'+label+'</button>';};
  var themeBtn=function(v,label){return '<button class="set-seg '+(st.theme===v?'active':'')+'" data-action="theme" data-value="'+v+'">'+label+'</button>';};
  app.innerHTML=heading(t('settings.kicker'),t('settings.title'),t('settings.subtitle'))
  +'<section class="set-card surface">'
    +'<div class="set-row"><div class="set-label"><b>'+t('settingsV2.language')+'</b><small>'+L("Interface language","Язык интерфейса","Interfeys tili")+'</small></div><div class="set-segs">'+langBtn('en','English')+langBtn('ru','Русский')+langBtn('uz','O‘zbek')+'</div></div>'
    +'<div class="set-row"><div class="set-label"><b>'+t('settingsV2.colourTheme')+'</b><small>'+L("Light is calm in the day, dark at night.","Светлая — днём, тёмная — вечером.","Kunduzi yorug‘, kechasi to‘q.")+'</small></div><div class="set-segs">'+themeBtn('light',t('settingsV2.light'))+themeBtn('dark',t('settingsV2.dark'))+'</div></div>'
    +'<div class="set-row"><div class="set-label"><b>'+t('settingsV2.accent')+'</b></div><div class="accent-row set-swatches">'
      +["coral","violet","ocean","teal","amber","pink"].map(function(k){return '<button class="accent-swatch '+(st.accent===k?'active':'')+'" data-action="accent" data-value="'+k+'" title="'+k+'"><i style="background:'+({coral:"#ff4d4d",violet:"#7c3aed",ocean:"#2563eb",teal:"#0d9488",amber:"#d97706",pink:"#db2777"}[k])+'"></i></button>';}).join("")
    +'</div></div>'
    +'<div class="set-row"><div class="set-label"><b>'+L("Study reminders","Напоминания о занятиях","Mashq eslatmalari")+'</b><small>'+L("A gentle nudge to keep your streak.","Мягкое напоминание, чтобы не терять серию.","Seriyani saqlash uchun muloyim eslatma.")+'</small></div><button class="set-toggle '+(st.reminders?'on':'')+'" data-action="reminder-toggle" role="switch" aria-checked="'+!!st.reminders+'"><i></i><span>'+(st.reminders?L("On","Вкл","Yoqilgan"):L("Off","Выкл","O‘chiq"))+'</span></button></div>'
    +'<div class="set-row"><div class="set-label"><b>'+t('data.account')+'</b><small>'+(server?esc(account):currentLocalUser()?esc(currentLocalUser().email):L("Sign in to sync progress across devices.","Войдите, чтобы синхронизировать прогресс.","Sinxron uchun kiring."))+'</small></div><button class="btn btn-outline btn-sm" data-action="open-account">'+(server||currentLocalUser()?t('accountV2.connected'):t('accountV2.signIn'))+'</button></div>'
    +'<div class="set-row set-progress"><div class="set-label"><b>'+t('settingsV2.yourData')+'</b><small>'+(server?t('status.cloudNote'):t('status.backupNote'))+'</small></div>'
    +'<div class="set-progress-line"><span class="data-chip '+(server?'data-chip-cloud':'data-chip-local')+'">'+(server?t('status.cloudChip'):currentLocalUser()?t('status.localAccChip'):t('status.localChip'))+'</span><small>'+t('status.savedAt')+': <b id="lastSavedText">'+esc(savedLabel())+'</b></small></div>'
    +'<div class="set-actions"><button class="btn btn-outline btn-sm" data-action="export-data">'+t('status.export')+'</button><button class="btn btn-outline btn-sm" data-action="import-data">'+t('status.import')+'</button><button class="link-button" data-action="export-diag">'+t('syncUI.diag')+'</button><input id="importFile" type="file" accept="application/json,.json" hidden></div></div>'
    +'<div class="set-row set-danger"><div class="set-label"><b>'+t('settingsV2.clearData')+'</b><small>'+L("Export a backup first — this cannot be undone.","Сначала экспортируйте копию — действие нельзя отменить.","Avval zaxira oling — qaytarib bo‘lmaydi.")+'</small></div><button class="btn btn-outline btn-sm set-clear-btn" data-action="clear-data">'+t('settingsV2.clearBtn')+'</button></div>'
  +'</section>';
}
var ACCENTS={coral:{a:"#ff4d4d",s:"#ffe6e6",p:"#a855f7"},violet:{a:"#7c3aed",s:"#ede9fe",p:"#ff4d4d"},ocean:{a:"#2563eb",s:"#dbeafe",p:"#06b6d4"},teal:{a:"#0d9488",s:"#ccfbf1",p:"#4f46e5"},amber:{a:"#d97706",s:"#fef3c7",p:"#e11d48"},pink:{a:"#db2777",s:"#fce7f3",p:"#8b5cf6"}};
function applyAccent(){
  var key=(S.settings&&S.settings.accent)||"coral";
  var ac=ACCENTS[key]||ACCENTS.coral;
  var r=document.documentElement.style;
  r.setProperty("--accent",ac.a);
  r.setProperty("--accent-soft",ac.s);
  r.setProperty("--accent-purple",ac.p);
  r.setProperty("--accent-purple-soft",ac.s);
}
function speakWord(w){
  if(!w)return;
  try{stopAudio(true);}catch(e){}
  if(window.speechSynthesis){speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(w);u.lang="en-GB";u.rate=.85;speechSynthesis.speak(u);}
}
function timeAgo(ts){
  var s=Math.max(1,Math.floor((Date.now()-new Date(ts).getTime())/1000));
  if(s<60)return s+'s';
  if(s<3600)return Math.floor(s/60)+'m';
  if(s<86400)return Math.floor(s/3600)+'h';
  return Math.floor(s/86400)+'d';
}
function shortDevice(ua){
  ua=String(ua||"");
  if(/iphone|ipad|ipod/i.test(ua))return "iPhone / iPad";
  if(/android/i.test(ua))return "Android";
  if(/windows/i.test(ua))return "Windows";
  if(/macintosh|mac os/i.test(ua))return "Mac";
  if(/linux/i.test(ua))return "Linux";
  return "Browser";
}
function render(){
  try{document.body.classList.toggle("in-exam",!!run);document.body.classList.remove("in-funnel");chrome();if(page==="home")home();else if(page==="mocks")mocks();else if(page==="writing")writing();else if(page==="speaking")speaking();else if(page==="plan")plan();else if(page==="vocab")vocab();else if(page==="games")games();else if(page==="tools")tools();else if(page==="results")results();else if(page==="profile")profile();else if(page==="quiz")quiz();else if(page==="pricing")pricing();else settings();document.querySelectorAll("[data-page]").forEach(function(b){b.onclick=function(){nav(b.dataset.page);};});
  }catch(err){
    console.error("Alioth render error:",err);
    clearInterval(examTick);run=null;
    document.body.classList.remove("in-exam","in-funnel");
    var v=document.getElementById("view");
    if(v)v.innerHTML='<section class="error-boundary surface"><span class="eyebrow">ALIOTH · RECOVERY</span><h2>'+esc(L("This section could not be displayed","Не удалось открыть раздел","Bo‘limni ko‘rsatib bo‘lmadi"))+'</h2><p>'+esc(L("Your saved progress is intact. Try reopening this section.","Сохранённый прогресс цел. Попробуйте открыть раздел снова."))+'</p><button class="btn btn-primary" data-action="recover-render">'+esc(L("Reload section","Перезагрузить раздел"))+'</button></section>';
  }
}
document.addEventListener("click",function(e){
  var b=e.target.closest("[data-action]");if(!b)return;var a=b.dataset.action;
  if(a==="close"){if(b.classList.contains("modal-backdrop")&&e.target.closest(".modal"))return;modalRoot.innerHTML="";return;}
  if(a==="start-test"){startTest(b.dataset.id);return;}
  if(a==="resume-test"){startTest(b.dataset.id);return;}
  if(a==="mock-filter"){mockFilter=b.dataset.value;mocks();return;}
  if(a==="leave"){if(run&&!confirm("Leave this mock? Answers will not be submitted."))return;clearInterval(examTick);run=null;mocks();return;}
  if(a==="back-mocks"){nav("mocks");return;}
  if(a==="answer"){var qa=Number(b.dataset.q);run.answers[qa]=Number(b.dataset.index);saveMockDraft();run.i=qa;var cardA=b.closest(".sheet-q")||b.closest(".pq-mcq")||b.parentElement;if(cardA){cardA.querySelectorAll(".answer-option,.pq-opt").forEach(function(x){x.classList.toggle("chosen",x===b);});}var dq=document.querySelectorAll(".mini-map-dots .question-dot")[qa];if(dq)dq.classList.toggle("answered",true);updateAnsweredCount();return;}
  if(a==="multi-answer"){var qm=Number(b.dataset.q);run.answers[qm]=Array.isArray(run.answers[qm])?run.answers[qm]:[];var curM2=run.answers[qm].slice();var ixM2=Number(b.dataset.index);var posM2=curM2.indexOf(ixM2);if(posM2>=0)curM2.splice(posM2,1);else curM2.push(ixM2);run.answers[qm]=curM2;saveMockDraft();run.i=qm;var cardM=b.closest(".sheet-q")||b.closest(".pq-mcq")||b.parentElement;if(cardM){var optsM=cardM.querySelectorAll(".answer-option,.pq-opt");optsM.forEach(function(x){x.classList.toggle("chosen",curM2.indexOf(Number(x.dataset.index))>=0);});}var dq2=document.querySelectorAll(".mini-map-dots .question-dot")[qm];if(dq2)dq2.classList.toggle("answered",curM2.length>0);updateAnsweredCount();return;}
  if(a==="jump"){document.body.classList.remove("qnav-open");var tJ=cur(),nJ=Number(b.dataset.index);run.i=nJ;var sJ=sec(tJ,nJ);if(sJ!==run.sec){run.sec=sJ;exam();}var rJ=sheetRange(tJ,sJ);var yJ=document.getElementById("q-"+nJ);if(yJ)window.scrollTo(0,Math.max(0,yJ.getBoundingClientRect().top+window.scrollY-180));return;}
  if(a==="jump-section"){var tJ2=cur();run.sec=Number(b.dataset.section);run.i=sheetRange(tJ2,run.sec)[0];if(tJ2.skill==="Listening"){listenPrepStart(run.sec);return;}exam();window.scrollTo(0,0);return;}
  if(a==="submit"){var ttSub=cur();var n=ttSub.questions.filter(function(qq,jj){return !hasAns(qq,run.answers[jj]);}).length;if(n&&!confirm(n+" unanswered questions. Submit anyway?"))return;finish(false);return;}
  if(a==="audio"){playAudio(Number(b.dataset.section));return;}
  if(a==="review-audio"){var rt=tests.find(function(x){return x.id===b.dataset.id;});if(!rt)return;stopAudio(true);audioFiles=sectionAudioFiles(rt.sections[Number(b.dataset.section)]);audioIdx=0;playAudio(Number(b.dataset.section),rt);return;}
  if(a==="audio-prev"){audioSkip(-10);return;}
  if(a==="audio-next"){audioSkip(10);return;}
  if(a==="listen-start"){listenPrepFinish();return;}
  if(a==="sheet-view"){examSheet=b.dataset.value;render();return;}
  if(a==="wtask"){wf=b.dataset.value;wcat="All";wq="";writing();return;}
  if(a==="wcat"){wcat=b.dataset.value;writing();return;}
  if(a==="open-write"){wp=getPrompt(b.dataset.id);if(!wp)return;writeLeft=wp.minutes*60;writeStart=Date.now();writing();return;}
  if(a==="write-back"){clearInterval(writeInt);wp=null;writing();return;}
  if(a==="clear-draft"){if(confirm("Clear this draft?")){S.drafts[wp.id]={text:""};save();editor();}return;}
  if(a==="eval-write"){writeScore();return;}
  if(a==="timer"){writeStart=Date.now();writeLeft=wp.minutes*60;clearInterval(writeInt);writeInt=setInterval(function(){writeLeft=Math.max(0,writeLeft-1);var x=document.getElementById("writeClock");if(x)x.textContent=clock(writeLeft);updateWritePace();if(writeLeft===0){clearInterval(writeInt);toast("Writing time is up. Your draft is saved.");}},1000);b.textContent="Timer running";return;}
  if(a==="full-next"){fullStep=Math.min(2,fullStep+1);speaking();return;}
  if(a==="full-prev"){fullStep=Math.max(0,fullStep-1);speaking();return;}
  if(a==="mode"){mode=b.dataset.value;fullStep=0;speaking();return;}
  if(a==="cue"){ci=Number(b.dataset.index);discardRec();speaking();return;}
  if(a==="ccat"){ccat=b.dataset.value;speaking();return;}
  if(a==="prep"){prep();return;}
  if(a==="start-rec"){record();return;}
  if(a==="stop-rec"){stopRec();return;}
  if(a==="discard-rec"){discardRec();speaking();return;}
  if(a==="eval-speech"){speechScore();return;}
  if(a==="game-runner"){startRunner();return;}
  if(a==="runner-answer"){runnerAnswer(Number(b.dataset.index));return;}
  if(a==="game-speak"){startSpeak();return;}
  if(a==="game-challenge"){startChallenge();return;}
  if(a==="challenge-prep"){challengePhase("prep");return;}
  if(a==="challenge-speak"){challengePhase("speak");return;}
  if(a==="challenge-new"){startChallenge();return;}
  if(a==="back-games"){clearInterval(gameTick);game=null;games();return;}
  if(a==="quiz-ans"){quizAns(Number(b.dataset.index));return;}
  if(a==="quiz-back"){if(QUIZ_STEP>0){QUIZ_STEP--;}quiz();return;}
  if(a==="quiz-next"){quizNext();return;}
  if(a==="plan-get-access"){planGetAccess();return;}
  if(a==="sale-enter"){planLoading();return;}
  if(a==="my-plan"){if(localStorage.getItem('fp.funnel')==='v2'){planResult();return;}QUIZ_STEP=0;QUIZ_ANS={};quiz();return;}
  if(a==="pricing-buy"){if(server||localStorage.getItem('fp.session')){toast("Оформление заказа… Скоро будет интеграция оплаты.");}else{showAuthGate("register");}return;}
  if(a==="game-nytree"){startNYTree();return;}
  if(a==="nytree-answer"){nytreeAnswer(Number(b.dataset.index));return;}
  if(a==="game-colloc"){startColloc();return;}
  if(a==="colloc-answer"){collocAnswer(Number(b.dataset.index));return;}
  if(a==="save-ai-key"){var ki=document.getElementById("aiKeyInput");var kv=ki?ki.value.trim():"";if(!kv){toast("Paste a key first.");return;}localStorage.setItem('fp.openaiKey',kv);toast("AI key saved in this browser.");return;}
  if(a==="clear-ai-key"){localStorage.removeItem('fp.openaiKey');var ki2=document.getElementById("aiKeyInput");if(ki2)ki2.value="";toast("AI key removed.");return;}
  if(a==="save-api-base"){var av=(document.getElementById("apiBaseInput")||{}).value||"";av=String(av).trim().replace(/\/+$/,"");if(av&&!/^https?:\/\//i.test(av)){toast("Enter a URL starting with https://");return;}if(av)localStorage.setItem('fp.apiBase',av);else localStorage.removeItem('fp.apiBase');toast(av?"Server URL saved. Sign in to sync.":"Using the built-in local server.");render();return;}
  if(a==="clear-api-base"){localStorage.removeItem('fp.apiBase');toast("Using the built-in local server.");render();return;}
  if(a==="accent"){S.settings.accent=b.dataset.value;save();render();return;}
  if(a==="vocab-speak"){var vw=S.vocab.find(function(x){return x.id===b.dataset.id;});if(vw)speakWord(vw.word+(vw.example?". "+vw.example:""));return;}
  if(a==="share-cert"){var ob=overallBand();var txt="Alioth IELTS practice certificate \u00b7 "+certName()+" \u00b7 Overall practice band: "+(ob!==null?ob.toFixed(1):"\u2014")+" \u00b7 https://selavroco.github.io/alioth/";if(navigator.share){navigator.share({title:"Alioth certificate",text:txt}).catch(function(){});}else if(navigator.clipboard){navigator.clipboard.writeText(txt).then(function(){toast("Certificate text copied \u2014 paste it anywhere to share.");});}else{toast(txt);}return;}
  if(a==="print-cert"){window.print();return;}
  if(a==="theme"){S.settings.theme=b.dataset.value;save();render();return;}
  if(a==="lang"){setLang(b.dataset.value);return;}
  if(a==="focus-mode"){
    var on=document.body.classList.toggle('focus-mode');
    try{
      if(on&&document.documentElement.requestFullscreen){var pr=document.documentElement.requestFullscreen();if(pr&&pr.catch)pr.catch(function(){});}
      else if(!on&&document.fullscreenElement){document.exitFullscreen();}
    }catch(e){}
    return;
  }
  if(a==="onboard-next"){
    var nm=(document.getElementById('quizName')||{}).value||"";
    nm=String(nm).trim();
    if(nm.length<2){toast(L("Enter your name or skip it — you can add it later in Profile.","Введите имя или пропустите — добавите позже в профиле.","Ismingizni kiriting yoki o‘tkazib yuboring."));return;}
    MINI.name=nm;MINI.answers={};miniSaveState('ready');renderMiniReady();return;
  }
  if(a==="onboard-skip"){MINI.name="";MINI.answers={};miniSaveState('ready');renderMiniReady();return;}
  if(a==="mini-start"){MINI.answers={};MINI.startedAt=Date.now();miniSaveState('mock');renderMiniMock();return;}
  if(a==="mini-skip"){finishOnboarding();page="home";location.hash="home";render();return;}
  if(a==="mini-play"){miniPlayToggle();return;}
  if(a==="mini-ans"){var mq=Number(b.dataset.q);MINI.answers[mq]=Number(b.dataset.index);miniSaveState('mock');document.querySelectorAll(".pq-opt[data-q=\""+mq+"\"]").forEach(function(x){x.classList.toggle("chosen",x===b);});miniUpdateCount();return;}
  if(a==="mini-submit"){finishMini();return;}
  if(a==="qnav-toggle"){var open=document.body.classList.toggle('qnav-open');b.setAttribute('aria-expanded',String(open));return;}
  if(a==="welcome-go"){modalRoot.innerHTML="";nav(b.dataset.page);return;}
  if(a==="recover-render"){page="home";location.hash="home";render();return;}
  if(a==="oauth-apple"){startApple();return;}
  if(a==="oauth-google"){startGoogle();return;}
  if(a==="save-oauth"){
    var gid=(document.getElementById("oauthGoogleId")||{}).value.trim(),aid=(document.getElementById("oauthAppleId")||{}).value.trim();
    if(gid)localStorage.setItem('fp.oauthGoogle',gid);else localStorage.removeItem('fp.oauthGoogle');
    if(aid)localStorage.setItem('fp.oauthApple',aid);else localStorage.removeItem('fp.oauthApple');
    toast(t('oauth.saved'));settings();return;
  }
  if(a==="clear-oauth"){localStorage.removeItem('fp.oauthGoogle');localStorage.removeItem('fp.oauthApple');OAUTH.googleId="";OAUTH.appleId="";toast(t('oauth.cleared'));settings();return;}
  if(a==="setup-ai"){aiHelp();return;}
  if(a==="reminder-toggle"){S.settings.reminders=!S.settings.reminders;save();settings();return;}
  if(a==="open-account"){modalRoot.innerHTML="";accountModal();return;}
  if(a==="open-clear"){modalRoot.innerHTML="";if(confirm(t("data.resetConfirm"))){S=fresh();localStorage.removeItem(KEY);save();render();toast(t("settingsV2.cleared"));}return;}
  if(a==="export-diag"){exportDiag();return;}
  if(a==="sync-keep"){serverPending=null;setSync("syncing");save();modalRoot.innerHTML="";toast(t('syncUI.synced'));return;}
  if(a==="sync-server"){if(serverPending){S=withDefaults(serverPending);serverPending=null;ensureMeta();try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}setSync("synced");}modalRoot.innerHTML="";render();return;}
  if(a==="export-data"){exportBackup();return;}
  if(a==="import-data"){var fi=document.getElementById("importFile");if(fi)fi.click();return;}
  if(a==="mistake-delete"){if(S.mistakes&&S.mistakes[Number(b.dataset.index)]){S.mistakes.splice(Number(b.dataset.index),1);save();results();}return;}
  if(a==="mistake-clear"){if(confirm(L("Clear all saved mistakes?","Очистить все ошибки?"))){S.mistakes=[];save();results();}return;}
  if(a==="clear-data"){if(confirm("Clear this browser's profile, drafts and attempts?")){S=fresh();localStorage.removeItem(KEY);save();render();toast("Local data cleared.");}return;}
  if(a==="auth-gate-mode"){renderGateMode(b.dataset.value);return;}
  if(a==="signout-local"){flushSave().then(function(){localStorage.removeItem('fp.session');server=false;csrf="";account="";admin=false;modalRoot.innerHTML="";render();toast("Signed out.");showAuthGate("register");});return;}
  if(a==="remove-photo"){pendingPhoto="";if(S.profile)S.profile.photo="";updateLocalUser({photo:""});save();profile();return;}
  if(a==="account"){accountModal();return;}
  if(a==="auth-mode"){renderAuthMode(b.dataset.value);return;}
  if(a==="signout"){flushSave().then(function(){return serverFetch("/api/logout",{method:"POST",headers:{"X-CSRF-Token":csrf}}).catch(function(){});}).finally(function(){server=false;ai=false;csrf="";account="";admin=false;localStorage.removeItem('fp.session');modalRoot.innerHTML="";render();showAuthGate("register");});return;}
  if(a==="calc-band"){var l=Number(document.getElementById("calcL").value||0),r=Number(document.getElementById("calcR").value||0),w=Number(document.getElementById("calcW").value||0),s=Number(document.getElementById("calcS").value||0);var avg=((l/40*9)+(r/40*9)+w+s)/4;document.getElementById("calcResult").textContent="Estimated overall band: "+Math.round(avg*2)/2;return;}
  if(a==="calc-listening"){var n=Number(document.getElementById("calcListening").value||0);var b=bandRaw(n);document.getElementById("calcListeningResult").textContent="Estimated Listening band: "+b;return;}
  if(a==="calc-reading"){var n=Number(document.getElementById("calcReading").value||0);var b=bandRaw(n);document.getElementById("calcReadingResult").textContent="Estimated Reading band: "+b;return;}
  if(a==="vocab-add"){var word=document.getElementById("vocabWord").value.trim(),trans=document.getElementById("vocabTrans").value.trim(),ex=document.getElementById("vocabEx").value.trim();if(!word)return;S.vocab.push({id:"v"+Date.now(),word:word,translation:trans,example:ex,level:0,nextReview:Date.now(),lastReview:null});save();document.getElementById("vocabWord").value="";document.getElementById("vocabTrans").value="";document.getElementById("vocabEx").value="";vocab();return;}
  if(a==="vocab-rate"){reviewWord(b.dataset.id,Number(b.dataset.grade));vocab();return;}
  if(a==="vocab-review"){reviewWord(b.dataset.id,2);vocab();return;}
  if(a==="vocab-delete"){S.vocab=S.vocab.filter(function(w){return w.id!==b.dataset.id;});save();vocab();return;}
  if(a==="plan-done"){var i=Number(b.dataset.index);if(S.plan.days[i])S.plan.days[i].done=true;save();plan();return;}
  if(a==="generate-plan"){
    var tg=document.getElementById("planTarget").value,dt=document.getElementById("planDate").value;
    var mn=Number((document.getElementById("planMinutes")||{}).value)||60;
    if(!dt){toast(t("plan.setGoal"));return;}
    generatePlanDays(tg,dt,mn);plan();return;}
});
document.addEventListener("keydown",function(e){
  if(e.key==="Enter"&&(e.target.id==="quizName"||e.target.id==="quizEmail")){e.preventDefault();quizNext();return;}
});
document.addEventListener("input",function(e){
  if(e.target.classList&&e.target.classList.contains("pq-blank")&&e.target.dataset.miniQ!==undefined){MINI.answers[Number(e.target.dataset.miniQ)]=e.target.value;miniSaveState('mock');miniUpdateCount();return;}
  if(e.target.classList&&e.target.classList.contains("fill-answer")&&run){var qf=Number(e.target.dataset.q);run.answers[qf]=e.target.value;saveMockDraft();var df=document.querySelectorAll(".mini-map-dots .question-dot")[qf];if(df)df.classList.toggle("answered",String(e.target.value).trim()!=="");updateAnsweredCount();return;}
  if(e.target.id==="essay"&&wp){var d=S.drafts[wp.id]||{text:""};d.text=e.target.value;d.updated=new Date().toISOString();S.drafts[wp.id]=d;clearTimeout(essaySaveT);essaySaveT=setTimeout(save,600);var x=document.getElementById("wordCount");if(x)x.textContent=wc(d.text);updateWritePace();}
  if(e.target.id==="writeSearch"||e.target.id==="cueSearch"){
    var id=e.target.id,val=e.target.value,pos=e.target.selectionStart;
    clearTimeout(searchT);
    searchT=setTimeout(function(){
      if(id==="writeSearch"){wq=val;writing();var x=document.getElementById("writeSearch");if(x){x.focus();x.setSelectionRange(pos,pos);}}
      else{cq=val;speaking();var y=document.getElementById("cueSearch");if(y){y.focus();y.setSelectionRange(pos,pos);}}
    },220);
  }
});
document.addEventListener("change",function(e){if(e.target.classList&&e.target.classList.contains("pq-select")&&run){var qn=Number(e.target.dataset.q);run.answers[qn]=Number(e.target.value);saveMockDraft();return;} if(e.target.id==="essay"){clearTimeout(essaySaveT);save();}if(e.target.id==="topicSelect"){ci=Number(e.target.value);speaking();}if(e.target.id==="photoInput"&&e.target.files&&e.target.files[0])readPhotoFile(e.target.files[0]);if(e.target.id==="importFile"&&e.target.files&&e.target.files[0])importBackup(e.target.files[0]);});
document.addEventListener("submit",function(e){
  if(e.target.id==="profileForm"){e.preventDefault();var f=new FormData(e.target);S.profile={name:String(f.get("name")||"").trim(),target:f.get("target"),level:f.get("level"),date:f.get("date"),minutes:Number(f.get("minutes")),photo:(pendingPhoto!==null?pendingPhoto:(((S.profile||{}).photo)||""))};if(currentLocalUser())updateLocalUser({photo:S.profile.photo,name:S.profile.name});pendingPhoto=null;save();toast("Profile saved.");nav("home");}
  if(e.target.id==="accountForm"){e.preventDefault();saveAccount(e.target);}
  if(e.target.id==="gateForm"){e.preventDefault();serverAvailable().then(function(ok){if(ok){serverAuthSubmit(e.target,true);}else{saveLocalAccount(e.target,true);}});}
});
document.getElementById("themeToggle").onclick=function(){S.settings.theme=S.settings.theme==="dark"?"light":"dark";save();render();};
document.getElementById("accountButton").onclick=dataDrawer;
document.getElementById("sidebarToggle").onclick=function(){var x=document.body.classList.toggle("sidebar-collapsed");this.setAttribute("aria-expanded",String(!x));this.textContent=x?"›":"‹";};
window.addEventListener("beforeunload",function(e){if(unsavedWork()){e.preventDefault();e.returnValue="";}});
window.addEventListener("hashchange",function(){if(!guardLeave()){history.replaceState(null,"",""+(page?"#"+page:""));return;}var p=location.hash.slice(1);if(["home","mocks","writing","speaking","plan","vocab","games","tools","results","profile","quiz","plan","pricing","settings"].indexOf(p)>=0){page=p;run=null;clearInterval(examTick);clearInterval(gameTick);clearInterval(pricingTick);clearInterval(planLoadTick);clearInterval(saleTick);render();}});
function localUsers(){try{return JSON.parse(localStorage.getItem('fp.users')||'{}');}catch(e){return {};}}
function saveLocalUsers(u){try{localStorage.setItem('fp.users',JSON.stringify(u));}catch(e){}}
function currentLocalUser(){var em=localStorage.getItem('fp.session');if(!em)return null;var u=localUsers()[em];return u?Object.assign({email:em},u):null;}
function isVerified(){return server?!!account:!!currentLocalUser();}
function updateLocalUser(patch){var em=localStorage.getItem('fp.session');if(!em)return;var us=localUsers();if(!us[em])return;Object.assign(us[em],patch);saveLocalUsers(us);}
async function hashPassword(email,pw){var salt=String(email||"").toLowerCase();if(window.crypto&&crypto.subtle){var buf=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(salt+"::"+pw));return Array.from(new Uint8Array(buf)).map(function(x){return x.toString(16).padStart(2,"0");}).join("");}var h=0,st=salt+"::"+pw;for(var i=0;i<st.length;i++)h=(h*31+st.charCodeAt(i))>>>0;return "h"+h;}
function avatarInner(p){var lu=currentLocalUser(),ph=(lu&&lu.photo)||(p&&p.photo)||"";if(ph)return '<img src="'+ph+'" alt="">';return '<svg class="avatar-silhouette" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="23" r="11"/><path d="M11 58c1-12 10-19 21-19s20 7 21 19z"/></svg>';}
function readPhotoFile(file){var rd=new FileReader();rd.onload=function(){var img=new Image();img.onload=function(){var max=256,sc=Math.min(1,max/Math.max(img.width||1,img.height||1)),cv=document.createElement("canvas");cv.width=Math.max(1,Math.round((img.width||1)*sc));cv.height=Math.max(1,Math.round((img.height||1)*sc));cv.getContext("2d").drawImage(img,0,0,cv.width,cv.height);var data=cv.toDataURL("image/jpeg",0.85);pendingPhoto=data;if(S.profile){S.profile.photo=data;save();}updateLocalUser({photo:data});var av=document.getElementById("profileAvatar");if(av)av.innerHTML='<img src="'+data+'" alt="">';chrome();var av2=document.getElementById("profileAvatar");if(av2)av2.innerHTML='<img src="'+data+'" alt="">';};img.src=String(rd.result||"");};rd.readAsDataURL(file);}
function authGateHTML(mode){
  var create=mode!=="login";
  return '<div class="modal-backdrop auth-gate"><section class="modal auth-gate-card"><img class="auth-logo-img" src="assets/alioth-logo.png" alt="Alioth logo"><p class="eyebrow">ALIOTH \u00b7 BY SELVARO</p><h2>'+L("Welcome to Alioth","\u0414\u043e\u0431\u0440\u043e \u043f\u043e\u0436\u0430\u043b\u043e\u0432\u0430\u0442\u044c \u0432 Alioth","Aliothga xush kelibsiz")+'</h2><p class="modal-lead">'+L("Create an account with your email and a password to save your personal plan, progress and results.","Создайте аккаунт с email и паролем — персональный план и прогресс сохранятся.","Email va parol bilan hisob yarating — shaxsiy reja va natijalar saqlanadi.")+'</p><div class="account-tabs"><button class="'+(create?"active":"")+'" data-action="auth-gate-mode" data-value="register">'+L("Create account","\u0421\u043e\u0437\u0434\u0430\u0442\u044c \u0430\u043a\u043a\u0430\u0443\u043d\u0442","Hisob yaratish")+'</button><button class="'+(!create?"active":"")+'" data-action="auth-gate-mode" data-value="login">'+L("Sign in","\u0412\u043e\u0439\u0442\u0438","Kirish")+'</button></div><form id="gateForm" data-mode="'+(create?"register":"login")+'"><label>Email<input name="email" type="email" required placeholder="you@gmail.com" value="'+esc(QUIZ_ANS[1]||(S.profile&&S.profile.email)||"")+'"></label><label>'+L("Password (min. 9 characters)","\u041f\u0430\u0440\u043e\u043b\u044c (\u043c\u0438\u043d. 9 \u0441\u0438\u043c\u0432\u043e\u043b\u043e\u0438)","Parol (kamida 9 belgi)")+'<input name="password" type="password" minlength="9" required></label><button class="btn btn-primary full-width" id="gateSubmit">'+(create?L("Create account \u2192","\u0421\u043e\u0437\u0434\u0430\u0442\u044c \u0430\u043a\u043a\u0430\u0443\u043d\u0442 \u2192","Hisob yaratish \u2192"):L("Sign in \u2192","\u0412\u043e\u0439\u0442\u0438 \u2192","Kirish \u2192"))+'</button></form><button type="button" class="link-button" data-action="close" style="display:block;margin:10px auto 0">← Назад</button></form><p class="fine-print">'+L("By selvaro \u00b7 Accounts and results are saved on the server.","By selvaro \u00b7 \u0410\u043a\u043a\u0430\u0443\u043d\u0442 \u0438 \u0440\u0435\u0437\u0443\u043b\u044c\u0442\u0430\u0442\u044b \u0441\u043e\u0445\u0440\u0430\u043d\u044f\u044e\u0442\u0441\u044f \u043d\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0435.","By selvaro \u00b7 Hisob va natijalar serverda saqlanadi.")+'</p></section></div>';
}
function showAuthGate(mode){root.innerHTML=authGateHTML(mode||"register");}
function renderGateMode(m){var f=document.getElementById("gateForm");if(f)f.dataset.mode=m;var b=document.getElementById("gateSubmit");if(b)b.textContent=m==="login"?L("Sign in \u2192","\u0412\u043e\u0439\u0442\u0438 \u2192","Kirish \u2192"):L("Create account \u2192","\u0421\u043e\u0437\u0434\u0430\u0442\u044c \u0430\u043a\u043a\u0430\u0443\u043d\u0442 \u2192","Hisob yaratish \u2192");document.querySelectorAll(".account-tabs button").forEach(function(x){x.classList.toggle("active",x.dataset.value===m);});}
function maybeAuthGate(){if(server||localStorage.getItem('fp.session'))return;showAuthGate("register");}
async function saveLocalAccount(form,isGate){
  var fd=new FormData(form),mode=form.dataset.mode||"login",email=String(fd.get("email")||"").trim().toLowerCase(),pw=String(fd.get("password")||"");
  var btn=document.getElementById(isGate?"gateSubmit":"authSubmit");if(btn)btn.disabled=true;
  function fail(msg){toast(msg);if(btn)btn.disabled=false;}
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){fail(L("Enter a valid email address.","\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043a\u043e\u0440\u0440\u0435\u043a\u0442\u043d\u044b\u0439 email.","To\u2018g\u2018ri email kiriting."));return;}
  if(pw.length<9){fail(L("Password must be at least 9 characters.","\u041f\u0430\u0440\u043e\u043b\u044c \u0434\u043e\u043b\u0436\u0435\u043d \u0431\u044b\u0442\u044c \u043d\u0435 \u043a\u043e\u0440\u043e\u0440\u0435 9 \u0441\u0438\u043c\u0432\u043e\u043b\u043e\u0432.","Parol kamida 9 belgidan iborat bo\u2018lsin."));return;}
  var users=localUsers(),hash=await hashPassword(email,pw);
  if(mode==="register"){if(users[email]){fail(L("This email already has an account \u2014 sign in instead.","\u0423 \u044d\u0442\u043e\u0433\u043e email \u0443\u0436\u0435 \u0435\u0441\u0442\u044c \u0430\u043a\u043a\u0430\u0443\u043d\u0442 \u2014 \u0432\u043e\u0439\u0434\u0438\u0442\u0435.","Bu emailda hisob bor \u2014 kirishni tanlang."));renderGateMode("login");return;}users[email]={passHash:hash,name:"",photo:"",verified:true,createdAt:new Date().toISOString()};}
  else{var u=users[email];if(!u||u.passHash!==hash){fail(L("Email or password is incorrect.","Email \u0438\u043b\u0438 \u043f\u0430\u0440\u043e\u043b\u044c \u043d\u0435\u0432\u0435\u0440\u043d\u044b.","Email yoki parol noto\u2018g\u2018ri."));return;}}
  saveLocalUsers(users);localStorage.setItem('fp.session',email);account=email;server=false;
  var rec=users[email];if(rec&&(rec.photo||rec.name)){S.profile=Object.assign({target:"7.0",minutes:60},S.profile||{},{name:(S.profile&&S.profile.name)||rec.name||"",photo:(S.profile&&S.profile.photo)||rec.photo||""});}
  save();modalRoot.innerHTML="";toast(L("Welcome! Account created \u2713","\u0414\u043e\u0431\u0440\u043e \u043f\u043e\u0436\u0430\u043b\u043e\u0432\u0430\u0442\u044c! \u0410\u043a\u043a\u0430\u0443\u043d\u0442 \u0441\u043e\u0437\u0434\u0430\u043d \u2713","Xush kelibsiz! Hisob yaratildi \u2713"));render();
}
function staticHost(){return location.protocol==="file:"||!/^https?:$/.test(location.protocol)||/\.github\.io$/.test(location.hostname);}
function dataDrawer(){
  var body='<div class="data-status"><span class="data-chip '+(server?'data-chip-cloud':'data-chip-local')+'">'+(server?t('status.cloudChip'):t('status.localChip'))+'</span>'
    +'<small>'+t('status.savedAt')+': <b>'+esc(savedLabel())+'</b></small></div>'
    +'<p class="fine-print">'+(server?t('status.cloudNote'):t('status.backupNote'))+'</p>'
+(syncStatus==="conflict"?'<p class="fine-print">'+t('syncUI.conflictText')+'</p><div class="drawer-actions"><button type="button" class="btn btn-primary full-width" data-action="sync-keep">'+t('syncUI.keepLocal')+'</button><button type="button" class="btn btn-outline full-width" data-action="sync-server">'+t('syncUI.useServer')+'</button></div>':'')
    +'<div class="drawer-actions"><button type="button" class="btn btn-primary full-width" data-action="export-data">'+t('status.export')+'</button>'
    +'<button type="button" class="btn btn-outline full-width" data-action="import-data">'+t('status.import')+'</button>'
    +'<button type="button" class="btn btn-outline full-width" data-action="open-account">'+t('data.account')+'</button>'
    +'<button type="button" class="btn btn-outline full-width" data-action="open-clear">'+t('data.reset')+'</button>'
    +'<input id="importFile" type="file" accept="application/json,.json" hidden></div>';
  modal(t('data.title'),body);
}
function unsavedWork(){
  if(run)return t('status.leaveMock');
  if(wp){var d=S.drafts[wp.id]||{text:""};if(wc(d.text)>0||writeInt)return t('guard.writing');}
  if((rec&&rec.state==="recording")||blob)return t('guard.speaking');
  return null;
}
function guardLeave(){
  var reason=unsavedWork();
  if(reason&&!confirm(reason))return false;
  clearInterval(writeInt);writeInt=null;
  if(rec&&rec.state==="recording")stopRec();
  return true;
}
var OAUTH={googleId:"",appleId:""};
function oauthIds(){return {google:localStorage.getItem('fp.oauthGoogle')||OAUTH.googleId,apple:localStorage.getItem('fp.oauthApple')||OAUTH.appleId};}
function loadScriptOnce(url,cb){
  var old=document.querySelector('script[data-src="'+url+'"]');
  if(old&&old.dataset.loaded==="1"){cb();return;}
  if(old){old.addEventListener('load',cb,{once:true});return;}
  var sc=document.createElement('script');sc.src=url;sc.async=true;sc.dataset.src=url;
  sc.onload=function(){sc.dataset.loaded="1";cb();};
  sc.onerror=function(){toast(t('oauth.failed',{provider:"OAuth"}));};
  document.head.appendChild(sc);
}
async function oauthFinish(provider,payload){
  try{
    var r=await serverFetch('/api/oauth/'+provider,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
    var x=await r.json().catch(function(){return {};});
    if(!r.ok)throw new Error(x.error||'Sign-in failed');
    server=true;csrf=x.csrf;account=x.user.email;admin=!!(x.user&&x.user.admin);ai=!!(x.features&&x.features.aiEvaluation);
    localStorage.removeItem('fp.session');
    var local=S;S=Object.assign(fresh(),x.data||{});
    S.settings=Object.assign({theme:"light",accent:"coral",dailyGoal:20},S.settings||{});
    var sa=Array.isArray(S.attempts)?S.attempts:[],la=Array.isArray(local.attempts)?local.attempts:[];
    if(la.length>sa.length)S.attempts=la;
    if((!S.profile||!S.profile.name)&&local.profile)S.profile=local.profile;
    save();modalRoot.innerHTML='';render();
    toast(t('oauth.welcome',{provider:provider==='google'?'Google':'Apple'}));
  }catch(e){toast(t('oauth.failed',{provider:provider==='google'?'Google':'Apple'}));}
}
function renderGoogleButton(){
  var ids=oauthIds(),el=document.getElementById('googleOauthBtn');
  if(!ids.google||!el||!window.google||!google.accounts)return;
  el.innerHTML='';
  google.accounts.id.initialize({client_id:ids.google,callback:function(resp){oauthFinish('google',{credential:resp.credential,clientId:ids.google});}});
  google.accounts.id.renderButton(el,{theme:'outline',size:'large',text:'continue_with',width:Math.min(260,el.clientWidth||260)});
}
function startGoogle(){
  var ids=oauthIds();if(!ids.google){toast(t('oauth.notConfigured'));return;}
  loadScriptOnce('https://accounts.google.com/gsi/client',renderGoogleButton);
}
function startApple(){
  var ids=oauthIds();if(!ids.apple){toast(t('oauth.notConfigured'));return;}
  loadScriptOnce('https://appleid.cdn-apple.com/appleauth/static/jsapi/appleid/1/en_US/appleid.auth.js',function(){
    if(!window.AppleID){toast(t('oauth.failed',{provider:'Apple'}));return;}
    AppleID.auth.init({clientId:ids.apple,scope:'name email',redirectURI:location.origin+location.pathname,state:Math.random().toString(36).slice(2),usePopup:true});
    AppleID.auth.signIn().then(function(res){
      if(!res||!res.authorization||!res.authorization.id_token)throw new Error('no token');
      return oauthFinish('apple',{identityToken:res.authorization.id_token,user:res.user||null,clientId:ids.apple});
    }).catch(function(){toast(t('oauth.failed',{provider:'Apple'}));});
  });
}
function oauthProvidersHTML(){
  var ids=oauthIds();
  var body='';
  if(ids.google)body+='<div id="googleOauthBtn" class="oauth-btn-wrap"></div>';
  if(ids.apple)body+='<button type="button" class="btn btn-outline full-width oauth-apple" data-action="oauth-apple">'+t('oauth.continueApple')+'</button>';
  if(!ids.google&&!ids.apple)body+='<p class="fine-print">'+t('oauth.notConfigured')+'</p>';
  return body;
}
function initOAuthButtons(){
  if(oauthIds().google)loadScriptOnce('https://accounts.google.com/gsi/client',renderGoogleButton);
}
function welcomeBackModal(){
  if(localStorage.getItem('fp.funnel')!=='v2')return;
  if(page!=="home"||run)return;
  try{if(sessionStorage.getItem('fp.welcomed'))return;sessionStorage.setItem('fp.welcomed','1');}catch(e){}
  var p=S.profile||{},name=p.name||"",target=p.target||"—";
  var days=p.date?Math.max(0,Math.ceil((new Date(p.date+"T00:00:00")-new Date())/86400000)):null;
  var planDays=(S.plan&&S.plan.days||[]).length;
  var title=L(name?"Welcome back, "+name+".":"Welcome to Alioth.","С возвращением"+(name?", "+name+".":"."),"Xush kelibsiz"+(name?", "+name+".":"."));
  var lead=L(
    "Your IELTS workspace is ready · target band "+target+(days!==null?" · "+days+" days to exam":"")+(planDays?" · "+planDays+" study days planned":""),
    "Ваше пространство IELTS готово · цель "+target+(days!==null?" · до экзамена "+days+" дн.":"")+(planDays?" · план на "+planDays+" дн.":""),
    "IELTS maydoningiz tayyor · maqsad "+target+(days!==null?" · imtihongacha "+days+" kun":"")+(planDays?" · "+planDays+" kunlik reja":"")
  );
  modal(title,'<div class="welcome-card"><div class="welcome-hero"><span class="avatar avatar-lg" id="welcomeAvatar">'+avatarInner(p)+'</span><div><span class="eyebrow">ALIOTH · @ALIOTH BY SELVARO</span><h3>'+esc(name||L("Your profile","Ваш профиль","Profilingiz"))+'</h3><p>'+esc(lead)+'</p></div></div>'
    +'<div class="welcome-stats"><div><span>'+L("TARGET BAND","ЦЕЛЕВОЙ БАНД","MAQSAD BALL")+'</span><b>'+esc(target)+'</b></div><div><span>'+L("STUDY PLAN","УЧЕБНЫЙ ПЛАН","O‘QUV REJA")+'</span><b>'+(planDays||"—")+'</b></div></div>'
    +'<div class="welcome-actions"><button class="btn btn-primary full-width" data-action="welcome-go" data-page="home">'+L("Continue practice →","Продолжить практику →","Mashqni davom ettirish →")+'</button>'
    +'<button class="btn btn-outline full-width" data-action="welcome-go" data-page="plan">'+L("Open Study Plan →","Открыть Study Plan →","Study Plan ni ochish →")+'</button>'
    +(name?'':'<button class="link-button" data-action="welcome-go" data-page="profile">'+L("Set your name →","Указать имя →","Ismingizni kiriting →")+'</button>')+'</div></div>');
}
function accountModal(){
  if(server){modal(t('accountV2.connected'),'<p>'+t('accountV2.cloudBody')+' <b>'+esc(account)+'</b>. '+t('accountV2.cloudNote')+'</p><p class="fine-print">'+t('status.savedAt')+': <b>'+esc(savedLabel())+'</b></p><button class="btn btn-outline" data-action="signout">'+t('accountV2.signOut')+'</button>');return;}
  var luAcc=currentLocalUser();
  if(luAcc){modal(t('accountV2.localTitle'),'<p>'+t('accountV2.cloudBody')+' <b>'+esc(luAcc.email)+'</b> <span class="verified-tick">✓</span></p><p class="fine-print">'+t('accountV2.localBody')+'</p><p class="fine-print">'+t('status.savedAt')+': <b>'+esc(savedLabel())+'</b> · <button class="link-button" data-action="export-data">'+t('status.export')+'</button></p><button class="btn btn-outline" data-action="signout-local">'+t('accountV2.signOut')+'</button>');return;}
  modal(t('accountV2.saveTitle'),'<p class="modal-lead">'+t('accountV2.saveLead')+'</p><div class="data-status"><span class="data-chip data-chip-local">'+t('status.localChip')+'</span><small>'+t('status.savedAt')+': <b>'+esc(savedLabel())+'</b></small></div>'+((oauthIds().google||oauthIds().apple)?'<div class="oauth-block">'+oauthProvidersHTML()+'</div><p class="oauth-sep">'+t('oauth.or')+'</p>':'')+'<div class="account-tabs"><button class="active" data-action="auth-mode" data-value="login">'+t('accountV2.signIn')+'</button><button data-action="auth-mode" data-value="register">'+t('accountV2.createAcc')+'</button></div><form id="accountForm" data-mode="login"><label>'+t('accountV2.email')+'<input name="email" type="email" required></label><label>'+t('accountV2.password')+'<input name="password" type="password" minlength="9" required></label><button class="btn btn-primary full-width" id="authSubmit">'+t('accountV2.signInSync')+'</button></form><div class="ai-key-actions"><button class="link-button" data-action="export-data">'+t('status.export')+'</button><button class="link-button" data-action="import-data">'+t('status.import')+'</button><input id="importFile" type="file" accept="application/json,.json" hidden></div><p class="fine-print">'+t('accountV2.localRemains')+'</p>');
}
function renderAuthMode(m){authKind=m;var f=document.getElementById("accountForm");if(f)f.dataset.mode=m;var b=document.getElementById("authSubmit");if(b)b.textContent=m==="login"?t('accountV2.signInSync'):t('accountV2.createSync');document.querySelectorAll(".account-tabs button").forEach(function(x){x.classList.toggle("active",x.dataset.value===m);});}
function saveAccount(form){
  serverAvailable().then(function(ok){
    if(!ok){saveLocalAccount(form,false);return;}
    serverAuthSubmit(form,false);
  });
}
async function serverAuthSubmit(form,isGate){
  var fd=new FormData(form),m=form.dataset.mode||"login",btnId=isGate?"gateSubmit":"authSubmit";
  var b=document.getElementById(btnId);if(b)b.disabled=true;
  function fail(msg){toast(msg);if(b)b.disabled=false;}
  var email=String(fd.get("email")||"").trim().toLowerCase(),pw=String(fd.get("password")||"");
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){fail(L("Enter a valid email address.","\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043a\u043e\u0440\u0440\u0435\u043a\u0442\u043d\u044b\u0439 email.","To\u2018g\u2018ri email kiriting."));return;}
  if(pw.length<9){fail(L("Password must be at least 9 characters.","\u041f\u0430\u0440\u043e\u043b\u044c \u0434\u043e\u043b\u0436\u0435\u043d \u0431\u044b\u0442\u044c \u043d\u0435 \u043a\u043e\u0440\u043e\u0440\u0435 9 \u0441\u0438\u043c\u0432\u043e\u043b\u043e\u0432.","Parol kamida 9 belgidan iborat bo\u2018lsin."));return;}
  try{
    var r=await serverFetch("/api/"+m,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:email,password:pw})});
    var x=await r.json().catch(function(){return {};});
    if(!r.ok)throw new Error(x.error||"Could not connect");
    csrf=x.csrf;account=x.user.email;admin=!!(x.user&&x.user.admin);ai=!!(x.features&&x.features.aiEvaluation);server=true;
    localStorage.removeItem('fp.session');
    var local=S;
    S=Object.assign(fresh(),x.data||{});
    S.settings=Object.assign({theme:"light"},S.settings||{});
    var srvAttempts=Array.isArray(S.attempts)?S.attempts:[];
    var locAttempts=Array.isArray(local.attempts)?local.attempts:[];
    if(srvAttempts.length>=locAttempts.length&&srvAttempts.length>0){ /* server copy wins */ }
    else if(locAttempts.length>srvAttempts.length){ S.attempts=locAttempts; }
    if((!S.profile||!S.profile.name)&&local.profile)S.profile=local.profile;
    if(!S.drafts||!Object.keys(S.drafts).length)S.drafts=local.drafts;
    if(!S.vocab||!S.vocab.length)S.vocab=local.vocab;
    save();modalRoot.innerHTML="";toast(L("Welcome! Account created \u2713","\u0414\u043e\u0431\u0440\u043e \u043f\u043e\u0436\u0430\u043b\u043e\u0432\u0430\u0442\u044c! \u0410\u043a\u043a\u0430\u0443\u043d\u0442 \u0441\u043e\u0437\u0434\u0430\u043d \u2713","Xush kelibsiz! Hisob yaratildi \u2713"));render();
  }catch(e){toast(e.message||"Could not connect to server.");if(b)b.disabled=false;}
}
var audioPlaying=false, audioSeq=0, audioIdx=0, audioFiles=[], audioBase=null, audioTimer=null, audioObj=null, audioMidTimer=null, audioPreTimer=null, audioOnEnd=null, audioStatusFn=null;
function sectionAudioFiles(s2){
  if(!s2)return [];
  if(s2.audioFiles){
    if(s2.voice2)return (s2.audioFiles.f||[]).concat(s2.audioFiles.m||[]);
    return (s2.audioFiles||[]).slice();
  }
  if(s2.voice2){
    var a=[],i;
    for(i=1;i<=4;i++)a.push("S3-"+i+".mp3");
    for(i=1;i<=4;i++)a.push("S3M-"+i+".mp3");
    return a;
  }
  var n=s2.title.indexOf("Section 1")===0?6:s2.title.indexOf("Section 2")===0?8:s2.title.indexOf("Section 4")===0?11:0;
  var pre=s2.title.indexOf("Section 1")===0?"S1":s2.title.indexOf("Section 2")===0?"S2":"S4";
  var out=[];
  for(var k=1;k<=n;k++)out.push(pre+"-"+k+".mp3");
  return out;
}
function listenStatus(msg){
  var el=document.getElementById("listenStatus");if(el&&msg)el.textContent=msg;
  var bar=document.getElementById("lpBar");
  if(bar&&audioObj&&audioObj.duration)bar.style.width=Math.min(100,Math.round((audioObj.currentTime||0)/audioObj.duration*100))+"%";
  var main=document.querySelector('[data-action="audio"].lp-main');
  if(main)main.textContent=(audioPlaying?"⏸ Stop":"▶ Play");
}
function playAudio(i,tOverride){
  var t=tOverride||cur(),s2=t&&t.sections[i];
  if(!s2){toast("Audio is not available for this section.");return;}
  if(audioPlaying){stopAudio(false);return;}
  if(window.speechSynthesis)speechSynthesis.cancel();
  var btn=document.querySelector('[data-action="audio"][data-section="'+i+'"]');
  var mySeq=++audioSeq;
  function setBtn(txt,sub){
    if(!btn)return;btn.disabled=false;
    var bEl=btn.querySelector("b");if(bEl)bEl.textContent=txt;
    var sm=btn.querySelector("small");if(sm)sm.textContent=sub;
  }
  audioPlaying=true;
  audioFiles=sectionAudioFiles(s2);
  audioIdx=0;
  if(audioBase===null&&audioFiles.length){var probeF=audioFiles[0].replace(/^audio\//,"");audioBase="";try{fetch("audio/"+probeF,{method:"HEAD",cache:"no-store"}).then(function(r){audioBase=r.ok?"audio/":"";}).catch(function(){});}catch(e){}}
  if(audioTimer)clearTimeout(audioTimer);
  if(audioMidTimer)clearTimeout(audioMidTimer);
  if(audioPreTimer)clearTimeout(audioPreTimer);
  function step(){
    if(!audioPlaying||mySeq!==audioSeq)return;
    if(audioIdx>=audioFiles.length){
      audioPlaying=false;
      setBtn("Play section "+(i+1),"Natural voice \u00b7 tap Play to replay");
      listenStatus("Section finished. You can replay it or move to the next part.");
      return;
    }
    var f=audioFiles[audioIdx++];
    var a=new Audio();
    a.preload="auto";
    audioObj=a;
    var done=false;
    function fin(){
      if(done)return;done=true;
      if(!audioPlaying||mySeq!==audioSeq)return;
      if(audioIdx>=audioFiles.length){
        audioTimer=setTimeout(step,180);
      }else if(audioIdx===Math.ceil(audioFiles.length/2)){
        audioTimer=setTimeout(step,180);
      }else{
        audioTimer=setTimeout(step,180);
      }
    }
    a.onended=function(){
      if(!audioPlaying||mySeq!==audioSeq){fin();return;}
      if(audioIdx===Math.ceil(audioFiles.length/2)&&audioIdx<audioFiles.length){
        listenStatus("Pause \u2014 read the remaining questions ("+audioFiles.length+" parts in total).");
        audioMidTimer=setTimeout(function(){
          if(!audioPlaying||mySeq!==audioSeq)return;
          listenStatus("Audio continues\u2026");
          fin();
        },20000);
      }else{
        fin();
      }
    };
    var triedAlt=false;
    a.onerror=function(){if(!triedAlt&&f.indexOf("audio/")!==0){triedAlt=true;a.src=f;try{a.load();}catch(e){fin();}return;}fin();};
    a.oncanplaythrough=function(){
      if(!audioPlaying||mySeq!==audioSeq){fin();return;}
      try{
        var pr=a.play();
        if(pr&&pr.catch)pr.catch(function(){});
      }catch(e){}
      var est=(a.duration&&isFinite(a.duration)?a.duration*1000+1500:9000);
      setTimeout(fin,est);
    };
    a.src=f.indexOf("audio/")===0?f:((audioBase||"")+f);
    try{a.load();}catch(e){fin();}
    setTimeout(function(){
      if(done)return;
      try{var pr2=a.play();if(pr2&&pr2.catch)pr2.catch(function(){});}catch(e){}
      setTimeout(fin,9000);
    },1800);
  }
  if(btn){btn.disabled=false;var bEl0=btn.querySelector("b");if(bEl0)bEl0.textContent="Playing\u2026 tap to stop";}
  listenStatus("Reading time \u2014 look through the questions on this sheet\u2026");
  audioPreTimer=setTimeout(function(){
    if(!audioPlaying||mySeq!==audioSeq)return;
    listenStatus("Audio is playing\u2026 tap the button to stop.");
    step();
  },20000);
}
function stopAudio(silent){
  audioSeq++;
  audioPlaying=false;
  audioIdx=0;
  if(audioTimer)clearTimeout(audioTimer);
  if(audioMidTimer)clearTimeout(audioMidTimer);
  if(audioPreTimer)clearTimeout(audioPreTimer);
  if(window.speechSynthesis)speechSynthesis.cancel();
  if(audioObj){try{audioObj.pause();audioObj.currentTime=0;}catch(e){}audioObj=null;}
  listenStatus("");
  if(!silent){
    document.querySelectorAll('[data-action="audio"]').forEach(function(bn){
      bn.disabled=false;var bb=bn.querySelector("b");if(bb&&/^(Playing|Loading voice|Now the second speaker)/.test(bb.textContent))bb.textContent=bb.textContent.replace(/^(Playing|Loading voice|Now the second speaker).*/,"Play section");
      var sm2=bn.querySelector("small");if(sm2)sm2.textContent="Natural voice \u00b7 replay allowed";
    });
  }
}
function aiHelp(){modal("Enable full AI feedback",'<p class="modal-lead">On this public site the built-in checker works instantly. For full AI feedback you can paste a personal OpenAI key in Settings (stored only in this browser), or run the local server with OPENAI_API_KEY=your-key.</p><div class="setup-steps"><code>OPENAI_API_KEY=your-key</code><p>PowerShell: $env:OPENAI_API_KEY="your-key"; node server.js</p></div>');}
function bandRaw(n){var t=[[39,9],[37,8.5],[35,8],[32,7.5],[30,7],[27,6.5],[23,6],[19,5.5],[15,5],[13,4.5],[10,4],[8,3.5],[6,3],[4,2.5],[2,2],[1,1]];for(var i=0;i<t.length;i++)if(n>=t[i][0])return t[i][1];return 1;}

async function init(){
  try{
    if(apiBase()!==null&&!location.search.includes("preview=local")){
      var r=await serverFetch("/api/session");
      if(r.ok){
        var x=await r.json();
        if(x.authenticated){
          server=true;csrf=x.csrf;account=x.user.email;admin=!!(x.user&&x.user.admin);ai=!!(x.features&&x.features.aiEvaluation);
          var d=await serverFetch("/api/data");
          if(d.ok){
            var q=await d.json();
            var srvObj=q.data||{};
            mergeServerState(srvObj);          }
        }else{server=false;}
      }
    }
  }catch(e){server=false;}
    var startFresh=/[?&]start=1(?:&|$)/.test(location.search);
  if(startFresh){
    try{localStorage.removeItem('fp.funnel');localStorage.removeItem('fp.stage');localStorage.removeItem('fp.quizState');localStorage.removeItem('fp.miniState');}catch(e){}
    QUIZ_STEP=0;QUIZ_ANS={};wheelSpinning=false;page="home";
    try{if(location.hash&&location.hash.length>1)sessionStorage.setItem('fp.returnTo',location.hash);}catch(e){}
    try{history.replaceState(null,"",location.pathname);}catch(e){}
  }
  var p=startFresh?"":location.hash.slice(1);
  if(["home","mocks","writing","speaking","plan","vocab","games","tools","results","profile","quiz","pricing","settings"].indexOf(p)>=0)page=p;
  render();initOAuthButtons();welcomeBackModal();
  if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').then(function(reg){reg.addEventListener('updatefound',function(){var nw=reg.installing;if(!nw)return;nw.addEventListener('statechange',function(){if(nw.state==='installed'&&navigator.serviceWorker.controller){var b=document.getElementById('swUpdate');if(b)b.hidden=false;}});});}).catch(function(){});});var swb=document.getElementById('swUpdate');if(swb)swb.addEventListener('click',function(){if(navigator.serviceWorker&&navigator.serviceWorker.controller)navigator.serviceWorker.controller.postMessage('SKIP_WAITING');setTimeout(function(){location.reload();},350);});}
  if(apiBase()!==null&&(localStorage.getItem('fp.oauthGoogle')||localStorage.getItem('fp.oauthApple'))){try{var cfg=await serverFetch('/api/config');if(cfg.ok){var cj=await cfg.json();if(cj&&cj.oauth){OAUTH.googleId=cj.oauth.googleId||"";OAUTH.appleId=cj.oauth.appleId||"";initOAuthButtons();}}}catch(e){}}
}
init();
})();

/* v6: band-score count-up (respects prefers-reduced-motion) */
(function(){
  if(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  var seen=new WeakSet(),queued=false;
  var SELECTOR=".latest-band,.skill-tile-band,.cert-band,.assessment-band,.result-band,.skill-score-grid b,.cert-trf-overall b,.cert-trf .cert-skill b";
  function countUp(el){
    var raw=(el.textContent||"").trim(),m=raw.match(/^(\d+(?:\.\d+)?)$/);
    if(!m)return;
    var target=parseFloat(m[1]),dec=(m[1].split(".")[1]||"").length;
    var tn=document.createTextNode((0).toFixed(dec));
    el.textContent="";el.appendChild(tn);
    var start=null,done=false;
    function finish(){if(done)return;done=true;tn.nodeValue=m[1];}
    function step(ts){
      if(done)return;
      if(start===null)start=ts;
      var p=Math.min(1,(ts-start)/750),eased=1-Math.pow(1-p,3);
      tn.nodeValue=(target*eased).toFixed(dec);
      if(p<1)requestAnimationFrame(step);else finish();
    }
    requestAnimationFrame(step);
    setTimeout(finish,1000);
  }
  function scan(){
    var nodes=document.querySelectorAll(SELECTOR);
    for(var i=0;i<nodes.length;i++){
      if(seen.has(nodes[i]))continue;
      seen.add(nodes[i]);countUp(nodes[i]);
    }
  }
  function schedule(){
    if(queued)return;queued=true;
    requestAnimationFrame(function(){queued=false;scan();});
  }
  new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true});
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",schedule);
  else schedule();
})();

/* mobile: compact bottom nav + "all sections" sheet */
(function(){
  var btn=document.getElementById("mobileMoreBtn"),sheet=document.getElementById("mobileSheet"),
      back=document.getElementById("mobileSheetBackdrop"),close=document.getElementById("mobileSheetClose");
  if(!btn||!sheet||!back)return;
  var sheetPages=["plan","vocab","games","tools","results","profile","settings"];
  function setOpen(open){
    sheet.hidden=!open;back.hidden=!open;
    btn.setAttribute("aria-expanded",open?"true":"false");
    btn.classList.toggle("active",open||sheetPages.indexOf((location.hash||"").slice(1))>=0);
  }
  function sync(){if(!sheet.hidden)return;btn.classList.toggle("active",sheetPages.indexOf((location.hash||"").slice(1))>=0);}
  btn.addEventListener("click",function(){setOpen(sheet.hidden);});
  back.addEventListener("click",function(){setOpen(false);});
  if(close)close.addEventListener("click",function(){setOpen(false);});
  sheet.addEventListener("click",function(e){if(e.target.closest("[data-page]"))setOpen(false);});
  document.addEventListener("keydown",function(e){if(e.key==="Escape")setOpen(false);});
  window.addEventListener("hashchange",sync);
  sync();
})();
