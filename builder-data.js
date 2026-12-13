/* ==========================================================================
   RESUME · CV · CAREER DOCUMENT BUILDER — data layer
   Categories, template designs, sample documents, letter designs and the
   offline "Smart Writer" (rule-based suggestions — it never invents
   qualifications, experience or achievements).
   ========================================================================== */
(function () {
  "use strict";

  /* ---------------- document categories ---------------- */
  const CATEGORIES = [
    {
      id: "resume", icon: "📄", title: "Resume Builder", kind: "resume",
      blurb: "Short, targeted resumes for applications that need one page and punch.",
      kinds: ["Student Resume", "Fresh Graduate Resume", "Professional Resume", "Internship Resume",
        "Part-Time Job Resume", "Experienced Employee Resume", "Hospitality Resume", "Hotel Management Resume",
        "IT and Computer Science Resume", "Business and Management Resume", "Academic Resume", "International Job Resume"]
    },
    {
      id: "cv", icon: "🗂️", title: "CV Builder", kind: "cv",
      blurb: "Longer, complete academic and international CVs.",
      kinds: ["Academic CV", "Professional CV", "Student CV", "International CV", "Research CV",
        "Medical CV", "Hospitality CV", "Teaching CV", "Entry-Level CV", "Experienced Professional CV"]
    },
    {
      id: "letter", icon: "✉️", title: "Cover Letter Builder", kind: "letter",
      blurb: "Letters that introduce you properly and sound like a human wrote them.",
      kinds: ["General Job Application Letter", "Internship Application Letter", "Fresh Graduate Cover Letter",
        "Professional Cover Letter", "Hospitality Job Cover Letter", "Teaching Job Cover Letter",
        "International Job Cover Letter", "Scholarship Application Letter"]
    },
    {
      id: "application", icon: "📨", title: "Application Letter Builder", kind: "letter",
      blurb: "Formal requests: jobs, training, leave, recommendations, certificates.",
      kinds: ["Job Application Letter", "Internship Request Letter", "Training Application Letter",
        "Leave Application Letter", "Recommendation Request Letter", "Experience Certificate Request Letter",
        "College Application Letter"]
    },
    {
      id: "career", icon: "🌟", title: "Career & Professional Documents", kind: "career",
      blurb: "The supporting documents that surround a job search.",
      kinds: ["Personal Portfolio", "Professional Bio", "Statement of Purpose (SOP)", "Motivation Letter",
        "Reference Letter", "Experience Letter", "Resignation Letter", "Thank You Letter", "LinkedIn Profile Summary"]
    },
    {
      id: "student", icon: "🎓", title: "Student Documents", kind: "student",
      blurb: "Built for coursework, internships and scholarship season.",
      kinds: ["Student Profile", "Internship Profile", "Industrial Training Report Cover Page",
        "Academic Achievement Profile", "Scholarship CV", "Student Portfolio"]
    }
  ];

  /* ---------------- fonts + colour combinations ---------------- */
  const FONTS = [
    ["inter", "Inter / Modern sans", "'Inter','Segoe UI',system-ui,sans-serif"],
    ["sora", "Sora / Geometric", "'Sora','Segoe UI',system-ui,sans-serif"],
    ["georgia", "Georgia / Classic serif", "Georgia,'Times New Roman',serif"],
    ["times", "Times / Formal serif", "'Times New Roman',Times,serif"],
    ["garamond", "Garamond / Elegant", "Garamond,'Palatino Linotype',Georgia,serif"],
    ["arial", "Arial / Universal", "Arial,Helvetica,sans-serif"],
    ["verdana", "Verdana / Wide", "Verdana,Geneva,sans-serif"],
    ["mono", "Courier / Monospace", "'Courier New',Courier,monospace"]
  ];
  const COLORS = [
    ["#2563eb", "Royal blue"], ["#0f172a", "Ink black"], ["#0891b2", "Teal"], ["#059669", "Emerald"],
    ["#16a34a", "Green"], ["#ca8a04", "Mustard"], ["#ea580c", "Orange"], ["#dc2626", "Crimson"],
    ["#db2777", "Pink"], ["#7c3aed", "Violet"], ["#4f46e5", "Indigo"], ["#0d9488", "Jade"],
    ["#475569", "Slate"], ["#334155", "Graphite"], ["#78350f", "Coffee"], ["#1d4ed8", "Navy blue"],
    ["#9333ea", "Purple"], ["#be123c", "Rose"], ["#0369a1", "Ocean"], ["#15803d", "Forest"],
    ["#b45309", "Amber"], ["#3f6212", "Olive"], ["#9f1239", "Wine"], ["#1e293b", "Charcoal"]
  ];
  const HEADING_STYLES = [["bar", "Colour bar"], ["caps", "Caps + rule"], ["underline", "Underline"], ["boxed", "Filled box"], ["dot", "Dot + rule"]];
  const HEADER_STYLES = [["stacked", "Centred"], ["rule", "Rule split"], ["banner", "Colour banner"], ["sidebar", "Photo sidebar"], ["initials", "Monogram"]];
  const BACKGROUNDS = [["plain", "Plain white"], ["tint", "Soft tint"], ["band", "Side band"]];

  /* ---------------- templates ----------------
     Every template is a real, rendered document design (no images): a
     combination of header style, column layout, heading style, colour,
     typeface and background. Switching templates never touches content. */
  function t(id, name, style, desc, tags, theme) {
    return Object.assign({ id, name, style, desc, tags }, { theme });
  }
  const TEMPLATES = [
    t("modern-edge", "Modern Edge", "Modern Resume Design", "Bright accent, confident bars, one clean column.", ["modern", "popular", "ats"],
      { accent: "#2563eb", font: "inter", heading: "bar", header: "stacked", cols: 1, photo: false, bg: "plain", density: "normal" }),
    t("modern-slate", "Modern Slate", "Modern Resume Design", "Cool slate palette with an airy stacked header.", ["modern"],
      { accent: "#0f766e", font: "inter", heading: "caps", header: "stacked", cols: 1, photo: false, bg: "tint", density: "airy" }),
    t("classic-serif", "Classic Serif", "Classic Resume Design", "Traditional serif typography for formal sectors.", ["professional", "ats"],
      { accent: "#1e293b", font: "georgia", heading: "underline", header: "rule", cols: 1, photo: false, bg: "plain", density: "normal" }),
    t("classic-formal", "Classic Formal", "Classic Resume Design", "Times New Roman, centred name, timeless structure.", ["professional"],
      { accent: "#0f172a", font: "times", heading: "caps", header: "stacked", cols: 1, photo: false, bg: "plain", density: "tight" }),
    t("minimal-air", "Minimal Air", "Minimalist Resume Design", "Almost no decoration — just excellent spacing.", ["minimalist", "ats", "popular"],
      { accent: "#334155", font: "inter", heading: "dot", header: "stacked", cols: 1, photo: false, bg: "plain", density: "airy" }),
    t("minimal-line", "Minimal Line", "Minimalist Resume Design", "Hairline rules and a quiet grey accent.", ["minimalist"],
      { accent: "#64748b", font: "inter", heading: "underline", header: "rule", cols: 1, photo: false, bg: "plain", density: "normal" }),
    t("corporate-navy", "Corporate Navy", "Professional Corporate Design", "Deep navy header band for business applications.", ["professional", "popular"],
      { accent: "#1e3a8a", font: "inter", heading: "boxed", header: "banner", cols: 1, photo: false, bg: "plain", density: "normal" }),
    t("corporate-grid", "Corporate Grid", "Professional Corporate Design", "Structured two-column corporate layout.", ["professional"],
      { accent: "#334155", font: "arial", heading: "caps", header: "rule", cols: 2, photo: false, bg: "plain", density: "tight" }),
    t("creative-pop", "Creative Pop", "Creative Resume Design", "Playful accent, bold headings, big personality.", ["creative", "popular"],
      { accent: "#db2777", font: "sora", heading: "boxed", header: "stacked", cols: 1, photo: false, bg: "tint", density: "normal" }),
    t("creative-arc", "Creative Arc", "Creative Resume Design", "Rounded photo and gradient header accents.", ["creative"],
      { accent: "#7c3aed", font: "sora", heading: "dot", header: "sidebar", cols: 2, photo: true, bg: "plain", density: "normal" }),
    t("elegant-pearl", "Elegant Pearl", "Elegant Resume Design", "Soft greys, refined serif, generous margins.", ["professional"],
      { accent: "#78350f", font: "garamond", heading: "underline", header: "stacked", cols: 1, photo: false, bg: "tint", density: "airy" }),
    t("elegant-gold", "Elegant Gold", "Elegant Resume Design", "Warm gold accent on a tinted page.", ["creative"],
      { accent: "#b45309", font: "garamond", heading: "bar", header: "stacked", cols: 1, photo: false, bg: "band", density: "normal" }),
    t("executive-tower", "Executive Tower", "Executive Resume Design", "Strong banner header for senior roles.", ["professional", "popular"],
      { accent: "#0f172a", font: "sora", heading: "caps", header: "banner", cols: 1, photo: false, bg: "plain", density: "normal" }),
    t("executive-onyx", "Executive Onyx", "Executive Resume Design", "Black and white authority with a monogram.", ["professional", "ats"],
      { accent: "#000000", font: "arial", heading: "boxed", header: "initials", cols: 1, photo: false, bg: "plain", density: "tight" }),
    t("academic-crest", "Academic Crest", "Academic Resume Design", "Serif headings tuned for applications and panels.", ["student", "ats"],
      { accent: "#1d4ed8", font: "georgia", heading: "underline", header: "stacked", cols: 1, photo: false, bg: "plain", density: "normal" }),
    t("academic-plain", "Academic Plain", "Academic Resume Design", "Quiet, dense and printable — pure content.", ["ats", "student"],
      { accent: "#334155", font: "times", heading: "caps", header: "rule", cols: 1, photo: false, bg: "plain", density: "tight" }),
    t("duo-column", "Duo Column", "Two-Column Resume Design", "Balanced split with a tinted sidebar.", ["modern"],
      { accent: "#4f46e5", font: "inter", heading: "bar", header: "stacked", cols: 2, photo: false, bg: "tint", density: "normal" }),
    t("duo-aside", "Duo Aside", "Two-Column Resume Design", "Sidebar for skills, main column for experience.", ["professional"],
      { accent: "#0891b2", font: "inter", heading: "dot", header: "sidebar", cols: 2, photo: true, bg: "plain", density: "normal" }),
    t("single-flow", "Single Flow", "Single-Column Resume Design", "One column, perfect reading order for scanners.", ["ats", "minimalist"],
      { accent: "#475569", font: "arial", heading: "underline", header: "stacked", cols: 1, photo: false, bg: "plain", density: "normal" }),
    t("photo-focus", "Photo Focus", "Photo Resume Design", "Large circular portrait beside your headline.", ["creative"],
      { accent: "#2563eb", font: "inter", heading: "bar", header: "sidebar", cols: 2, photo: true, bg: "plain", density: "normal" }),
    t("no-photo-slim", "No-Photo Slim", "No-Photo Resume Design", "International-friendly, text only, ultra tidy.", ["ats", "professional"],
      { accent: "#3f6212", font: "inter", heading: "caps", header: "rule", cols: 1, photo: false, bg: "plain", density: "tight" }),
    t("color-block", "Colour Block", "Colorful Resume Design", "Solid colour header and section chips.", ["creative"],
      { accent: "#ea580c", font: "sora", heading: "boxed", header: "banner", cols: 1, photo: false, bg: "band", density: "normal" }),
    t("mono-strict", "Mono Strict", "Black and White Resume Design", "Pure black on white — photocopy safe.", ["ats"],
      { accent: "#000000", font: "arial", heading: "caps", header: "stacked", cols: 1, photo: false, bg: "plain", density: "tight" }),
    t("infographic-skill", "Infographic Skill", "Infographic Resume Design", "Skill bars and visual levels in the sidebar.", ["creative"],
      { accent: "#0d9488", font: "inter", heading: "bar", header: "stacked", cols: 2, photo: false, bg: "tint", density: "normal" }),
    t("timeline-track", "Timeline Track", "Timeline Resume Design", "A vertical timeline runs through your history.", ["creative"],
      { accent: "#9333ea", font: "inter", heading: "dot", header: "stacked", cols: 1, photo: false, bg: "plain", density: "normal" }),
    t("euro-passport", "Euro Passport", "European CV Design", "EU-style sections: nationality, languages, ID.", ["professional", "ats"],
      { accent: "#0369a1", font: "arial", heading: "caps", header: "rule", cols: 1, photo: true, bg: "plain", density: "normal" }),
    t("international-globe", "International Globe", "International CV Design", "Wide margins, clear contact block, global tone.", ["professional"],
      { accent: "#16a34a", font: "inter", heading: "underline", header: "stacked", cols: 1, photo: false, bg: "plain", density: "airy" }),
    t("hospitality-gold", "Hospitality Gold", "Hospitality Resume Design", "Warm, welcoming and service-industry ready.", ["creative"],
      { accent: "#ca8a04", font: "garamond", heading: "bar", header: "sidebar", cols: 2, photo: true, bg: "tint", density: "normal" }),
    t("hotel-suite", "Hotel Suite", "Hotel Management Resume Design", "Polished front-desk and management presentation.", ["professional"],
      { accent: "#78350f", font: "georgia", heading: "boxed", header: "banner", cols: 1, photo: false, bg: "plain", density: "normal" }),
    t("intern-launch", "Intern Launch", "Internship Resume Design", "Projects and coursework up front, experience below.", ["intern", "student", "graduate", "popular"],
      { accent: "#0891b2", font: "inter", heading: "bar", header: "stacked", cols: 1, photo: false, bg: "tint", density: "normal" }),
    t("fresh-start", "Fresh Start", "Fresh Graduate Resume Design", "Built for first jobs: education first, skills loud.", ["graduate", "student", "popular"],
      { accent: "#4f46e5", font: "sora", heading: "dot", header: "stacked", cols: 1, photo: false, bg: "plain", density: "airy" }),
    t("business-brief", "Business Brief", "Business Resume Design", "Management-ready, results language, tight grid.", ["professional"],
      { accent: "#1e40af", font: "arial", heading: "caps", header: "rule", cols: 2, photo: false, bg: "plain", density: "tight" }),
    t("it-terminal", "IT Terminal", "IT Professional Resume Design", "Monospace accents for technical roles.", ["ats", "professional"],
      { accent: "#0f766e", font: "mono", heading: "bar", header: "stacked", cols: 1, photo: false, bg: "plain", density: "normal" }),
    t("teacher-classroom", "Teacher Classroom", "Teacher Resume Design", "Friendly structure for schools and colleges.", ["professional"],
      { accent: "#15803d", font: "georgia", heading: "underline", header: "stacked", cols: 1, photo: false, bg: "tint", density: "normal" }),
    t("med-care", "Med Care", "Medical Professional Resume Design", "Clinical, calm and easy for HR to scan.", ["professional"],
      { accent: "#0369a1", font: "arial", heading: "caps", header: "rule", cols: 1, photo: false, bg: "plain", density: "normal" }),
    t("student-campus", "Student Campus", "Student Academic CV Design", "Coursework, clubs and grades in one view.", ["student"],
      { accent: "#7c3aed", font: "inter", heading: "boxed", header: "stacked", cols: 2, photo: false, bg: "tint", density: "normal" }),
    t("portfolio-pop", "Portfolio Pop", "Creative Portfolio Resume", "For designers and makers — links get room.", ["creative"],
      { accent: "#db2777", font: "sora", heading: "bar", header: "banner", cols: 1, photo: true, bg: "band", density: "airy" }),
    t("luxury-royal", "Luxury Royal", "Luxury Professional Resume", "Deep wine accent, serif elegance, premium feel.", ["popular", "professional"],
      { accent: "#9f1239", font: "garamond", heading: "boxed", header: "stacked", cols: 1, photo: false, bg: "tint", density: "airy" }),
    t("ats-plain", "ATS Plain", "ATS-Friendly Resume Design", "Machine-readable first: no graphics, pure text.", ["ats", "popular"],
      { accent: "#0f172a", font: "arial", heading: "caps", header: "stacked", cols: 1, photo: false, bg: "plain", density: "tight" })
  ];

  const FILTERS = [
    ["all", "All Templates"], ["popular", "Most Popular"], ["modern", "Modern"], ["professional", "Professional"],
    ["creative", "Creative"], ["minimalist", "Minimalist"], ["student", "Student"], ["graduate", "Fresh Graduate"],
    ["intern", "Internship"], ["ats", "ATS-Friendly"]
  ];

  /* ---------------- sample document (clearly marked as sample) ---------------- */
  const SAMPLE = {
    personal: {
      name: "Aarav Sharma", role: "Frontend Developer",
      email: "aarav.sharma@example.com", phone: "+977 9800000000", location: "Kathmandu, Nepal",
      website: "aaravsharma.dev", linkedin: "linkedin.com/in/aaravsharma",
      photo: "", summary: ""
    },
    sections: [
      { id: "s-sum", type: "summary", title: "Professional Summary", visible: true, side: false, text: "Frontend developer with 3+ years building fast, accessible interfaces in React and TypeScript. Comfortable owning a feature from design handoff to release, and pragmatic about performance budgets and browser quirks." },
      { id: "s-exp", type: "experience", title: "Experience", visible: true, side: false, items: [
        { title: "Frontend Developer", org: "Himalayan Digital", location: "Kathmandu", start: "Mar 2022", end: "Present", bullets: [
          "Rebuilt the checkout flow in React, cutting page load time from 4.1s to 1.6s.",
          "Introduced a shared component library used by 4 product teams.",
          "Mentored two junior developers through weekly code reviews." ] },
        { title: "Web Development Intern", org: "Sagarmatha Labs", location: "Pokhara", start: "Jun 2021", end: "Feb 2022", bullets: [
          "Shipped 12 landing pages from Figma designs with pixel-accurate responsive layouts.",
          "Automated weekly QA screenshots with Playwright, saving ~5 hours a week." ] }
      ] },
      { id: "s-edu", type: "education", title: "Education", visible: true, side: false, items: [
        { title: "BSc CSIT", org: "Tribhuvan University", location: "Kirtipur", start: "2019", end: "2023", detail: "CGPA 3.6 / 4.0 · Courses: data structures, web technologies, databases" },
        { title: "Higher Secondary — Science", org: "National College", location: "Kathmandu", start: "2017", end: "2019", detail: "Physics, Chemistry, Mathematics" }
      ] },
      { id: "s-skills", type: "skills", title: "Skills", visible: true, side: true, groups: [
        { label: "Frontend", items: "HTML, CSS, JavaScript, TypeScript, React, Tailwind CSS" },
        { label: "Tools", items: "Git, Figma, VS Code, Vite, Jest" },
        { label: "Soft skills", items: "Code review, documentation, client demos" }
      ] },
      { id: "s-proj", type: "projects", title: "Projects", visible: true, side: false, items: [
        { title: "Portfolio & Study Drive", link: "github.com/example", desc: "A static site with a searchable semester study drive, animated countdown and an offline calculator suite." },
        { title: "Expense Tracker PWA", link: "github.com/example", desc: "Offline-first PWA with service worker caching and CSV export." }
      ] },
      { id: "s-certs", type: "certifications", title: "Certifications", visible: true, side: true, items: [
        { title: "Responsive Web Design", org: "freeCodeCamp", date: "2022" },
        { title: "JavaScript Algorithms", org: "freeCodeCamp", date: "2021" }
      ] },
      { id: "s-ach", type: "achievements", title: "Achievements", visible: true, side: true, items: [
        { title: "1st place — College Hackathon 2022", date: "2022" },
        { title: "Dean's list — 4 semesters", date: "2020–2022" }
      ] },
      { id: "s-lang", type: "languages", title: "Languages", visible: true, side: true, items: [
        { title: "Nepali", level: "Native" }, { title: "English", level: "Professional" }, { title: "Hindi", level: "Conversational" }
      ] },
      { id: "s-ref", type: "references", title: "References", visible: false, side: true, text: "Available on request." }
    ]
  };

  /* ---------------- letter designs + sample letters ---------------- */
  const LETTER_DESIGNS = [
    { id: "modern-business", name: "Modern Business Letter", accent: "#2563eb", font: "inter", layout: "left", header: "bar" },
    { id: "classic-formal", name: "Classic Formal Letter", accent: "#0f172a", font: "times", layout: "indent", header: "plain" },
    { id: "job-application", name: "Professional Job Application", accent: "#1e3a8a", font: "inter", layout: "left", header: "band" },
    { id: "minimal-letter", name: "Minimalist Letter", accent: "#64748b", font: "inter", layout: "left", header: "rule" },
    { id: "creative-cover", name: "Creative Cover Letter", accent: "#db2777", font: "sora", layout: "left", header: "chip" },
    { id: "international", name: "International Application Letter", accent: "#0369a1", font: "arial", layout: "left", header: "bar" },
    { id: "academic", name: "Academic Application Letter", accent: "#1d4ed8", font: "georgia", layout: "indent", header: "rule" }
  ];

  const LETTER_KINDS = [
    { id: "general", group: "Cover Letters", name: "General Job Application Letter" },
    { id: "internship", group: "Cover Letters", name: "Internship Application Letter" },
    { id: "fresh", group: "Cover Letters", name: "Fresh Graduate Cover Letter" },
    { id: "professional", group: "Cover Letters", name: "Professional Cover Letter" },
    { id: "hospitality", group: "Cover Letters", name: "Hospitality Job Cover Letter" },
    { id: "teaching", group: "Cover Letters", name: "Teaching Job Cover Letter" },
    { id: "international", group: "Cover Letters", name: "International Job Cover Letter" },
    { id: "scholarship", group: "Cover Letters", name: "Scholarship Application Letter" },
    { id: "job", group: "Application Letters", name: "Job Application Letter" },
    { id: "internship-req", group: "Application Letters", name: "Internship Request Letter" },
    { id: "training", group: "Application Letters", name: "Training Application Letter" },
    { id: "leave", group: "Application Letters", name: "Leave Application Letter" },
    { id: "recommendation", group: "Application Letters", name: "Recommendation Request Letter" },
    { id: "experience-cert", group: "Application Letters", name: "Experience Certificate Request Letter" },
    { id: "college", group: "Application Letters", name: "College Application Letter" },
    { id: "sop", group: "Career Documents", name: "Statement of Purpose (SOP)" },
    { id: "motivation", group: "Career Documents", name: "Motivation Letter" },
    { id: "resignation", group: "Career Documents", name: "Resignation Letter" },
    { id: "thankyou", group: "Career Documents", name: "Thank You Letter" },
    { id: "bio", group: "Career Documents", name: "Professional Bio" },
    { id: "linkedin", group: "Career Documents", name: "LinkedIn Profile Summary" },
    { id: "reference", group: "Career Documents", name: "Reference Letter" },
    { id: "experience", group: "Career Documents", name: "Experience Letter" },
    { id: "student-profile", group: "Student Documents", name: "Student Profile" },
    { id: "intern-profile", group: "Student Documents", name: "Internship Profile" },
    { id: "training-cover", group: "Student Documents", name: "Industrial Training Report Cover Page" },
    { id: "achievement", group: "Student Documents", name: "Academic Achievement Profile" },
    { id: "scholarship-cv", group: "Student Documents", name: "Scholarship CV" },
    { id: "student-portfolio", group: "Student Documents", name: "Student Portfolio" }
  ];

  const LETTER_SAMPLES = {
    general: {
      subject: "Application for the position of [Job Title]",
      body: `I am writing to apply for the [Job Title] position advertised on [where you saw it]. With a background in [your field] and hands-on experience in [key skill], I would bring [one concrete strength] to your team.

In my current role at [employer], I [one real achievement with a number if you have one]. I enjoy [relevant task], and I am comfortable working with [tools or people you work with].

I have attached my resume for your review and would welcome the chance to discuss how I can contribute. Thank you for your time and consideration.`
    },
    internship: {
      subject: "Internship application — [Job Title]",
      body: `I am a [year] student studying [course] at [institution], and I would like to apply for the internship in [team/department].

Coursework in [relevant subject] and personal projects in [skill] have given me a practical foundation in [skill]. I am a quick learner, reliable with deadlines and eager to contribute to real deliverables rather than observational tasks.

I am available from [date] for [duration] and can be reached at [phone] or [email]. Thank you for considering my application.`
    },
    fresh: {
      subject: "Application for [Job Title] — fresh graduate",
      body: `I recently graduated with a [degree] from [institution] and am applying for the [Job Title] role.

During my studies I completed [project or practical work], where I [what you actually did]. I was responsible for [responsibility], which taught me [skill]. Academically I maintained [result, if you want to include it].

I am looking for a role where I can learn quickly, contribute from day one and grow with a team that values quality work. I have attached my resume and would appreciate the opportunity to speak with you.`
    },
    professional: {
      subject: "Application for [Job Title]",
      body: `I am applying for the [Job Title] position at [company]. With [number] years in [field], I have built expertise in [skill 1], [skill 2] and [skill 3].

At [current/last employer], I [achievement with a measurable result]. Before that, at [previous employer], I [second achievement]. Across both roles I have [transferable strength, e.g. led small teams, owned releases, handled clients].

I am interested in [company] because [genuine reason — product, mission, team]. I would be glad to discuss how my experience maps to your goals.`
    },
    hospitality: {
      subject: "Application for [Job Title] — [Hotel/Restaurant name]",
      body: `I would like to apply for the [Job Title] position at [hotel/restaurant]. I enjoy working with people and thrive in fast-paced service environments.

In [previous role], I [real responsibility, e.g. checked in 80+ guests per shift / served a 120-cover dining room], and I am experienced with [PMS/POS systems, if any]. Guests and colleagues would describe me as [honest trait] — I stay calm during rush periods and follow through on requests.

I am available [availability] and can start on [date]. Thank you for considering my application.`
    },
    teaching: {
      subject: "Application for the position of [Subject] Teacher",
      body: `I am writing to apply for the [Subject] teaching position at [school/college].

I hold a [degree] in [subject] from [institution] and have [number] years of teaching experience. In my current position I [real achievement, e.g. taught classes of 40+, developed new practical lessons, improved pass rates].

My teaching approach is [your genuine method], and I believe every student can succeed with clear explanations and consistent feedback. I have attached my CV and certificates for your review.`
    },
    international: {
      subject: "Application for [Job Title] — [Country] opportunity",
      body: `I am applying for the [Job Title] role with [company] in [country]. I work in [language] and [language], and I have [number] years of experience in [field].

In my current role at [employer] I [achievement]. I have collaborated with international teams across [time zones/regions], which has made me comfortable with asynchronous communication and documented workflows.

I am [visa/eligibility status, if relevant] and available to start from [date]. I would welcome a conversation about how my background fits your team.`
    },
    scholarship: {
      subject: "Scholarship application — [Scholarship name]",
      body: `I am applying for the [Scholarship name] to support my studies in [programme] at [institution].

I have consistently performed well in [subject area], achieving [result if you wish]. Beyond academics I [real activity — club, volunteer work, job], which has strengthened [skill].

This scholarship would [specific impact: cover tuition, allow full-time study, remove the need for part-time work]. I am committed to [what you will give back or achieve]. Thank you for considering my application.`
    },
    job: {
      subject: "Job application — [Job Title]",
      body: `I wish to apply for the [Job Title] position advertised on [source]. I have [number] years of experience in [field], with strengths in [skill] and [skill].

At [employer] I [achievement with a number]. I hold a [qualification] from [institution] and I am comfortable with [relevant tools].

Attached is my resume for your consideration. I am available for an interview at your convenience and can be reached on [phone] or [email].`
    },
    "internship-req": {
      subject: "Request for internship opportunity — [Department]",
      body: `I am a [year] student of [course] at [institution], writing to request an internship opportunity in your [department].

I have completed coursework in [subjects] and a project on [topic]. I am eager to apply these skills in a professional setting, learn from your team and take on meaningful tasks during [duration].

I have attached my resume and academic records for your review. I would be grateful for the opportunity to discuss this further.`
    },
    training: {
      subject: "Application for training — [Training name]",
      body: `I would like to apply for the [Training name] programme offered by [organisation].

Currently working/studying as [your position], I want to strengthen my skills in [area]. The modules on [module 1] and [module 2] align directly with the work I do, and I plan to apply the learning to [practical use].

Thank you for considering my application. I have attached my CV for reference.`
    },
    leave: {
      subject: "Application for leave — [dates]",
      body: `I kindly request leave from [start date] to [end date] due to [reason].

During my absence I will [handover arrangement: complete pending tasks, brief colleague X, handle urgent matters by email]. I will resume duties on [return date] and catch up on anything outstanding.

Thank you for approving my request.`
    },
    recommendation: {
      subject: "Request for a letter of recommendation",
      body: `I hope you are well. I am applying to [programme/job] and would be grateful if you could write a letter of recommendation on my behalf.

You know my work from [course/role/project], where I [reminder of what you did]. The application requires [deadline and anything specific the letter should cover].

I have attached my resume and statement of purpose to make writing easier, and I am happy to provide any further details. Thank you very much for your support.`
    },
    "experience-cert": {
      subject: "Request for experience certificate",
      body: `I am writing to request an experience certificate for my tenure at [company] from [start date] to [end date], where I worked as [designation].

The certificate is required for [purpose: higher studies, visa, new employment]. I have attached my ID proof and relieving letter for verification.

I would appreciate it if the document could be issued at your earliest convenience. Thank you.`
    },
    college: {
      subject: "Application for admission — [Programme]",
      body: `I wish to apply for admission to the [Programme] at [institution] for the [intake] intake.

I completed [previous qualification] from [institution] with [result]. During my studies I [relevant activity], which developed my interest in [subject]. I am particularly drawn to [specific reason: faculty, labs, curriculum].

I have attached my academic records and would welcome the opportunity to discuss my application.`
    },
    sop: {
      subject: "Statement of Purpose — [Programme]",
      body: `My interest in [field] began when [honest origin: a class, a project, a problem you solved]. That experience showed me [what you learned], and I decided to pursue it seriously.

Academically, I completed [degree] at [institution], where I focused on [subjects]. My project on [project] taught me [skill]. Professionally, at [employer] I [responsibility or achievement].

For graduate study, I want to explore [specific interest]. [University/programme] appeals to me because [genuine reason]. After completing the programme I plan to [realistic goal].`
    },
    motivation: {
      subject: "Motivation letter — [Programme/Role]",
      body: `I am motivated to apply for [programme/role] because [genuine reason connected to your past].

What prepares me for this is [experience 1] and [experience 2]. In both situations I [what you did and what resulted]. These experiences confirmed that I want to work in [field].

I bring [qualities you can evidence], and I am ready to contribute from the first day. Thank you for considering my application.`
    },
    resignation: {
      subject: "Resignation — [Your name]",
      body: `Please accept this letter as formal resignation from my position as [designation] at [company], effective [last working date].

I am grateful for the opportunity to [something genuine you learned or contributed]. To ensure a smooth transition I will [handover plan: document my work, train my replacement, close open tasks] during my notice period.

Thank you for your support during my time here. I wish the team continued success.`
    },
    thankyou: {
      subject: "Thank you — [Interview/Meeting] for [Job Title]",
      body: `Thank you for taking the time to meet with me on [date] to discuss the [Job Title] role.

Our conversation reinforced my interest in the position, particularly [genuine point from the interview]. I enjoyed learning about [team/project], and I believe my experience in [relevant skill] would help with [their need].

Please let me know if any further information would be useful. I look forward to hearing from you.`
    },
    bio: {
      subject: "Professional bio",
      body: `[Name] is a [role] based in [location] with [number] years of experience in [field].

Specialising in [skill 1] and [skill 2], they have worked with [type of clients/employers] on [kind of work]. Their approach is [working style], with a focus on [value you deliver].

Outside work they [genuine interest].`
    },
    linkedin: {
      subject: "LinkedIn profile summary",
      body: `[Role] with [number] years in [field]. I build [what you build] using [tools].

Previously at [employer], where I [achievement]. I care about [value: performance, accessibility, clean code, customer experience].

Open to [what you're open to]. Reach me at [email].`
    },
    reference: {
      subject: "Reference letter — [Candidate name]",
      body: `It is my pleasure to recommend [candidate name] for [role/programme].

I worked with [candidate] at [organisation] from [dates], where they were responsible for [duties]. During that time they [specific achievement or behaviour you observed].

They are [genuine qualities], and I am confident they will [expected contribution]. Please contact me if you need more detail.`
    },
    experience: {
      subject: "Experience letter — [Employee name]",
      body: `This is to certify that [employee name] was employed at [company] as [designation] from [start date] to [end date].

During their tenure they were responsible for [duties] and performed their duties satisfactorily. Their conduct and dedication throughout the period were satisfactory.

We wish them well in future endeavours.`
    },
    "student-profile": {
      subject: "Student profile",
      body: `[Name] is a [year] student of [course] at [institution], based in [location].

Academic interests include [subjects]. Practical experience includes [project, club or part-time work], where they [what you did].

They are looking for [internship/opportunity] in [field] and can be contacted at [email].`
    },
    "intern-profile": {
      subject: "Internship profile",
      body: `[Name] is completing an internship in [department] at [organisation] from [dates].

During the internship they [task 1], [task 2] and [task 3]. They handled [responsibility] and delivered [output].

Their supervisor notes [genuine quality].`
    },
    "training-cover": {
      subject: "Industrial Training Report",
      body: `The industrial training report submitted here covers the training carried out at [organisation] from [start date] to [end date] as part of the [course] curriculum.

The report documents the systems observed, the tasks performed and the skills developed during the training period.

I thank [supervisor/organisation] for their guidance and support.`
    },
    achievement: {
      subject: "Academic achievement profile",
      body: `[Name] has achieved [achievement] during the [academic year] at [institution].

The result reflects consistent performance in [subjects], supported by [activity: study group, project work, competition].

They continue to aim for [next goal].`
    },
    "scholarship-cv": {
      subject: "Scholarship CV",
      body: `SEE RESUME BUILDER — pick a template and switch the document type to Scholarship CV; your sections transfer automatically.`
    },
    "student-portfolio": {
      subject: "Student portfolio",
      body: `A selection of work created during [course/period], covering [type 1], [type 2] and [type 3].

Each project includes the brief, my contribution and the final outcome. Full versions are available on request.`
    }
  };

  /* ---------------- Smart Writer (offline, rule-based) ----------------
     It only recombines facts the user typed. It never invents
     qualifications, employers, dates, grades or achievements. */
  const SKILL_BANK = {
    "web": ["HTML", "CSS", "JavaScript", "React", "responsive design", "accessibility", "Git", "performance optimisation"],
    "frontend": ["React", "TypeScript", "component libraries", "unit testing", "Figma handoff", "core web vitals"],
    "backend": ["Node.js", "REST APIs", "database design", "authentication", "caching", "Docker"],
    "data": ["Python", "pandas", "SQL", "data visualisation", "statistics", "Jupyter"],
    "design": ["Figma", "prototyping", "design systems", "user research", "wireframing"],
    "marketing": ["SEO", "content strategy", "Google Analytics", "social media", "email campaigns"],
    "management": ["project planning", "stakeholder communication", "mentoring", "budgeting", "risk tracking"],
    "hospitality": ["guest relations", "front desk operations", "POS systems", "room inventory", "conflict resolution"],
    "teaching": ["lesson planning", "classroom management", "curriculum design", "assessment", "student mentoring"],
    "default": ["communication", "problem solving", "time management", "teamwork", "attention to detail"]
  };
  const STRONG_VERBS = ["Led", "Built", "Designed", "Delivered", "Improved", "Reduced", "Automated", "Coordinated", "Launched", "Streamlined", "Trained", "Migrated", "Refactored", "Organised"];

  const AI = {
    fieldFor(text) {
      const s = (text || "").toLowerCase();
      if (/front|react|html|css|web|ui|ux|javascript|typescript/.test(s)) return "web";
      if (/back|node|api|server|database|django|java/.test(s)) return "backend";
      if (/data|python|analy|machine|sql|statistic/.test(s)) return "data";
      if (/design|figma|graphic|ux|ui/.test(s)) return "design";
      if (/market|seo|content|social|brand/.test(s)) return "marketing";
      if (/manage|lead|project|supervis|coordinat/.test(s)) return "management";
      if (/hotel|hospitality|guest|restaurant|front desk|tourism/.test(s)) return "hospitality";
      if (/teach|lectur|school|college|educat|curricul/.test(s)) return "teaching";
      return "default";
    },
    objective(f) {
      const role = (f.role || "the target role").trim();
      const skills = (f.skills || "").trim();
      const edu = (f.edu || "").trim();
      const bits = [];
      bits.push(skills
        ? `Seeking the ${role} role where ${skills} can be applied to deliver measurable results.`
        : `Seeking the ${role} role where solid fundamentals and a strong work ethic can contribute to real outcomes.`);
      if (edu) bits.push(`Background in ${edu} provides a practical foundation for the work.`);
      bits.push("Committed to continuous learning, clear communication and reliable delivery.");
      return bits.join(" ");
    },
    summary(f) {
      const role = (f.role || "professional").trim();
      const exp = (f.exp || "").trim();
      const skills = (f.skills || "").trim();
      const s = [];
      s.push(`${role}${exp ? ` with ${exp} of experience` : " focused on practical results"}.`);
      if (skills) s.push(`Works primarily with ${skills}.`);
      s.push(f.strength ? `Known for ${f.strength}.` : "Known for steady delivery, clear communication and attention to detail.");
      return s.join(" ");
    },
    bullets(role, duties) {
      const list = String(duties || "").split(/[\n;.]+/).map(x => x.trim()).filter(Boolean);
      if (!list.length) return [];
      return list.map((d, i) => {
        let s = d.charAt(0).toUpperCase() + d.slice(1);
        if (!/[.!?]$/.test(s)) s += ".";
        if (!/^(led|built|designed|delivered|improved|reduced|automated|coordinated|launched|streamlined|trained|migrated|refactored|organised|created|managed|developed|implemented|handled|supported|taught|ran|maintained|produced|analysed|resolved|set up|worked)\b/i.test(s)) {
          s = `${STRONG_VERBS[i % STRONG_VERBS.length]} ${s.charAt(0).toLowerCase()}${s.slice(1)}`;
        }
        return s;
      });
    },
    improve(text) {
      if (!text || !text.trim()) return "";
      let s = text.trim().replace(/\s+/g, " ");
      s = s.replace(/\b(i|im|i'm|i've|i'll)\b/gi, m => m.toUpperCase());
      s = s.replace(/\b(very|really|quite|just|actually|basically)\s+/gi, "");
      s = s.replace(/\s+([,.!?])/g, "$1");
      s = s.charAt(0).toUpperCase() + s.slice(1);
      if (!/[.!?]$/.test(s)) s += ".";
      return s;
    },
    grammar(text) {
      if (!text) return "";
      let s = text.replace(/\s+/g, " ").trim();
      s = s.replace(/\s+([,.!?;:])/g, "$1").replace(/([,.!?;:])(?=[^\s])/g, "$1 ");
      s = s.replace(/\bteh\b/gi, "the").replace(/\brecieve\b/gi, "receive").replace(/\bseperate\b/gi, "separate");
      s = s.replace(/\bdefinately\b/gi, "definitely").replace(/\boccured\b/gi, "occurred").replace(/\bacheive\b/gi, "achieve");
      s = s.replace(/\bths\b/gi, "this").replace(/\bwd\b/gi, "would").replace(/\bu\b/gi, "you");
      s = s.replace(/([.!?]\s+|^)([a-z])/g, (m, a, b) => a + b.toUpperCase());
      return s;
    },
    skills(role) {
      const bank = SKILL_BANK[AI.fieldFor(role)] || SKILL_BANK.default;
      const extra = SKILL_BANK.default;
      const out = bank.slice();
      extra.forEach(x => { if (out.length < 12 && out.indexOf(x) === -1) out.push(x); });
      return out;
    },
    coverLetter(f) {
      const role = f.role || "the advertised position", comp = f.company || "your organisation";
      const skills = f.skills || "", exp = f.exp || "", ach = f.achievement || "", why = f.why || "";
      const p1 = `I am writing to apply for the ${role} position at ${comp}.${exp ? ` I bring ${exp} of hands-on experience in this area.` : ""}`;
      const p2 = skills
        ? `My strongest practical skills are ${skills}, which I have used to ${ach || "deliver reliable work on time"}.`
        : `In my work I have focused on ${ach || "delivering reliable results and learning quickly on the job"}.`;
      const p3 = why ? `I am particularly interested in ${comp} because ${why}.` : `I would welcome the opportunity to contribute to your team and grow with the organisation.`;
      const p4 = `Thank you for considering my application. I have attached my resume and would be glad to discuss how I can contribute.`;
      return [p1, p2, p3, p4].join("\n\n");
    },
    rewrite(text) {
      const s = (text || "").trim(); if (!s) return "";
      const openers = ["In this role, ", "As part of my work, ", "Day to day, ", "Across the project, "];
      let body = s.charAt(0).toLowerCase() + s.slice(1).replace(/[.]$/, "");
      const i = s.length % openers.length;
      return AI.improve(openers[i] + body);
    },
    structure(kind) {
      const map = {
        resume: ["Contact header", "Professional summary", "Experience (most recent first)", "Education", "Skills", "Projects", "Certifications", "Languages"],
        cv: ["Contact header", "Research interests", "Education", "Publications", "Experience", "Skills & tools", "Grants & awards", "Teaching", "References"],
        letter: ["Your details", "Date", "Recipient details", "Subject line", "Greeting", "Opening (why you're writing)", "Middle (evidence)", "Closing (call to action)", "Sign-off"],
        sop: ["Opening hook — how your interest started", "Academic background", "Practical experience", "Why this programme", "Career plan", "Closing"]
      };
      return map[kind] || map.resume;
    }
  };

  window.RB_DATA = { CATEGORIES, TEMPLATES, FILTERS, FONTS, COLORS, HEADING_STYLES, HEADER_STYLES, BACKGROUNDS, SAMPLE, LETTER_DESIGNS, LETTER_KINDS, LETTER_SAMPLES, AI };
})();
