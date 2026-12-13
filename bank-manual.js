/* ============================================================================
   bank-manual.js — manually curated extra questions & flashcards.
   Use this file for hand-written additions (admin-created content is stored
   separately in localStorage and merged at runtime).
   ========================================================================== */
window.QZ = window.QZ || {};
(function (Q) {
  Q.QUESTIONS = (Q.QUESTIONS || []).concat([
    /* --- platform / study-skills extras --- */
    { id: "gen-study-01", sub: "general-sci", ch: "inventions", lvl: "any", mode: "concept", diff: "easy", type: "mcq",
      q: "Which instrument is used to measure atmospheric pressure?",
      o: ["Barometer", "Hygrometer", "Anemometer", "Thermometer"], a: 0,
      e: "A barometer measures atmospheric pressure; a hygrometer measures humidity, an anemometer measures wind speed and a thermometer measures temperature." },
    { id: "gen-study-02", sub: "general-sci", ch: "astronomy", lvl: "any", mode: "concept", diff: "easy", type: "tf",
      q: "The Sun is a star.", o: ["True", "False"], a: 0,
      e: "The Sun is an ordinary main-sequence star at the centre of our solar system." },
    { id: "gen-study-03", sub: "english-grammar", ch: "tenses", lvl: "any", mode: "theory", diff: "medium", type: "fill",
      q: "She ___ to school every day. (go)", a: "goes",
      e: "Third-person singular subjects take the -s form in the simple present: she goes." }
  ]);
  Q.FLASHCARDS = (Q.FLASHCARDS || []).concat([
    { id: "fc-gen-study-01", sub: "general-sci", ch: "inventions", type: "facts", front: "Atmospheric pressure measured by?", back: "Barometer" },
    { id: "fc-gen-study-02", sub: "english-grammar", ch: "tenses", type: "definition", front: "Simple present 3rd person", back: "He/She/It + verb-s (goes, studies)" }
  ]);
})(window.QZ);
