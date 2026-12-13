/* ============================================================================
   QUIZ · FLASHCARD & EXAM PREP PLATFORM — quiz-data.js
   Categories, subjects, class levels, chapters and study modes.
   Question banks load after this file (quiz-bank-a.js / quiz-bank-b.js).
   ========================================================================== */
window.QZ = window.QZ || {};
(function (Q) {
  "use strict";

  /* ---------------- class / level options ---------------- */
  Q.LEVELS = [
    ["class-6", "Class 6"], ["class-7", "Class 7"], ["class-8", "Class 8"],
    ["class-9", "Class 9"], ["class-10", "Class 10"], ["class-11", "Class 11"],
    ["class-12", "Class 12"], ["bachelor", "Bachelor Level"],
    ["competitive", "Competitive Exam Level"], ["custom", "Custom Practice"]
  ];
  Q.levelName = id => (Q.LEVELS.find(l => l[0] === id) || [, id])[1];

  /* ---------------- study modes ---------------- */
  // formula subjects offer: formula | theory | both
  // concept subjects offer: concept | theory | both  (formula not applicable)
  Q.MODES = {
    formula: { id: "formula", icon: "∑", label: "Formula Practice", short: "Formulas",
      blurb: "Important formulas, formula-based MCQs, numerical problems, identification and application — with step-by-step solutions." },
    concept: { id: "concept", icon: "💡", label: "Concept Practice", short: "Concepts",
      blurb: "Definitions, key concepts, concept-based MCQs, true/false and short-answer style questions." },
    theory: { id: "theory", icon: "📖", label: "Theory Practice", short: "Theory",
      blurb: "Conceptual questions, definitions, multiple-choice, true/false, short-answer and important theoretical ideas." },
    both: { id: "both", icon: "⚖️", label: "Formula + Theory (Mixed)", short: "Both",
      blurb: "A balanced mix of numerical/formula questions and conceptual theory questions." }
  };
  Q.modesFor = sub => (sub.modes || ["concept", "theory"]).concat(["both"]);

  /* ---------------- categories ---------------- */
  Q.CATEGORIES = [
    { id: "science", title: "Science", icon: "🔬", color: "#22c55e", blurb: "Physics, Chemistry, Biology, Environmental & General Science." },
    { id: "math", title: "Mathematics", icon: "➗", color: "#3b82f6", blurb: "Arithmetic to Calculus — algebra, geometry, trigonometry, statistics & probability." },
    { id: "cs", title: "Computer & IT", icon: "💻", color: "#a855f7", blurb: "Fundamentals, hardware, software, programming, networking, databases, security & AI." },
    { id: "gk", title: "General Knowledge", icon: "🌍", color: "#f59e0b", blurb: "World & Nepal GK, history, geography, politics, sports, science and international bodies." },
    { id: "competitive", title: "Competitive Exams", icon: "🎯", color: "#ef4444", blurb: "Lok Sewa, Banking, Army, Police, APF, Teaching License, PSC, entrance & scholarships." },
    { id: "driving", title: "Driving License", icon: "🚗", color: "#06b6d4", blurb: "Traffic rules, road signs, signals, vehicle knowledge, road safety & model tests." },
    { id: "language", title: "Language Learning", icon: "🗣️", color: "#ec4899", blurb: "English grammar & vocabulary, Nepali, Hindi, communication, IELTS and TOEFL." },
    { id: "hospitality", title: "Hospitality & Management", icon: "🏨", color: "#14b8a6", blurb: "Food production & service, front office, housekeeping, tourism, business & marketing." }
  ];
  Q.cat = id => Q.CATEGORIES.find(c => c.id === id) || Q.CATEGORIES[0];

  /* ---------------- subjects ----------------
     S(id, name, icon, category, blurb, modes, chapters, levels)
     chapters : { chapterId : "Chapter name" }
     levels   : { levelId : [chapterId, ...] }   (missing level falls back to "default")
  ------------------------------------------------ */
  const D = ids => ({ default: ids });
  const S = (id, name, icon, cat, blurb, modes, ch, lv) =>
    ({ id, name, icon, cat, blurb, modes, ch, lv: lv || D(Object.keys(ch)) });

  Q.SUBJECTS = [
    /* ===== A. SCIENCE ===== */
    S("physics", "Physics", "⚛️", "science", "Mechanics, heat, light, sound, electricity and modern physics.", ["formula", "theory"],
      { force: "Force", pressure: "Pressure", energy: "Energy", heat: "Heat", light: "Light", wave: "Wave", electricity: "Electricity", magnetism: "Magnetism", sound: "Sound", modern: "Modern Physics" },
      { "class-10": ["force", "pressure", "energy", "heat", "light", "wave", "electricity", "magnetism", "sound", "modern"],
        "class-9": ["force", "pressure", "energy", "heat", "light", "sound"],
        "class-11": ["force", "energy", "heat", "light", "electricity", "modern"],
        "class-12": ["force", "electricity", "light", "modern", "magnetism"],
        default: ["force", "pressure", "energy", "heat", "light", "wave", "electricity", "magnetism", "sound", "modern"] }),
    S("chemistry", "Chemistry", "🧪", "science", "Matter, acids & bases, metals, carbon compounds and chemistry in daily life.", ["formula", "theory"],
      { concepts: "Basic Concepts", "acid-base": "Acid, Base & Salt", metals: "Metal & Non-metal", carbon: "Carbon & Its Compounds", minerals: "Minerals & Industry", everyday: "Chemistry in Everyday Life" },
      { "class-10": ["concepts", "acid-base", "metals", "carbon", "minerals"], "class-9": ["concepts", "acid-base", "metals", "carbon"],
        default: ["concepts", "acid-base", "metals", "carbon", "minerals", "everyday"] }),
    S("biology", "Biology", "🧬", "science", "Life processes, control, reproduction, heredity and our environment.", ["concept", "theory"],
      { cells: "Cell & Cell Structure", "life-processes": "Life Processes", control: "Control & Coordination", reproduction: "How Organisms Reproduce", heredity: "Heredity & Evolution", environment: "Our Environment" },
      { "class-10": ["life-processes", "control", "reproduction", "heredity", "environment"], "class-9": ["cells", "life-processes", "control", "environment"],
        default: ["cells", "life-processes", "control", "reproduction", "heredity", "environment"] }),
    S("env-sci", "Environmental Science", "🌱", "science", "Ecosystems, pollution, resources, biodiversity and sustainability.", ["concept", "theory"],
      { ecosystem: "Ecosystem", pollution: "Pollution", resources: "Natural Resources", sustainability: "Sustainability", biodiversity: "Biodiversity" }),
    S("general-sci", "General Science", "🌐", "science", "Everyday physics, chemistry, biology, astronomy and inventions.", ["concept", "theory"],
      { physics: "Science in Physics", chemistry: "Science in Chemistry", biology: "Science in Biology", astronomy: "Astronomy & Space", inventions: "Inventions & Discoveries" }),

    /* ===== B. MATHEMATICS ===== */
    S("basic-math", "Basic Mathematics", "🔢", "math", "Numbers, fractions, decimals, ratios and percentages.", ["formula", "theory"],
      { numbers: "Numbers & Place Value", fractions: "Fractions", decimals: "Decimals", ratio: "Ratio & Proportion", percentage: "Percentage" }),
    S("algebra", "Algebra", "𝑥", "math", "Polynomials, equations, sequences and inequalities.", ["formula", "theory"],
      { polynomials: "Polynomials", linear: "Linear Equations", quadratic: "Quadratic Equations", sequences: "Sequences & Series", inequalities: "Inequalities" },
      { "class-10": ["polynomials", "linear", "quadratic", "sequences"], "class-9": ["polynomials", "linear", "sequences"],
        default: ["polynomials", "linear", "quadratic", "sequences", "inequalities"] }),
    S("geometry", "Geometry", "📐", "math", "Triangles, circles, mensuration and coordinate geometry.", ["formula", "theory"],
      { triangles: "Triangles", circles: "Circles", mensuration: "Mensuration", coordinate: "Coordinate Geometry", transformations: "Transformations" },
      { "class-10": ["triangles", "circles", "mensuration", "coordinate"], "class-9": ["triangles", "mensuration", "coordinate"],
        default: ["triangles", "circles", "mensuration", "coordinate", "transformations"] }),
    S("trigonometry", "Trigonometry", "📏", "math", "Ratios, identities, equations and real-life applications.", ["formula", "theory"],
      { ratios: "Trigonometric Ratios", identities: "Trigonometric Identities", equations: "Trigonometric Equations", applications: "Applications of Trigonometry" }),
    S("statistics", "Statistics", "📊", "math", "Measures of central tendency, data representation and dispersion.", ["formula", "theory"],
      { measures: "Measures of Central Tendency", representation: "Data Representation", dispersion: "Dispersion", interpretation: "Interpretation of Data" }),
    S("probability", "Probability", "🎲", "math", "Basic events, counting principles and conditional probability.", ["formula", "theory"],
      { basics: "Probability Basics", counting: "Counting Principles", events: "Events & Outcomes", conditional: "Conditional Probability" }),
    S("calculus", "Calculus", "∫", "math", "Limits, derivatives, integrations and their applications.", ["formula", "theory"],
      { limits: "Limits", derivatives: "Derivatives", integrals: "Integrals", applications: "Applications of Calculus" }),
    S("arithmetic", "Arithmetic", "🧮", "math", "Divisibility, LCM & HCF, averages, profit–loss, time & work.", ["formula", "theory"],
      { divisibility: "Divisibility & Remainders", lcmhcf: "LCM & HCF", average: "Averages", profitloss: "Profit, Loss & Discount", timework: "Time, Speed & Work" }),
    S("advanced-math", "Advanced Mathematics", "∑", "math", "Sets, matrices, vectors, functions and binomial theorem.", ["formula", "theory"],
      { sets: "Sets", matrices: "Matrices", vectors: "Vectors", functions: "Functions", binomial: "Binomial Theorem" }),

    /* ===== C. COMPUTER & IT ===== */
    S("computer-fundamentals", "Computer Fundamentals", "🖥️", "cs", "Basics of computing, memory, input/output and number systems.", ["concept", "theory"],
      { basics: "Introduction to Computers", memory: "Memory & Storage", io: "Input & Output Devices", numbersys: "Number Systems", arch: "Computer Architecture" }),
    S("hardware", "Computer Hardware", "🔧", "cs", "Components, motherboard, peripherals and storage devices.", ["concept", "theory"],
      { components: "Hardware Components", motherboard: "Motherboard", storage: "Storage Devices", peripherals: "Peripherals", memorytypes: "Memory Types" }),
    S("software", "Computer Software", "💿", "cs", "System & application software, operating systems and utilities.", ["concept", "theory"],
      { system: "System Software", application: "Application Software", os: "Operating Systems", utilities: "Utilities", licensing: "Licensing & Open Source" }),
    S("programming", "Programming", "🧩", "cs", "Variables, control flow, functions, OOP and debugging.", ["concept", "theory"],
      { basics: "Programming Basics", variables: "Variables & Data Types", control: "Control Flow", functions: "Functions", oop: "Object-Oriented Ideas", debugging: "Debugging" }),
    S("python", "Python", "🐍", "cs", "Syntax, data types, control flow, functions and libraries.", ["concept", "theory"],
      { syntax: "Syntax & Variables", datatypes: "Data Types", control: "Control Flow", functions: "Functions & Modules", oop: "Classes & Objects", libs: "Libraries & File Handling" }),
    S("c-programming", "C Programming", "🅲", "cs", "Data types, control statements, functions, arrays and pointers.", ["concept", "theory"],
      { basics: "C Basics", datatypes: "Data Types & Operators", control: "Control Statements", functions: "Functions", arrays: "Arrays & Strings", pointers: "Pointers & Memory" }),
    S("cpp", "C++", "🅲+", "cs", "Object-oriented C++, STL, templates and memory management.", ["concept", "theory"],
      { basics: "C++ Basics", oop: "Classes & Inheritance", stl: "Standard Template Library", templates: "Templates", memory: "Memory & Pointers" }),
    S("java", "Java", "☕", "cs", "Java syntax, OOP, collections, JVM and exception handling.", ["concept", "theory"],
      { basics: "Java Basics", oop: "Object-Oriented Java", collections: "Collections", jvm: "JVM & Bytecode", exceptions: "Exception Handling" }),
    S("html-css", "HTML & CSS", "🌐", "cs", "Markup, forms, styling, flexbox/grid and responsive design.", ["concept", "theory"],
      { html: "HTML Structure", forms: "Forms & Tables", css: "CSS Styling", layout: "Flexbox & Grid", responsive: "Responsive Design" }),
    S("networking", "Networking", "🔌", "cs", "Models, devices, protocols, topologies and network security.", ["concept", "theory"],
      { basics: "Networking Basics", models: "OSI & TCP/IP Models", devices: "Network Devices", protocols: "Protocols & Services", topologies: "Topologies" }),
    S("dbms", "Database Management", "🗄️", "cs", "Database basics, SQL, keys, normalisation and transactions.", ["concept", "theory"],
      { basics: "DBMS Basics", sql: "SQL Queries", keys: "Keys & Relations", normalization: "Normalisation", transactions: "Transactions" }),
    S("cybersecurity", "Cybersecurity", "🛡️", "cs", "Threats, protection, cryptography, privacy and safe habits.", ["concept", "theory"],
      { threats: "Threats & Attacks", protection: "Protection & Firewalls", crypto: "Cryptography", privacy: "Privacy & Data Safety", habits: "Safe Online Practice" }),
    S("ai", "Artificial Intelligence", "🤖", "cs", "AI basics, machine learning, deep learning, NLP and ethics.", ["concept", "theory"],
      { basics: "AI Basics", ml: "Machine Learning", dl: "Deep Learning", nlp: "Natural Language Processing", ethics: "AI Ethics & Safety" }),

    /* ===== D. GENERAL KNOWLEDGE ===== */
    S("world-gk", "World General Knowledge", "🗺️", "gk", "Capitals, currencies, landmarks, organisations and world facts.", ["concept", "theory"],
      { capitals: "Capitals & Countries", currencies: "Currencies", landmarks: "Famous Landmarks", organisations: "World Organisations", people: "Famous Personalities" }),
    S("nepal-gk", "Nepal General Knowledge", "🇳🇵", "gk", "Nepal's geography, facts, symbols, provinces and economy.", ["concept", "theory"],
      { facts: "National Facts", geography: "Geography of Nepal", symbols: "Symbols & Identity", provinces: "Provinces & Districts", economy: "Economy & Development" }),
    S("world-history", "World History", "🏛️", "gk", "Ancient to modern world, wars, revolutions and empires.", ["concept", "theory"],
      { ancient: "Ancient World", medieval: "Medieval Period", modern: "Modern World", wars: "World Wars", revolutions: "Revolutions & Movements" }),
    S("nepal-history", "Nepal History", "📜", "gk", "Ancient Nepal, unification, Rana rule, democracy and modern Nepal.", ["concept", "theory"],
      { ancient: "Ancient Nepal", unification: "Unification & Kingdoms", rana: "Rana Period", democracy: "Democracy Movements", modern: "Modern Nepal" }),
    S("geography", "Geography", "🗻", "gk", "Physical features, climate, rivers, population and map skills.", ["concept", "theory"],
      { physical: "Physical Geography", climate: "Climate & Weather", rivers: "Rivers & Lakes", population: "Population", maps: "Maps & GIS Basics" }),
    S("politics", "Politics & Government", "🏛", "gk", "Democracy, branches of government, elections and diplomacy.", ["concept", "theory"],
      { democracy: "Democracy & Governance", branches: "Branches of Government", elections: "Elections & Voting", diplomacy: "International Relations", theories: "Political Theories" }),
    S("sci-tech", "Science & Technology", "🔬", "gk", "Inventions, space, energy, health technology and communication.", ["concept", "theory"],
      { inventions: "Inventions", space: "Space & Astronomy", energy: "Energy Technology", health: "Health Technology", communication: "Communication Tech" }),
    S("sports", "Sports", "🏅", "gk", "Games, tournaments, star players, Olympics and Nepali sports.", ["concept", "theory"],
      { games: "Games & Rules", tournaments: "Tournaments & Cups", players: "Famous Players", olympics: "Olympics", nepal: "Sports in Nepal" }),
    S("current-affairs", "Current Affairs", "📰", "gk", "National & international updates — refreshed by the administrator.", ["concept", "theory"],
      { national: "National Affairs", international: "International Affairs", economy: "Economy & Business", science: "Science & Technology Updates", sports: "Sports Updates" }),
    S("intl-orgs", "International Organizations", "🌐", "gk", "UN, WHO, World Bank, regional bodies and global summits.", ["concept", "theory"],
      { un: "United Nations", financial: "World Bank, IMF & WTO", health: "WHO & Health Bodies", regional: "Regional Organisations", summits: "Summits & Conferences" }),

    /* ===== E. COMPETITIVE EXAMINATION PREPARATION ===== */
    S("lok-sewa", "Lok Sewa Preparation", "🏛️", "competitive", "Constitution of Nepal, public administration, IQ, maths & GK.", ["concept", "theory"],
      { constitution: "Constitution of Nepal", "public-admin": "Public Administration", iq: "IQ & Reasoning", mathematics: "Quantitative Aptitude", gk: "General Knowledge", english: "English" },
      { competitive: ["constitution", "public-admin", "iq", "mathematics", "gk", "english"], default: ["constitution", "public-admin", "iq", "mathematics", "gk", "english"] }),
    S("banking", "Banking Preparation", "🏦", "competitive", "Banking basics, numerical ability, awareness and English.", ["concept", "theory"],
      { basics: "Banking Awareness", numerical: "Numerical Ability", reasoning: "Reasoning", english: "English", computer: "Computer Knowledge" }),
    S("army", "Army Preparation", "🎖️", "competitive", "GK, mathematics, reasoning, science, IQ and fitness knowledge.", ["concept", "theory"],
      { gk: "General Knowledge", mathematics: "Mathematics", reasoning: "Reasoning", science: "General Science", iq: "IQ Questions", fitness: "Physical Fitness Knowledge" }),
    S("police", "Police Preparation", "🚓", "competitive", "Constitution & law, GK, maths, reasoning and science.", ["concept", "theory"],
      { law: "Constitution & Law", gk: "General Knowledge", mathematics: "Mathematics", reasoning: "Reasoning", science: "General Science" }),
    S("apf", "Armed Police Force Preparation", "🛡️", "competitive", "GK, reasoning, law, fitness and English for APF exams.", ["concept", "theory"],
      { gk: "General Knowledge", reasoning: "Reasoning", law: "Law & Rules", fitness: "Fitness", english: "English" }),
    S("teaching-license", "Teaching License Preparation", "🎓", "competitive", "Educational psychology, teaching methods, curriculum & assessment.", ["concept", "theory"],
      { psychology: "Educational Psychology", methods: "Teaching Methods", curriculum: "Curriculum", assessment: "Assessment & Evaluation", technology: "Educational Technology", subject: "Subject Knowledge" }),
    S("psc", "Public Service Commission Preparation", "📋", "competitive", "Constitution, public administration, GK, reasoning and maths.", ["concept", "theory"],
      { constitution: "Constitution & Polity", "public-admin": "Public Administration", gk: "General Knowledge", reasoning: "Reasoning", mathematics: "Quantitative" }),
    S("entrance", "Entrance Examination Preparation", "🚪", "competitive", "Science, mathematics, English and general ability for entrances.", ["concept", "theory"],
      { science: "Science", mathematics: "Mathematics", english: "English", ability: "Mental Ability" }),
    S("scholarship", "Scholarship Examination Preparation", "🎓", "competitive", "Quantitative, verbal, analytical and general ability.", ["concept", "theory"],
      { quantitative: "Quantitative", verbal: "Verbal Ability", analytical: "Analytical Reasoning", general: "General Ability" }),

    /* ===== F. DRIVING LICENSE PREPARATION ===== */
    S("dl-signs", "Road Signs", "🛑", "driving", "Regulatory, warning and informative signs and road markings.", ["concept", "theory"],
      { regulatory: "Regulatory Signs", warning: "Warning Signs", informative: "Informative Signs", markings: "Road Markings" }),
    S("dl-signals", "Traffic Signals", "🚦", "driving", "Traffic lights, hand signals and police officer signals.", ["concept", "theory"],
      { lights: "Traffic Lights", hand: "Hand Signals", officer: "Officer Signals" }),
    S("dl-rules", "Traffic Rules and Regulations", "📏", "driving", "General rules, overtaking, parking and required documents.", ["concept", "theory"],
      { general: "General Traffic Rules", overtaking: "Overtaking & Lane Discipline", parking: "Parking Rules", documents: "Documents & Licensing" }),
    S("dl-vehicle", "Vehicle Knowledge", "🚗", "driving", "Controls, parts, maintenance and two-wheeler basics.", ["concept", "theory"],
      { controls: "Vehicle Controls", parts: "Important Parts", maintenance: "Maintenance", twowheel: "Two-Wheeler Basics" }),
    S("dl-safety", "Road Safety", "🦺", "driving", "Seatbelts, helmets, alcohol, weather and emergency handling.", ["concept", "theory"],
      { protection: "Seatbelt & Helmet", alcohol: "Alcohol & Fatigue", weather: "Weather & Night Driving", emergency: "Emergency Handling" }),
    S("dl-driving", "Driving Rules", "🛣️", "driving", "Left-hand driving, speed discipline, junctions and right of way.", ["concept", "theory"],
      { side: "Driving Side & Speed", junctions: "Junctions & Right of Way", overtaking: "Overtaking", night: "Night Driving" }),
    S("dl-written", "Written License Examination", "📝", "driving", "Model written-test questions for the licence exam.", ["concept", "theory"],
      { set1: "Model Set 1", set2: "Model Set 2" }),
    S("dl-mock", "Mock Driving License Test", "✅", "driving", "Timed mock test with licence-style questions.", ["concept", "theory"],
      { mock1: "Mock Test 1", mock2: "Mock Test 2" }),

    /* ===== G. LANGUAGE LEARNING ===== */
    S("english-grammar", "English Grammar", "✍️", "language", "Tenses, parts of speech, subject–verb agreement, prepositions & voice.", ["concept", "theory"],
      { tenses: "Tenses", pos: "Parts of Speech", sva: "Subject–Verb Agreement", prepositions: "Prepositions", voice: "Active & Passive Voice", narration: "Direct & Indirect Speech" }),
    S("english-vocab", "English Vocabulary", "📚", "language", "Synonyms, antonyms, idioms, spelling and word meanings.", ["concept", "theory"],
      { synonyms: "Synonyms", antonyms: "Antonyms", idioms: "Idioms & Phrases", spelling: "Spelling & Usage", meaning: "Word Meaning" }),
    S("nepali-grammar", "Nepali Grammar", "🇳🇵", "language", "Sandhi, samas, grammar rules, words and sentence structure.", ["concept", "theory"],
      { sandhi: "सन्धि", samas: "समास", shabda: "शब्द र विशेषण", vakya: "वाक्य र रचना", vyakaran: "व्याकरण नियम" }),
    S("hindi", "Hindi", "🇮🇳", "language", "Devanagari, basic vocabulary, grammar and everyday phrases.", ["concept", "theory"],
      { devanagari: "देवनागरी", vocabulary: "शब्दावली", grammar: "हिन्दी व्याकरण", phrases: "दैनिक वाक्य" }),
    S("communication", "Communication Skills", "💬", "language", "Types of communication, barriers, listening and writing skills.", ["concept", "theory"],
      { types: "Types of Communication", barriers: "Barriers to Communication", listening: "Listening Skills", writing: "Business Writing", nonverbal: "Non-verbal Communication" }),
    S("ielts", "IELTS Preparation", "🎓", "language", "Test format, listening, reading, writing and speaking modules.", ["concept", "theory"],
      { format: "Test Format", listening: "Listening Module", reading: "Reading Module", writing: "Writing Module", speaking: "Speaking Module" }),
    S("toefl", "TOEFL Preparation", "🎓", "language", "iBT format, reading, listening, speaking and writing tasks.", ["concept", "theory"],
      { format: "iBT Format", reading: "Reading", listening: "Listening", speaking: "Speaking", writing: "Writing" }),

    /* ===== H. HOSPITALITY & MANAGEMENT ===== */
    S("food-production", "Food Production", "🍳", "hospitality", "Kitchen basics, cooking methods, ingredients, hygiene and pastry.", ["concept", "theory"],
      { kitchen: "Kitchen Basics", methods: "Cooking Methods", ingredients: "Ingredients & Cuts", hygiene: "Food Hygiene", pastry: "Bakery & Pastry" }),
    S("fb-service", "Food and Beverage Service", "🍽️", "hospitality", "Service standards, table setup, beverages, guest care and billing.", ["concept", "theory"],
      { basics: "Service Basics", setup: "Table Setup", beverages: "Beverages", guest: "Guest Care", billing: "Billing & Checks" }),
    S("front-office", "Front Office", "🛎️", "hospitality", "Reception, reservations, guest services, records and correspondence.", ["concept", "theory"],
      { reception: "Reception Operations", reservations: "Reservations", guest: "Guest Services", records: "Guest Records", correspondence: "Correspondence" }),
    S("housekeeping", "Housekeeping", "🧹", "hospitality", "Cleaning procedures, linen, safety, floor care and inventory.", ["concept", "theory"],
      { cleaning: "Cleaning Procedures", linen: "Linen & Laundry", safety: "Safety & Chemicals", floors: "Floor Care", inventory: "Inventory Control" }),
    S("tourism", "Tourism", "✈️", "hospitality", "Types of tourism, destinations, sustainability and Nepal tourism.", ["concept", "theory"],
      { types: "Types of Tourism", destinations: "Destinations", sustainable: "Sustainable Tourism", nepal: "Tourism in Nepal" }),
    S("event-management", "Event Management", "🎉", "hospitality", "Planning, budgeting, marketing, execution and evaluation.", ["concept", "theory"],
      { planning: "Event Planning", budgeting: "Budgeting", marketing: "Marketing Events", execution: "Execution", evaluation: "Evaluation" }),
    S("hospitality-law", "Hospitality Law", "⚖️", "hospitality", "Contracts, liability, food law, labour rules and licensing.", ["concept", "theory"],
      { contracts: "Contracts", liability: "Liability & Negligence", food: "Food Law", labour: "Labour Law", licensing: "Licences & Permits" }),
    S("research-methodology", "Research Methodology", "🔎", "hospitality", "Research types, sampling, data collection, ethics and reporting.", ["concept", "theory"],
      { types: "Types of Research", sampling: "Sampling", data: "Data Collection", ethics: "Research Ethics", reporting: "Report Writing" }),
    S("business-management", "Business Management", "📈", "hospitality", "Functions of management, planning, organising, leadership and control.", ["concept", "theory"],
      { functions: "Functions of Management", planning: "Planning", organising: "Organising", leadership: "Leadership", control: "Controlling" }),
    S("marketing", "Marketing", "📣", "hospitality", "Marketing mix, research, digital marketing and consumer behaviour.", ["concept", "theory"],
      { mix: "Marketing Mix", research: "Marketing Research", digital: "Digital Marketing", behaviour: "Consumer Behaviour", strategy: "Strategy" })
  ];

  Q.subject = id => Q.SUBJECTS.find(s => s.id === id);

  /* chapter list for a subject + level (with honest fallback) */
  Q.chaptersFor = function (sub, level) {
    if (!sub) return [];
    const lv = sub.lv || {};
    const ids = lv[level] || lv["default"] || Object.keys(sub.ch || {});
    return ids.filter(id => sub.ch && sub.ch[id]).map(id => ({ id, name: sub.ch[id] }));
  };
  Q.usesDefaultChapters = function (sub, level) {
    if (!sub || !sub.lv) return false;
    return !sub.lv[level] && !!sub.lv["default"];
  };

  /* ---------------- exam preparation modes ---------------- */
  Q.PREP = [
    { id: "army", title: "Army Preparation", icon: "🎖️", color: "#16a34a", subjects: ["army"],
      focus: "General Knowledge · Mathematics · Reasoning · Science · IQ · Fitness knowledge · Model sets" },
    { id: "police", title: "Police Preparation", icon: "🚓", color: "#2563eb", subjects: ["police"],
      focus: "Constitution & Law · General Knowledge · Mathematics · Reasoning · General Science · Model questions" },
    { id: "driving", title: "Driving License Preparation", icon: "🚗", color: "#0891b2", subjects: ["dl-signs", "dl-signals", "dl-rules", "dl-vehicle", "dl-safety", "dl-driving", "dl-written", "dl-mock"],
      focus: "Traffic signs · Road rules · Signals · Vehicle knowledge · Road safety · Nepal model questions" },
    { id: "loksewa", title: "Lok Sewa Preparation", icon: "🏛️", color: "#dc2626", subjects: ["lok-sewa", "psc"],
      focus: "General Knowledge · Constitution of Nepal · Public Administration · IQ & Reasoning · Mathematics · Current affairs" },
    { id: "teaching", title: "Teaching License Preparation", icon: "🎓", color: "#7c3aed", subjects: ["teaching-license"],
      focus: "Educational Psychology · Teaching Methods · Curriculum · Assessment · Educational Technology · Subject knowledge" }
  ];

  /* ---------------- default mock examinations ----------------
     questions are chosen automatically from the bank by subject+level  */
  Q.MOCKS = [
    { id: "mock-dl", title: "Driving License Model Test", icon: "🚗", subject: "dl-mock", level: "competitive", minutes: 20, marks: 25, count: 25,
      blurb: "Nepal DMV-style written test: signs, rules, signals and safety." },
    { id: "mock-loksewa", title: "Lok Sewa Model Test", icon: "🏛️", subject: "lok-sewa", level: "competitive", minutes: 30, marks: 25, count: 25,
      blurb: "Constitution, public administration, IQ, maths and GK." },
    { id: "mock-physics", title: "Physics Class 10 Mock", icon: "⚛️", subject: "physics", level: "class-10", minutes: 30, marks: 25, count: 25,
      blurb: "Full syllabus practice: mechanics, heat, light, electricity and modern physics." },
    { id: "mock-math", title: "Mathematics Class 10 Mock", icon: "➗", subject: "algebra", level: "class-10", minutes: 30, marks: 25, count: 25,
      blurb: "Algebra, geometry and arithmetic style questions." },
    { id: "mock-english", title: "English Grammar Mock", icon: "✍️", subject: "english-grammar", level: "competitive", minutes: 20, marks: 25, count: 25,
      blurb: "Tenses, parts of speech, agreement, prepositions and voice." },
    { id: "mock-science", title: "General Science Mock", icon: "🔬", subject: "general-sci", level: "competitive", minutes: 20, marks: 25, count: 25,
      blurb: "Everyday physics, chemistry, biology, astronomy and inventions." }
  ];

  /* ---------------- quiz options ---------------- */
  Q.COUNTS = [5, 10, 15, 20, 25, 30, 40, 50, 75, 100];
  Q.DIFFS = [["easy", "Easy", "🙂"], ["medium", "Medium", "😐"], ["hard", "Hard", "🧠"], ["mixed", "Mixed Difficulty", "🎲"]];
  Q.FLASH_TYPES = [
    ["formula", "Formula Flashcards", "∑"], ["definition", "Definition Flashcards", "📖"],
    ["theory", "Theory Flashcards", "🧠"], ["facts", "Important Facts", "⭐"],
    ["vocabulary", "Vocabulary Flashcards", "📚"], ["qa", "Question & Answer", "❓"],
    ["gk", "General Knowledge", "🌍"], ["exam", "Exam Preparation", "🎯"]
  ];
  Q.PERF = [
    [90, "Excellent Performance!", "🏆", "#22c55e"],
    [75, "Very Good!", "🌟", "#84cc16"],
    [60, "Good Performance!", "👍", "#eab308"],
    [40, "Needs More Practice!", "📚", "#f97316"],
    [0, "Keep Learning and Try Again!", "💪", "#ef4444"]
  ];
})(window.QZ);
