window.QZ = window.QZ || {};
(function (Q) {
  Q.QUESTIONS = (Q.QUESTIONS || []).concat([
    /* ================= FOOD PRODUCTION ================= */
    /* ---- Kitchen Basics ---- */
    { id: "fp-kitchen-01", sub: "food-production", ch: "kitchen", lvl: "any", mode: "concept", diff: "easy", type: "fill",
      q: "The kitchen practice of arranging all ingredients, tools and stations before cooking begins is called ______.",
      a: "mise en place",
      e: "Mise en place (everything in its place) is the preparation and organisation done before cooking so service runs smoothly." },

    /* ---- Cooking Methods ---- */
    { id: "fp-methods-01", sub: "food-production", ch: "methods", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "Cooking a liquid gently, just below boiling point, is called:",
      o: ["Simmering", "Roasting", "Grilling", "Deep frying"], a: 0,
      e: "Simmering keeps liquid at about 85–95°C with small bubbles, which cooks food gently without breaking it apart." },

    /* ---- Ingredients & Cuts ---- */
    { id: "fp-ingredients-01", sub: "food-production", ch: "ingredients", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "A classic mirepoix is a flavour base made from:",
      o: ["Onion, carrot and celery", "Potato, pea and corn", "Chilli, garlic and ginger", "Tomato, lettuce and cucumber"], a: 0,
      e: "Mirepoix (typically 2 parts onion : 1 part carrot : 1 part celery) is the aromatic base for stocks, soups and sauces." },

    /* ---- Food Hygiene ---- */
    { id: "fp-hygiene-01", sub: "food-production", ch: "hygiene", lvl: "any", mode: "theory", diff: "easy", type: "tf",
      q: "The temperature range between about 5°C and 60°C is called the danger zone, where bacteria multiply rapidly.",
      o: ["True", "False"], a: 0,
      e: "Food must be kept below 5°C or cooked above 60°C because bacteria grow fastest at mild temperatures." },
    { id: "fp-hygiene-02", sub: "food-production", ch: "hygiene", lvl: "any", mode: "theory", diff: "medium", type: "mcq",
      q: "Poultry should be cooked to a minimum internal temperature of about:",
      o: ["74°C", "35°C", "50°C", "100°C"], a: 0,
      e: "74°C (165°F) reached in the thickest part destroys harmful bacteria such as Salmonella in chicken and turkey." },

    /* ================= FOOD AND BEVERAGE SERVICE ================= */
    /* ---- Service Basics ---- */
    { id: "fbs-basics-01", sub: "fb-service", ch: "basics", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "In guéridon service, food is served from a:",
      o: ["Trolley or stand brought to the table", "Fixed kitchen pass", "Buffet counter", "Room-service tray"], a: 0,
      e: "Guéridon (trolley) service finishes or presents dishes at the guest's table, a feature of French service style." },

    /* ---- Table Setup ---- */
    { id: "fbs-setup-01", sub: "fb-service", ch: "setup", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "In a basic table setting, the dinner knife is placed:",
      o: ["To the right of the plate with the blade facing the plate", "To the left of the plate", "Above the plate", "Under the plate"], a: 0,
      e: "Knives go on the right side with the cutting edge toward the plate for safety, while forks are placed on the left." },

    /* ---- Beverages ---- */
    { id: "fbs-beverages-01", sub: "fb-service", ch: "beverages", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "A sommelier in a restaurant is responsible for:",
      o: ["Wine service and advising guests on wine choices", "Cooking the main course", "Cleaning the restrooms", "Driving the restaurant van"], a: 0,
      e: "A sommelier is the trained wine specialist who selects, stores, serves and recommends wines to guests." },

    /* ---- Guest Care ---- */
    { id: "fbs-guest-01", sub: "fb-service", ch: "guest", lvl: "any", mode: "theory", diff: "easy", type: "tf",
      q: "When handling a guest complaint, the first step is to listen calmly and show empathy.",
      o: ["True", "False"], a: 0,
      e: "Letting the guest explain without interruption calms the situation, after which the problem can be solved." },

    /* ---- Billing & Checks ---- */
    { id: "fbs-billing-01", sub: "fb-service", ch: "billing", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "In restaurant service, a 'cover' refers to:",
      o: ["One guest, or one place setting for a guest", "The lid of a dish", "A table for two", "The restaurant's menu card"], a: 0,
      e: "Covers are counted per guest seat, so '10 covers' means ten guests are being served." },

    /* ================= FRONT OFFICE ================= */
    /* ---- Reception Operations ---- */
    { id: "fo-reception-01", sub: "front-office", ch: "reception", lvl: "any", mode: "concept", diff: "easy", type: "mcq",
      q: "The first point of contact for an arriving guest is the:",
      o: ["Reception (front desk)", "Housekeeping department", "Kitchen", "Laundry"], a: 0,
      e: "The front desk handles check-in, registration and guest queries, shaping the guest's first impression of the hotel." },

    /* ---- Reservations ---- */
    { id: "fo-reservations-01", sub: "front-office", ch: "reservations", lvl: "any", mode: "theory", diff: "easy", type: "tf",
      q: "A room reservation guarantees the guest a room on the stated arrival date.",
      o: ["True", "False"], a: 0,
      e: "A confirmed reservation is a commitment by the hotel to hold the booked room type for the guest." },

    /* ---- Guest Services ---- */
    { id: "fo-guest-01", sub: "front-office", ch: "guest", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "A 'walk-in' guest is one who:",
      o: ["Arrives without a prior booking", "Checks out without paying", "Asks for a refund", "Stays for more than a year"], a: 0,
      e: "Walk-ins request accommodation on the spot, so the hotel can only serve them if rooms are available." },

    /* ---- Guest Records ---- */
    { id: "fo-records-01", sub: "front-office", ch: "records", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "The individual account that records all charges and payments of a guest is called the:",
      o: ["Folio", "Manifest", "Roster", "Menu"], a: 0,
      e: "A folio lists room charges, meals and other expenses so the final bill can be settled accurately at check-out." },

    /* ---- Correspondence ---- */
    { id: "fo-correspondence-01", sub: "front-office", ch: "correspondence", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "A written message sent to many people within an organisation at the same time is a:",
      o: ["Circular", "Agenda", "Minutes", "Receipt"], a: 0,
      e: "A circular carries the same information to all recipients, whereas an agenda lists items for a meeting." },

    /* ================= HOUSEKEEPING ================= */
    /* ---- Cleaning Procedures ---- */
    { id: "hk-cleaning-01", sub: "housekeeping", ch: "cleaning", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "MSDS (SDS) is a document that provides information about:",
      o: ["The hazards and safe handling of chemicals", "Guest billing rates", "Menu prices", "Staff duty rosters"], a: 0,
      e: "The Material Safety Data Sheet tells staff how to store, use and spill clean each chemical safely." },

    /* ---- Linen & Laundry ---- */
    { id: "hk-linen-01", sub: "housekeeping", ch: "linen", lvl: "any", mode: "theory", diff: "easy", type: "tf",
      q: "In housekeeping, 'par stock' means the standard quantity of linen and supplies to be kept in inventory.",
      o: ["True", "False"], a: 0,
      e: "Par stock levels are calculated from occupancy and laundry turnaround so the hotel never runs short." },

    /* ---- Safety & Chemicals ---- */
    { id: "hk-safety-01", sub: "housekeeping", ch: "safety", lvl: "any", mode: "theory", diff: "easy", type: "mcq",
      q: "When handling strong cleaning chemicals, staff should wear:",
      o: ["Gloves and other protective equipment", "Only a name tag", "Jewellery and watches", "No protection at all"], a: 0,
      e: "Gloves and eye protection prevent chemical burns and skin irritation while cleaning." },

    /* ---- Floor Care ---- */
    { id: "hk-floors-01", sub: "housekeeping", ch: "floors", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "In floor care, 'stripping' means:",
      o: ["Removing old wax and finish from the floor with a chemical stripper", "Polishing the floor to a shine", "Sweeping dust only", "Repairing a cracked tile"], a: 0,
      e: "Stripping removes the built-up old finish so a fresh, even coat of wax can be applied." },

    /* ---- Inventory Control ---- */
    { id: "hk-inventory-01", sub: "housekeeping", ch: "inventory", lvl: "any", mode: "concept", diff: "hard", type: "mcq",
      q: "In a min–max inventory system, a new order is placed when stock falls to the:",
      o: ["Minimum level", "Maximum level", "Average usage", "Expired date"], a: 0,
      e: "When stock hits the minimum (reorder point), it is replenished up to the maximum level, preventing both shortages and overstocking." },

    /* ================= TOURISM ================= */
    /* ---- Types of Tourism ---- */
    { id: "tr-types-01", sub: "tourism", ch: "types", lvl: "any", mode: "concept", diff: "easy", type: "mcq",
      q: "Travelling abroad to receive medical treatment is called:",
      o: ["Medical tourism", "Adventure tourism", "Cultural tourism", "Transit tourism"], a: 0,
      e: "Medical tourism combines travel with healthcare, such as patients travelling for surgery or dental treatment." },
    { id: "tr-types-02", sub: "tourism", ch: "types", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "Travel involving trekking, rafting and mountaineering is:",
      o: ["Adventure tourism", "Religious tourism", "Educational tourism", "Business tourism"], a: 0,
      e: "Adventure tourism is built around physically active, risky experiences such as trekking and white-water rafting." },

    /* ---- Destinations ---- */
    { id: "tr-destinations-01", sub: "tourism", ch: "destinations", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "Which of these is NOT a UNESCO World Heritage Site of Nepal?",
      o: ["Pokhara", "Lumbini", "Chitwan National Park", "Sagarmatha National Park"], a: 0,
      e: "Nepal has four World Heritage sites — Kathmandu Valley, Lumbini, Chitwan and Sagarmatha — and Pokhara is not one of them." },

    /* ---- Sustainable Tourism ---- */
    { id: "tr-sustainable-01", sub: "tourism", ch: "sustainable", lvl: "any", mode: "theory", diff: "medium", type: "tf",
      q: "Sustainable tourism meets the needs of present tourists while protecting opportunities for future generations.",
      o: ["True", "False"], a: 0,
      e: "It applies the sustainable development principle: enjoy destinations now without exhausting their culture or environment." },

    /* ---- Tourism in Nepal ---- */
    { id: "tr-nepal-01", sub: "tourism", ch: "nepal", lvl: "any", mode: "concept", diff: "easy", type: "mcq",
      q: "Which was the first national park of Nepal?",
      o: ["Chitwan National Park", "Sagarmatha National Park", "Langtang National Park", "Bardia National Park"], a: 0,
      e: "Chitwan was declared Nepal's first national park in 1973 and later became a UNESCO World Heritage Site." },

    /* ================= EVENT MANAGEMENT ================= */
    /* ---- Event Planning ---- */
    { id: "em-planning-01", sub: "event-management", ch: "planning", lvl: "any", mode: "concept", diff: "easy", type: "mcq",
      q: "The first stage of event management is:",
      o: ["Planning and defining the event's objectives", "Evaluating the event", "Printing invoices", "Dismantling the stage"], a: 0,
      e: "Clear objectives, audience and budget decisions come first, because every later decision depends on them." },

    /* ---- Budgeting ---- */
    { id: "em-budgeting-01", sub: "event-management", ch: "budgeting", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "Costs that rise and fall with the number of attendees are called:",
      o: ["Variable costs", "Fixed costs", "Sunk costs", "Capital costs"], a: 0,
      e: "Items such as food, welcome kits and seating depend on headcount, while venue hire is fixed regardless of attendance." },

    /* ---- Marketing Events ---- */
    { id: "em-marketing-01", sub: "event-management", ch: "marketing", lvl: "any", mode: "theory", diff: "easy", type: "mcq",
      q: "Promoting an event through social media posts and online advertisements is an example of:",
      o: ["Digital promotion", "Personal selling", "Public relations printing", "Direct mail by post"], a: 0,
      e: "Digital promotion uses online channels to reach large audiences quickly and at low cost." },

    /* ---- Execution ---- */
    { id: "em-execution-01", sub: "event-management", ch: "execution", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "A Gantt chart is mainly used in event management for:",
      o: ["Scheduling tasks and tracking progress over time", "Designing the event logo", "Tasting the menu", "Seating the guests"], a: 0,
      e: "A Gantt chart shows each task against a timeline, making delays and dependencies visible to the team." },

    /* ---- Evaluation ---- */
    { id: "em-evaluation-01", sub: "event-management", ch: "evaluation", lvl: "any", mode: "theory", diff: "easy", type: "tf",
      q: "Post-event evaluation helps improve the planning of future events.",
      o: ["True", "False"], a: 0,
      e: "Reviewing feedback, budget and attendance identifies what worked and what should change next time." },

    /* ================= HOSPITALITY LAW ================= */
    /* ---- Contracts ---- */
    { id: "hl-contracts-01", sub: "hospitality-law", ch: "contracts", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "Which is NOT an essential element of a valid contract?",
      o: ["Mutual affection", "Offer", "Acceptance", "Consideration"], a: 0,
      e: "A valid contract needs offer, acceptance, consideration, capacity and legality — affection is not a legal requirement." },

    /* ---- Liability & Negligence ---- */
    { id: "hl-liability-01", sub: "hospitality-law", ch: "liability", lvl: "any", mode: "theory", diff: "medium", type: "mcq",
      q: "Which is an essential element that must be proved in a negligence claim?",
      o: ["A duty of care owed to the claimant", "A written employment contract", "A criminal conviction", "A profit earned by the defendant"], a: 0,
      e: "Negligence requires duty of care, breach of that duty, causation and resulting damage — no contract or profit is needed." },

    /* ---- Food Law ---- */
    { id: "hl-food-01", sub: "hospitality-law", ch: "food", lvl: "any", mode: "theory", diff: "medium", type: "tf",
      q: "A restaurant can be held legally liable for serving food that is unfit for consumption.",
      o: ["True", "False"], a: 0,
      e: "Serving contaminated or spoiled food breaches food safety law and the duty of care owed to guests." },

    /* ---- Labour Law ---- */
    { id: "hl-labour-01", sub: "hospitality-law", ch: "labour", lvl: "any", mode: "concept", diff: "easy", type: "mcq",
      q: "Which of these is a basic worker right recognised by labour law?",
      o: ["A safe working environment", "Working without pay", "No leave ever", "Arbitrary dismissal at any time"], a: 0,
      e: "Labour law guarantees safe conditions, fair wages, regulated hours and leave; the other options violate those protections." },

    /* ---- Licences & Permits ---- */
    { id: "hl-licensing-01", sub: "hospitality-law", ch: "licensing", lvl: "any", mode: "concept", diff: "easy", type: "mcq",
      q: "A licence to serve alcoholic beverages is issued by:",
      o: ["The concerned government authority", "The hotel's finance department", "The guests' committee", "The kitchen staff"], a: 0,
      e: "Selling liquor requires a licence from the government, and operating without one is an offence." },

    /* ================= RESEARCH METHODOLOGY ================= */
    /* ---- Types of Research ---- */
    { id: "rm-types-01", sub: "research-methodology", ch: "types", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "Research that collects numerical data for statistical analysis is called:",
      o: ["Quantitative research", "Qualitative research", "Descriptive narration", "Historical storytelling"], a: 0,
      e: "Quantitative research uses numbers, surveys and statistics to test hypotheses and measure variables." },

    /* ---- Sampling ---- */
    { id: "rm-sampling-01", sub: "research-methodology", ch: "sampling", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "Selecting every 10th customer from a list as a respondent is an example of:",
      o: ["Systematic sampling", "Purposive sampling", "Convenience sampling", "Quota sampling"], a: 0,
      e: "Systematic sampling picks every kth member of the population after a random starting point." },

    /* ---- Data Collection ---- */
    { id: "rm-data-01", sub: "research-methodology", ch: "data", lvl: "any", mode: "concept", diff: "easy", type: "mcq",
      q: "Data collected first-hand by the researcher for a specific study is called:",
      o: ["Primary data", "Secondary data", "Published data", "Archival data"], a: 0,
      e: "Surveys, interviews and observations the researcher conducts personally produce primary data; data gathered by others is secondary." },

    /* ---- Research Ethics ---- */
    { id: "rm-ethics-01", sub: "research-methodology", ch: "ethics", lvl: "any", mode: "theory", diff: "medium", type: "tf",
      q: "A researcher must obtain informed consent from participants before collecting data from them.",
      o: ["True", "False"], a: 0,
      e: "Informed consent ensures participants know the purpose and risks of the study and can withdraw freely." },

    /* ---- Report Writing ---- */
    { id: "rm-reporting-01", sub: "research-methodology", ch: "reporting", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "The short section at the beginning of a research report that summarises the whole study is the:",
      o: ["Abstract", "Appendix", "Bibliography", "Glossary"], a: 0,
      e: "An abstract condenses the aims, methods, results and conclusions so readers can judge the study quickly." },

    /* ================= BUSINESS MANAGEMENT ================= */
    /* ---- Functions of Management ---- */
    { id: "bm-functions-01", sub: "business-management", ch: "functions", lvl: "any", mode: "concept", diff: "easy", type: "mcq",
      q: "The functions of management are commonly listed as:",
      o: ["Planning, organising, staffing, directing and controlling", "Buying, selling, storing and transporting", "Reading, writing and speaking", "Hiring, firing, paying and promoting only"], a: 0,
      e: "These five functions (often abbreviated POSDC) describe everything a manager does to reach organisational goals." },

    /* ---- Planning ---- */
    { id: "bm-planning-01", sub: "business-management", ch: "planning", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "A plan that sets the long-term direction of the whole organisation is a:",
      o: ["Strategic plan", "Daily task list", "Work schedule", "Leave roster"], a: 0,
      e: "Strategic planning decides overall goals and resource allocation for the long run, above tactical and operational plans." },

    /* ---- Organising ---- */
    { id: "bm-organising-01", sub: "business-management", ch: "organising", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "Grouping similar activities together into departments is called:",
      o: ["Departmentalisation", "Delegation", "Motivation", "Coordination only"], a: 0,
      e: "Organising divides work into units (by function, product or region) so effort is coordinated and responsibility is clear." },

    /* ---- Leadership ---- */
    { id: "bm-leadership-01", sub: "business-management", ch: "leadership", lvl: "any", mode: "theory", diff: "easy", type: "tf",
      q: "A democratic leader encourages participation from team members in decision-making.",
      o: ["True", "False"], a: 0,
      e: "Democratic leaders consult the group and value input, which usually raises morale and commitment." },

    /* ---- Controlling ---- */
    { id: "bm-control-01", sub: "business-management", ch: "control", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "The first step in the controlling function of management is:",
      o: ["Establishing standards of performance", "Measuring actual performance", "Correcting deviations", "Rewarding employees"], a: 0,
      e: "Control begins by setting clear standards, because performance can only be compared against an agreed benchmark." },

    /* ================= MARKETING ================= */
    /* ---- Marketing Mix ---- */
    { id: "mk-mix-01", sub: "marketing", ch: "mix", lvl: "any", mode: "concept", diff: "easy", type: "mcq",
      q: "The 4Ps of the marketing mix are:",
      o: ["Product, Price, Place, Promotion", "People, Process, Profit, Product", "Price, Planning, Publicity, Purchase", "Product, Packaging, Position, Profit"], a: 0,
      e: "McCarthy's 4Ps are the four controllable elements a marketer combines to satisfy a target market." },
    { id: "mk-mix-02", sub: "marketing", ch: "mix", lvl: "any", mode: "theory", diff: "medium", type: "tf",
      q: "For services, the marketing mix is often extended to 7Ps by adding People, Process and Physical evidence.",
      o: ["True", "False"], a: 0,
      e: "Because services are intangible and produced at consumption, Booms and Bitner added these three extra elements." },

    /* ---- Marketing Research ---- */
    { id: "mk-research-01", sub: "marketing", ch: "research", lvl: "any", mode: "concept", diff: "easy", type: "mcq",
      q: "Collecting information about customers, competitors and market trends before launching a product is:",
      o: ["Marketing research", "Financial auditing", "Production planning", "Human resource selection"], a: 0,
      e: "Marketing research gathers and analyses data about the market so decisions are based on evidence, not guesses." },

    /* ---- Digital Marketing ---- */
    { id: "mk-digital-01", sub: "marketing", ch: "digital", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "Marketing that aims to make a website appear in search engine results is:",
      o: ["Search engine marketing / SEO", "Personal selling", "Door-to-door distribution", "Outdoor billboard advertising"], a: 0,
      e: "SEO and SEM improve visibility in search results so potential customers find the business when they search online." },

    /* ---- Consumer Behaviour ---- */
    { id: "mk-behaviour-01", sub: "marketing", ch: "behaviour", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "The first stage of the consumer buying process is:",
      o: ["Recognising a need", "Comparing alternatives", "Paying for the product", "Post-purchase evaluation"], a: 0,
      e: "Buying begins when a consumer feels a gap between an actual and desired state, which triggers the rest of the process." }
  ]);
})(window.QZ);
