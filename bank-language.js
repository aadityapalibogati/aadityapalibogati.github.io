window.QZ = window.QZ || {};
(function (Q) {
  Q.QUESTIONS = (Q.QUESTIONS || []).concat([
    /* ================= ENGLISH GRAMMAR ================= */
    /* ---- Tenses ---- */
    { id: "eg-tenses-01", sub: "english-grammar", ch: "tenses", lvl: "any", mode: "concept", diff: "easy", type: "mcq",
      q: "She ___ to school every day.",
      o: ["goes", "go", "going", "gone"], a: 0,
      e: "In the simple present tense a third-person singular subject takes the verb with -s: 'she goes'." },
    { id: "eg-tenses-02", sub: "english-grammar", ch: "tenses", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "By the time we arrived, the train ___.",
      o: ["had left", "has left", "left", "leaves"], a: 0,
      e: "The past perfect 'had left' shows an action completed before another past action (arriving)." },
    { id: "eg-tenses-03", sub: "english-grammar", ch: "tenses", lvl: "any", mode: "concept", diff: "easy", type: "fill",
      q: "Complete in the simple past: Yesterday I ___ (go) to school.",
      a: "went",
      e: "'Go' is irregular; its simple past form is 'went', used for an action finished yesterday." },

    /* ---- Parts of Speech ---- */
    { id: "eg-pos-01", sub: "english-grammar", ch: "pos", lvl: "any", mode: "concept", diff: "easy", type: "fill",
      q: "Identify the adverb in: 'She sings ______.'",
      a: "beautifully",
      e: "'Beautifully' modifies the verb 'sings' by telling how she sings, which is the work of an adverb." },
    { id: "eg-pos-02", sub: "english-grammar", ch: "pos", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "In 'The tall boy won the race', the word 'tall' is a:",
      o: ["Adjective", "Adverb", "Preposition", "Conjunction"], a: 0,
      e: "'Tall' describes the noun 'boy', and words that describe nouns or pronouns are adjectives." },
    { id: "eg-pos-03", sub: "english-grammar", ch: "pos", lvl: "any", mode: "theory", diff: "easy", type: "tf",
      q: "A preposition shows the relationship between a noun or pronoun and another word in the sentence.",
      o: ["True", "False"], a: 0,
      e: "Prepositions such as in, on and at link a noun (object) to the rest of the sentence, showing place, time or direction." },

    /* ---- Subject-Verb Agreement ---- */
    { id: "eg-sva-01", sub: "english-grammar", ch: "sva", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "Each of the students ___ a notebook.",
      o: ["has", "have", "are", "were"], a: 0,
      e: "'Each' is singular, so it takes a singular verb 'has', even though 'students' is plural." },
    { id: "eg-sva-02", sub: "english-grammar", ch: "sva", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "Neither of the answers ___ correct.",
      o: ["is", "are", "were", "have"], a: 0,
      e: "'Neither' refers to one of two things, so it is singular and takes the singular verb 'is'." },
    { id: "eg-sva-03", sub: "english-grammar", ch: "sva", lvl: "any", mode: "concept", diff: "easy", type: "mcq",
      q: "My brother and I ___ good friends.",
      o: ["are", "is", "was", "has"], a: 0,
      e: "Two subjects joined by 'and' make a plural subject, which takes the plural verb 'are'." },

    /* ---- Prepositions ---- */
    { id: "eg-prepositions-01", sub: "english-grammar", ch: "prepositions", lvl: "any", mode: "concept", diff: "easy", type: "mcq",
      q: "He is interested ___ learning new languages.",
      o: ["in", "on", "at", "for"], a: 0,
      e: "The adjective 'interested' always takes the preposition 'in' (interested in something)." },
    { id: "eg-prepositions-02", sub: "english-grammar", ch: "prepositions", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "The meeting will be held ___ Monday.",
      o: ["on", "in", "at", "by"], a: 0,
      e: "'On' is used with days and dates, while 'in' is used with months/years and 'at' with clock times." },
    { id: "eg-prepositions-03", sub: "english-grammar", ch: "prepositions", lvl: "any", mode: "concept", diff: "medium", type: "fill",
      q: "He has been ill ___ three days. (in / for / since)",
      a: "for",
      e: "'For' is used with a length of period (three days), while 'since' is used with a starting point." },

    /* ---- Active & Passive Voice ---- */
    { id: "eg-voice-01", sub: "english-grammar", ch: "voice", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "Change to passive: 'The boy ate the mango.'",
      o: ["The mango was eaten by the boy.", "The mango ate the boy.", "The mango is eaten by the boy.", "The boy was eaten by the mango."], a: 0,
      e: "In the passive the object becomes the subject, with 'was eaten' (past + past participle) and the doer after 'by'." },
    { id: "eg-voice-02", sub: "english-grammar", ch: "voice", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "Which sentence is in the passive voice?",
      o: ["The letter was written by her.", "She wrote a letter.", "She is writing a letter.", "She writes letters."], a: 0,
      e: "A passive sentence has the subject receiving the action with a form of 'be' + past participle." },

    /* ---- Direct & Indirect Speech ---- */
    { id: "eg-narration-01", sub: "english-grammar", ch: "narration", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "Change to indirect speech: He said, 'I am tired.'",
      o: ["He said that he was tired.", "He said that I was tired.", "He says that he is tired.", "He told that he tired."], a: 0,
      e: "In reported speech the pronoun changes to 'he' and the present 'am' backshifts to the past 'was' after 'said'." },
    { id: "eg-narration-02", sub: "english-grammar", ch: "narration", lvl: "any", mode: "theory", diff: "easy", type: "tf",
      q: "In indirect speech, tense and pronouns usually change to agree with the reporting verb and its subject.",
      o: ["True", "False"], a: 0,
      e: "Backshifting of tenses and pronoun adjustment are the two main rules for converting direct to indirect speech." },

    /* ================= ENGLISH VOCABULARY ================= */
    /* ---- Synonyms ---- */
    { id: "ev-synonyms-01", sub: "english-vocab", ch: "synonyms", lvl: "any", mode: "concept", diff: "easy", type: "mcq",
      q: "Choose the synonym of 'happy'.",
      o: ["Joyful", "Angry", "Sad", "Tired"], a: 0,
      e: "'Joyful' expresses the same feeling of happiness as 'happy'; the other words mean the opposite or something else." },
    { id: "ev-synonyms-02", sub: "english-vocab", ch: "synonyms", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "Choose the synonym of 'abundant'.",
      o: ["Plentiful", "Scarce", "Tiny", "Hidden"], a: 0,
      e: "Abundant means existing in large quantities, which is exactly what 'plentiful' means." },
    { id: "ev-synonyms-03", sub: "english-vocab", ch: "synonyms", lvl: "any", mode: "concept", diff: "easy", type: "mcq",
      q: "Choose the synonym of 'purchase'.",
      o: ["Buy", "Steal", "Sell", "Lend"], a: 0,
      e: "'Purchase' is a formal word for buying something, so 'buy' is its synonym." },

    /* ---- Antonyms ---- */
    { id: "ev-antonyms-01", sub: "english-vocab", ch: "antonyms", lvl: "any", mode: "concept", diff: "easy", type: "mcq",
      q: "Choose the antonym of 'bright'.",
      o: ["Dull", "Shiny", "Clear", "Loud"], a: 0,
      e: "'Dull' means lacking light or sharpness, the opposite of 'bright'." },
    { id: "ev-antonyms-02", sub: "english-vocab", ch: "antonyms", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "Choose the antonym of 'scarce'.",
      o: ["Abundant", "Rare", "Limited", "Costly"], a: 0,
      e: "Scarce means not enough of something, while abundant means more than enough." },
    { id: "ev-antonyms-03", sub: "english-vocab", ch: "antonyms", lvl: "any", mode: "concept", diff: "easy", type: "fill",
      q: "The antonym of 'victory' is ______. (one word)",
      a: "defeat",
      e: "'Defeat' is the direct opposite of 'victory': one means winning a contest, the other losing it." },

    /* ---- Idioms & Phrases ---- */
    { id: "ev-idioms-01", sub: "english-vocab", ch: "idioms", lvl: "any", mode: "theory", diff: "medium", type: "mcq",
      q: "What does the idiom 'to turn a deaf ear' mean?",
      o: ["To refuse to listen", "To listen very carefully", "To become deaf suddenly", "To whisper something"], a: 0,
      e: "The idiom describes deliberately ignoring what someone says, as if one could not hear it." },
    { id: "ev-idioms-02", sub: "english-vocab", ch: "idioms", lvl: "any", mode: "theory", diff: "medium", type: "mcq",
      q: "What does 'a blessing in disguise' mean?",
      o: ["Something good that seemed bad at first", "A gift wrapped beautifully", "An obvious benefit", "A hidden danger"], a: 0,
      e: "The phrase refers to an unfortunate event that later turns out to bring a benefit." },

    /* ---- Spelling & Usage ---- */
    { id: "ev-spelling-01", sub: "english-vocab", ch: "spelling", lvl: "any", mode: "concept", diff: "easy", type: "mcq",
      q: "Which word is spelled correctly?",
      o: ["Accommodation", "Accomodation", "Acommodation", "Accomadation"], a: 0,
      e: "'Accommodation' has double c and double m — one of the most commonly misspelt English words." },
    { id: "ev-spelling-02", sub: "english-vocab", ch: "spelling", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "Which word is spelled correctly?",
      o: ["Necessary", "Necesary", "Necesary", "Nesessary"], a: 0,
      e: "'Necessary' has one c and two s's — remember it as 'one collar, two sleeves'." },

    /* ---- Word Meaning ---- */
    { id: "ev-meaning-01", sub: "english-vocab", ch: "meaning", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "What does the word 'benevolent' mean?",
      o: ["Kind and generous", "Cruel and selfish", "Extremely angry", "Poor and helpless"], a: 0,
      e: "From Latin 'bene' (well) + 'velle' (to wish), a benevolent person wishes and does good for others." },
    { id: "ev-meaning-02", sub: "english-vocab", ch: "meaning", lvl: "any", mode: "concept", diff: "medium", type: "fill",
      q: "A person who can speak two languages fluently is called ______.",
      a: "bilingual",
      e: "The prefix 'bi-' means two, so a bilingual person is fluent in two languages." },

    /* ================= NEPALI GRAMMAR ================= */
    /* ---- सन्धि ---- */
    { id: "ng-sandhi-01", sub: "nepali-grammar", ch: "sandhi", lvl: "any", mode: "theory", diff: "easy", type: "tf",
      q: "दुई ध्वनि वा शब्द भेट्दा हुने आवाजको परिवर्तनलाई सन्धि भनिन्छ।",
      o: ["True", "False"], a: 0,
      e: "सन्धि भनेको एकपछि अर्को आउने ध्वनिहरू बीच हुने स्वर वा व्यञ्जनको मेल र परिवर्तन हो।" },
    { id: "ng-sandhi-02", sub: "nepali-grammar", ch: "sandhi", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "नेपाली व्याकरणमा सन्धिका मुख्य भेद कति हुन्?",
      o: ["तीन (स्वर, व्यञ्जन, विसर्ग)", "दुई (स्वर र व्यञ्जन)", "पाँच", "आठ"], a: 0,
      e: "सन्धि तीन प्रकारका हुन्छन् — स्वर सन्धि, व्यञ्जन सन्धि र विसर्ग सन्धि।" },

    /* ---- समास ---- */
    { id: "ng-samas-01", sub: "nepali-grammar", ch: "samas", lvl: "any", mode: "theory", diff: "easy", type: "tf",
      q: "समासमा दुई वा दुईभन्दा बढी पद मिलेर नयाँ अर्थ दिन्छन्।",
      o: ["True", "False"], a: 0,
      e: "समास भनेको दुई वा बढी पदको मिलनबाट भिन्न अर्थ निस्कने जडविशेष विधि हो।" },
    { id: "ng-samas-02", sub: "nepali-grammar", ch: "samas", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "'नीलकमल' शब्दमा कुन समास पाइन्छ?",
      o: ["कर्मधारय", "द्वन्द्व", "बहुव्रीहि", "अव्ययीभाव"], a: 0,
      e: "'नीलं कमलं' मा पहिलो पदले दोस्रो पदलाई विशेषणको रूपमा वर्णन गर्ने हुनाले यो कर्मधारय समास हो।" },

    /* ---- शब्द र विशेषण ---- */
    { id: "ng-shabda-01", sub: "nepali-grammar", ch: "shabda", lvl: "any", mode: "concept", diff: "easy", type: "mcq",
      q: "विपरीत अर्थ दिने शब्दलाई के भनिन्छ?",
      o: ["विलोम शब्द", "पर्यायवाची शब्द", "विशेषण", "क्रियाविशेषण"], a: 0,
      e: "जस्तै — जीवन/मृत्यु, उज्यालो/अँध्यारो जस्ता विपरीत अर्थ दिने शब्द नै विलोम शब्द हुन्।" },
    { id: "ng-shabda-02", sub: "nepali-grammar", ch: "shabda", lvl: "any", mode: "theory", diff: "medium", type: "tf",
      q: "सर्वनामले मुख्यतया नामको सट्टा प्रयोग हुन्छ।",
      o: ["True", "False"], a: 0,
      e: "नामको पुनरावृत्ति नबाउन वा साट्न प्रयोग हुने पद नै सर्वनाम हो।" },

    /* ---- वाक्य र रचना ---- */
    { id: "ng-vakya-01", sub: "nepali-grammar", ch: "vakya", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "वाक्य बनाउन आवश्यक मुख्य भागहरू कुन-कुन हुन्?",
      o: ["विषय र क्रिया", "नाम र विशेषण", "सर्वनाम र क्रियाविशेषण", "क्रियापद र विशेषण"], a: 0,
      e: "कुनै पनि पूर्ण वाक्यका लागि विषय (जसले क्रिया गर्छ) र क्रिया अनिवार्य हुन्छन्।" },

    /* ---- व्याकरण नियम ---- */
    { id: "ng-vyakaran-01", sub: "nepali-grammar", ch: "vyakaran", lvl: "any", mode: "concept", diff: "easy", type: "mcq",
      q: "क, ख, ग, घ, ङ कुन वर्गका ध्वनिहरू हुन्?",
      o: ["ककार वर्ग", "चकार वर्ग", "टकार वर्ग", "तकार वर्ग"], a: 0,
      e: "क वर्गमा क, ख, ग, घ, ङ पर्छन्, जसरी च वर्गमा च, छ, ज, झ, ञ पर्छन्।" },

    /* ================= HINDI ================= */
    /* ---- देवनागरी ---- */
    { id: "hn-devanagari-01", sub: "hindi", ch: "devanagari", lvl: "any", mode: "concept", diff: "easy", type: "mcq",
      q: "देवनागरी लिपि किस दिशा में लिखी जाती है?",
      o: ["बाएँ से दाएँ", "दाएँ से बाएँ", "ऊपर से नीचे", "नीचे से ऊपर"], a: 0,
      e: "देवनागरी लिपि बाएँ से दाएँ लिखी जाती है, जबकि उर्दू-फारसी लिपि दाएँ से बाएँ लिखी जाती है।" },
    { id: "hn-devanagari-02", sub: "hindi", ch: "devanagari", lvl: "any", mode: "theory", diff: "easy", type: "tf",
      q: "हिन्दी भाषा लिखने के लिए देवनागरी लिपि प्रयोग की जाती है।",
      o: ["True", "False"], a: 0,
      e: "हिन्दी की आधिकारिक लिपि देवनागरी है, जिसमें मात्राएँ अक्षरों के ऊपर लगती हैं।" },

    /* ---- शब्दावली ---- */
    { id: "hn-vocabulary-01", sub: "hindi", ch: "vocabulary", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "'स्नेह' का सही पर्यायवाची क्या है?",
      o: ["प्रेम", "विरोध", "शत्रु", "अज्ञान"], a: 0,
      e: "'स्नेह' का अर्थ स्नेह/ममता है, जिसका पर्यायवाची 'प्रेम' है; शेष विकल्प विपरीत अर्थ देते हैं।" },

    /* ---- हिन्दी व्याकरण ---- */
    { id: "hn-grammar-01", sub: "hindi", ch: "grammar", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "'मैंने किताब पढ़ी' — इस वाक्य में कर्म कौन है?",
      o: ["किताब", "मैंने", "पढ़ी", "कोई नहीं"], a: 0,
      e: "'मैंने' कर्ता है और क्रिया 'पढ़ी' जिसके ऊपर लागू होती है वह 'किताब' कर्म है।" },
    { id: "hn-grammar-02", sub: "hindi", ch: "grammar", lvl: "any", mode: "theory", diff: "medium", type: "tf",
      q: "'तत्सम' शब्द वे होते हैं जो संस्कृत से सीधे हिन्दी में आए हैं।",
      o: ["True", "False"], a: 0,
      e: "संस्कृत से बिना बदले आए शब्द तत्सम कहलाते हैं (जैसे विद्यालय), जबकि परिवर्तित रूप तद्भव हैं।" },

    /* ---- दैनिक वाक्य ---- */
    { id: "hn-phrases-01", sub: "hindi", ch: "phrases", lvl: "any", mode: "concept", diff: "easy", type: "mcq",
      q: "'अलविदा' का सही अर्थ क्या है?",
      o: ["विदा / अलविदा कहना", "स्वागत", "धन्यवाद", "माफ़ी"], a: 0,
      e: "'अलविदा' किसी से अलग होते समय बोला जाने वाला शब्द है, अर्थात विदा (goodbye)।" },

    /* ================= COMMUNICATION SKILLS ================= */
    /* ---- Types of Communication ---- */
    { id: "cm-types-01", sub: "communication", ch: "types", lvl: "any", mode: "concept", diff: "easy", type: "mcq",
      q: "Communication through spoken words is called:",
      o: ["Verbal communication", "Non-verbal communication", "Written communication", "Visual communication"], a: 0,
      e: "Verbal communication uses spoken or written words, while gestures, posture and tone are non-verbal." },
    { id: "cm-types-02", sub: "communication", ch: "types", lvl: "any", mode: "theory", diff: "medium", type: "tf",
      q: "Informal communication such as casual chats between colleagues is an example of the grapevine.",
      o: ["True", "False"], a: 0,
      e: "The grapevine is the unofficial, informal network through which information spreads quickly in an organisation." },

    /* ---- Barriers ---- */
    { id: "cm-barriers-01", sub: "communication", ch: "barriers", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "Noise, distance and poor lighting are examples of:",
      o: ["Physical barriers", "Psychological barriers", "Language barriers", "Cultural barriers"], a: 0,
      e: "Physical barriers are external obstacles that distort or block the message before it reaches the receiver." },

    /* ---- Listening Skills ---- */
    { id: "cm-listening-01", sub: "communication", ch: "listening", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "Listening with full attention in order to understand and respond appropriately is called:",
      o: ["Active listening", "Passive hearing", "Selective hearing", "Distracted listening"], a: 0,
      e: "Active listening involves focusing, clarifying and reflecting on what the speaker says instead of just hearing sounds." },

    /* ---- Business Writing ---- */
    { id: "cm-writing-01", sub: "communication", ch: "writing", lvl: "any", mode: "theory", diff: "medium", type: "mcq",
      q: "Which of these is NOT one of the 7 Cs of business communication?",
      o: ["Carelessness", "Clarity", "Conciseness", "Courtesy"], a: 0,
      e: "The 7 Cs are clarity, conciseness, correctness, concreteness, coherence, completeness and courtesy — carelessness is the opposite of correctness." },

    /* ---- Non-verbal Communication ---- */
    { id: "cm-nonverbal-01", sub: "communication", ch: "nonverbal", lvl: "any", mode: "concept", diff: "easy", type: "tf",
      q: "Facial expressions, gestures and posture are forms of non-verbal communication.",
      o: ["True", "False"], a: 0,
      e: "Non-verbal messages are sent through body language, eye contact and tone, often revealing more than words do." },

    /* ================= IELTS PREPARATION ================= */
    /* ---- Test Format ---- */
    { id: "il-format-01", sub: "ielts", ch: "format", lvl: "any", mode: "concept", diff: "easy", type: "mcq",
      q: "How many sections does the IELTS test have?",
      o: ["4", "3", "5", "2"], a: 0,
      e: "IELTS consists of Listening, Reading, Writing and Speaking — four sections in total." },
    { id: "il-format-02", sub: "ielts", ch: "format", lvl: "any", mode: "theory", diff: "easy", type: "tf",
      q: "IELTS band scores range from 0 to 9.",
      o: ["True", "False"], a: 0,
      e: "Each module is reported on the IELTS band scale of 0–9, and overall results are given in half bands." },
    { id: "il-format-03", sub: "ielts", ch: "format", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "IELTS is offered in two versions: Academic and:",
      o: ["General Training", "Professional", "Advanced", "Technical"], a: 0,
      e: "Academic is for higher education and professional registration, while General Training is for work and migration." },

    /* ---- Listening Module ---- */
    { id: "il-listening-01", sub: "ielts", ch: "listening", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "In the IELTS Listening test, each recording is played:",
      o: ["Once only", "Twice", "Three times", "As many times as you like"], a: 0,
      e: "Candidates hear each recording once, so they must read the questions in advance and listen for key information." },

    /* ---- Reading Module ---- */
    { id: "il-reading-01", sub: "ielts", ch: "reading", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "How many long reading passages are there in IELTS Academic Reading?",
      o: ["3", "2", "5", "6"], a: 0,
      e: "Academic Reading contains three long texts with 40 questions in total, taken from books, journals and newspapers." },

    /* ---- Writing Module ---- */
    { id: "il-writing-01", sub: "ielts", ch: "writing", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "IELTS Writing Task 2 requires a minimum of how many words?",
      o: ["250", "150", "300", "100"], a: 0,
      e: "Task 2 asks for at least 250 words (Task 1 requires at least 150 words) and carries more weight in scoring." },

    /* ---- Speaking Module ---- */
    { id: "il-speaking-01", sub: "ielts", ch: "speaking", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "The IELTS Speaking test is conducted as:",
      o: ["A face-to-face interview with an examiner", "A written test only", "A group discussion of five candidates", "A computer-recorded monologue"], a: 0,
      e: "Speaking is a live one-to-one interview with a certified examiner and is the same for Academic and General Training." },

    /* ================= TOEFL PREPARATION ================= */
    /* ---- iBT Format ---- */
    { id: "tf-format-01", sub: "toefl", ch: "format", lvl: "any", mode: "concept", diff: "easy", type: "mcq",
      q: "What is the total score range of the TOEFL iBT?",
      o: ["0 to 120", "0 to 100", "0 to 9", "0 to 60"], a: 0,
      e: "The TOEFL iBT gives a total score of 0–120, formed by adding the four section scores." },
    { id: "tf-format-02", sub: "toefl", ch: "format", lvl: "any", mode: "theory", diff: "medium", type: "tf",
      q: "TOEFL iBT has four sections: Reading, Listening, Speaking and Writing.",
      o: ["True", "False"], a: 0,
      e: "The internet-based test is built around exactly these four skills, each measuring academic English use." },

    /* ---- Reading ---- */
    { id: "tf-reading-01", sub: "toefl", ch: "reading", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "Each section of the TOEFL iBT is scored out of:",
      o: ["30", "120", "50", "9"], a: 0,
      e: "The four sections are each scored 0–30, so 4 × 30 gives the maximum total of 120." },

    /* ---- Speaking ---- */
    { id: "tf-speaking-01", sub: "toefl", ch: "speaking", lvl: "any", mode: "concept", diff: "hard", type: "mcq",
      q: "How many tasks are there in the TOEFL iBT Speaking section?",
      o: ["4", "3", "6", "5"], a: 0,
      e: "The Speaking section has four tasks — two independent and two integrated — each scored by raters on a scale of 0–4." }
  ]);
})(window.QZ);
