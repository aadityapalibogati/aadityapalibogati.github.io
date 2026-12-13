window.QZ = window.QZ || {};
(function (Q) {
  Q.QUESTIONS = (Q.QUESTIONS || []).concat([
    /* ================= ROAD SIGNS ================= */
    /* ---- Regulatory Signs ---- */
    { id: "ds-regulatory-01", sub: "dl-signs", ch: "regulatory", lvl: "any", mode: "concept", diff: "easy", type: "mcq",
      q: "A red octagonal sign on the road means:",
      o: ["Stop", "Give way", "No entry", "Speed limit"], a: 0,
      e: "The octagon shape and red colour is the international Stop sign; drivers must halt completely." },
    { id: "ds-regulatory-02", sub: "dl-signs", ch: "regulatory", lvl: "any", mode: "concept", diff: "easy", type: "mcq",
      q: "A red circle with a horizontal bar across it means:",
      o: ["No entry / prohibited", "Parking allowed", "Compulsory direction", "Pedestrian crossing"], a: 0,
      e: "Red circular signs give prohibitory instructions, and the barred red circle specifically forbids entry." },
    { id: "ds-regulatory-03", sub: "dl-signs", ch: "regulatory", lvl: "any", mode: "theory", diff: "easy", type: "tf",
      q: "Circular signs with a red border give mandatory or prohibitory instructions.",
      o: ["True", "False"], a: 0,
      e: "Regulatory (mandatory/prohibitory) signs are circular, unlike triangular warning signs." },

    /* ---- Warning Signs ---- */
    { id: "ds-warning-01", sub: "dl-signs", ch: "warning", lvl: "any", mode: "concept", diff: "easy", type: "mcq",
      q: "Triangular signs with a red border are usually:",
      o: ["Warning signs", "Information signs", "Direction signs", "Parking signs"], a: 0,
      e: "The triangle is the international shape for warning signs that alert drivers to a hazard ahead." },
    { id: "ds-warning-02", sub: "dl-signs", ch: "warning", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "A triangular sign showing a walking person warns drivers of:",
      o: ["A pedestrian crossing ahead", "A footpath closed", "A speed camera", "A cycle lane"], a: 0,
      e: "The pedestrian warning triangle tells drivers that people may be crossing the road ahead, so they must slow down." },
    { id: "ds-warning-03", sub: "dl-signs", ch: "warning", lvl: "any", mode: "concept", diff: "hard", type: "fill",
      q: "Most warning signs on the road are ______ in shape. (one word)",
      a: "triangular",
      e: "Warning signs use the triangular shape with a red border so they are recognisable even before the symbol is readable." },

    /* ---- Informative Signs ---- */
    { id: "ds-informative-01", sub: "dl-signs", ch: "informative", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "Blue or green rectangular signs with white writing mainly give:",
      o: ["Directions and information", "Warnings of danger", "Speed limits", "Stop instructions"], a: 0,
      e: "Informative signs (direction, distance, place names) are rectangular with blue or green backgrounds for easy reading." },

    /* ---- Road Markings ---- */
    { id: "ds-markings-01", sub: "dl-signs", ch: "markings", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "A broken (dashed) line along the centre of the road means you may:",
      o: ["Cross or overtake when the road ahead is clear", "Never cross the line", "Park beside the line", "Drive on either side at all times"], a: 0,
      e: "A broken line may be crossed when it is safe, whereas a solid line marks a stretch where crossing is not allowed." },
    { id: "ds-markings-02", sub: "dl-signs", ch: "markings", lvl: "any", mode: "concept", diff: "hard", type: "mcq",
      q: "A solid continuous line along the centre of the road indicates that:",
      o: ["Drivers should not cross it except when allowed", "Overtaking is compulsory", "Parking is permitted", "The road is one-way"], a: 0,
      e: "A solid line forbids crossing or overtaking over it; drivers must wait until it becomes broken before passing." },
    { id: "ds-markings-03", sub: "dl-signs", ch: "markings", lvl: "any", mode: "theory", diff: "easy", type: "tf",
      q: "Zebra markings on the road show the place where pedestrians may cross.",
      o: ["True", "False"], a: 0,
      e: "The zebra crossing is reserved for pedestrians, and drivers must give way to people on it." },

    /* ================= TRAFFIC SIGNALS ================= */
    /* ---- Traffic Lights ---- */
    { id: "dsig-lights-01", sub: "dl-signals", ch: "lights", lvl: "any", mode: "concept", diff: "easy", type: "mcq",
      q: "When the traffic light shows a red signal, a driver must:",
      o: ["Stop behind the line and wait", "Slow down but keep moving", "Sound the horn and pass", "Move to the right lane only"], a: 0,
      e: "Red means stop; the vehicle must halt before the stop line and not enter the intersection." },
    { id: "dsig-lights-02", sub: "dl-signals", ch: "lights", lvl: "any", mode: "theory", diff: "easy", type: "tf",
      q: "A steady green light means you may go on if the way ahead is clear.",
      o: ["True", "False"], a: 0,
      e: "Green gives permission to proceed, but the driver must still check that the junction is clear and pedestrians have finished crossing." },
    { id: "dsig-lights-03", sub: "dl-signals", ch: "lights", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "An amber (yellow) light means:",
      o: ["Stop before the line unless it is unsafe to stop", "Speed up before the red comes on", "The road is closed", "Pedestrians may cross"], a: 0,
      e: "Amber warns that red is about to appear; you should stop, unless you are too close to stop safely." },

    /* ---- Hand Signals ---- */
    { id: "dsig-hand-01", sub: "dl-signals", ch: "hand", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "A rider extending the left arm straight out to the side signals a:",
      o: ["Left turn", "Right turn", "Stop", "Overtaking"], a: 0,
      e: "With the arm held horizontally to the left, the rider indicates an intention to turn left." },
    { id: "dsig-hand-02", sub: "dl-signals", ch: "hand", lvl: "any", mode: "concept", diff: "hard", type: "mcq",
      q: "An arm bent upward at the elbow with the forearm vertical signals a:",
      o: ["Right turn", "Left turn", "Slowing down", "U-turn"], a: 0,
      e: "Raising the forearm vertically is the standard hand signal for a right turn, used when the right arm is not visible to others." },

    /* ---- Officer Signals ---- */
    { id: "dsig-officer-01", sub: "dl-signals", ch: "officer", lvl: "any", mode: "concept", diff: "easy", type: "mcq",
      q: "A traffic officer facing you raises a hand with the palm forward. This means:",
      o: ["Stop", "Go ahead", "Turn right", "Reverse"], a: 0,
      e: "An officer's raised palm is a stop signal, and manual signals from an officer override traffic lights." },

    /* ================= TRAFFIC RULES AND REGULATIONS ================= */
    /* ---- General Traffic Rules ---- */
    { id: "dr-general-01", sub: "dl-rules", ch: "general", lvl: "any", mode: "concept", diff: "easy", type: "mcq",
      q: "In Nepal, vehicles are driven on which side of the road?",
      o: ["Left side", "Right side", "Middle of the road", "Either side"], a: 0,
      e: "Nepal follows left-hand traffic, so vehicles keep to the left and the driver sits on the right side of the car." },
    { id: "dr-general-02", sub: "dl-rules", ch: "general", lvl: "any", mode: "theory", diff: "easy", type: "tf",
      q: "The driver and the front-seat passenger must wear seat belts while the vehicle is moving.",
      o: ["True", "False"], a: 0,
      e: "Seat belts are the primary safety restraint and must be worn by occupants whenever the vehicle is in motion." },

    /* ---- Overtaking & Lane Discipline ---- */
    { id: "dr-overtaking-01", sub: "dl-rules", ch: "overtaking", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "In left-hand traffic, a driver normally overtakes from the:",
      o: ["Right side", "Left side", "Middle of the road", "Behind while sounding the horn"], a: 0,
      e: "Since vehicles keep left, the overtaking lane is on the right, and passing on the left (undertaking) is unsafe." },
    { id: "dr-overtaking-02", sub: "dl-rules", ch: "overtaking", lvl: "any", mode: "theory", diff: "medium", type: "tf",
      q: "You should not overtake when approaching a corner, junction or zebra crossing.",
      o: ["True", "False"], a: 0,
      e: "At such places visibility is limited and other road users may appear suddenly, so overtaking there is dangerous." },

    /* ---- Parking Rules ---- */
    { id: "dr-parking-01", sub: "dl-rules", ch: "parking", lvl: "any", mode: "concept", diff: "easy", type: "mcq",
      q: "Where must you NOT park?",
      o: ["On a zebra crossing", "In a marked parking bay", "On your own private premises", "In a bay provided for parking"], a: 0,
      e: "Parking on a zebra crossing blocks pedestrians' safe crossing and is prohibited." },
    { id: "dr-parking-02", sub: "dl-rules", ch: "parking", lvl: "any", mode: "theory", diff: "medium", type: "mcq",
      q: "Why is parking on the footpath (pavement) considered wrong?",
      o: ["It obstructs pedestrians, including children and people with disabilities", "It damages the car's tyres", "It wastes fuel", "It makes the road narrower for other cars only"], a: 0,
      e: "Footpaths are for people on foot; vehicles parked there force pedestrians onto the carriageway and endanger them." },

    /* ---- Documents & Licensing ---- */
    { id: "dr-documents-01", sub: "dl-rules", ch: "documents", lvl: "any", mode: "concept", diff: "easy", type: "mcq",
      q: "Which document must a person carry to drive a vehicle legally?",
      o: ["A valid driving licence", "A library card", "A school report card", "A land ownership certificate"], a: 0,
      e: "Driving without a valid licence is an offence; the licence proves the driver is authorised and tested." },
    { id: "dr-documents-02", sub: "dl-rules", ch: "documents", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "An insurance certificate for a vehicle shows that:",
      o: ["The vehicle is covered against loss or damage as stated in the policy", "The vehicle has passed a beauty contest", "The driver has no demerit points", "The road tax has been paid"], a: 0,
      e: "The insurance certificate proves that a valid policy exists covering the stated risks, including third-party liability." },
    { id: "dr-documents-03", sub: "dl-rules", ch: "documents", lvl: "any", mode: "theory", diff: "easy", type: "tf",
      q: "A vehicle driven by a learner must display an 'L' sign.",
      o: ["True", "False"], a: 0,
      e: "The 'L' plate warns other road users that the driver is still learning and needs extra space and patience." },

    /* ================= VEHICLE KNOWLEDGE ================= */
    /* ---- Vehicle Controls ---- */
    { id: "dv-controls-01", sub: "dl-vehicle", ch: "controls", lvl: "any", mode: "concept", diff: "easy", type: "fill",
      q: "In a manual vehicle, the leftmost pedal is the ______.",
      a: "clutch",
      e: "The clutch (left pedal) engages and disengages the engine from the gearbox, allowing gear changes." },
    { id: "dv-controls-02", sub: "dl-vehicle", ch: "controls", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "What is the handbrake (parking brake) mainly used for?",
      o: ["Keeping the vehicle stationary when parked", "Slowing the vehicle at high speed", "Changing gears", "Turning the wheels"], a: 0,
      e: "The handbrake mechanically holds the brakes so the car does not roll when parked or stopped on a slope." },

    /* ---- Important Parts ---- */
    { id: "dv-parts-01", sub: "dl-vehicle", ch: "parts", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "Which part keeps the engine from overheating?",
      o: ["Radiator", "Silencer", "Alternator", "Clutch plate"], a: 0,
      e: "The radiator circulates coolant to remove heat from the engine and keep it within a safe temperature." },
    { id: "dv-parts-02", sub: "dl-vehicle", ch: "parts", lvl: "any", mode: "concept", diff: "hard", type: "mcq",
      q: "The part that filters the air before it enters the engine is the:",
      o: ["Air filter", "Fuel filter", "Oil filter", "Cabin lamp"], a: 0,
      e: "The air filter stops dust and debris from entering the engine, preventing wear and poor combustion." },

    /* ---- Maintenance ---- */
    { id: "dv-maintenance-01", sub: "dl-vehicle", ch: "maintenance", lvl: "any", mode: "theory", diff: "easy", type: "tf",
      q: "Checking tyre pressure regularly helps save fuel and improves safety.",
      o: ["True", "False"], a: 0,
      e: "Under-inflated tyres increase rolling resistance (using more fuel) and overheat, raising the risk of a blowout." },

    /* ---- Two-Wheeler Basics ---- */
    { id: "dv-twowheel-01", sub: "dl-vehicle", ch: "twowheel", lvl: "any", mode: "concept", diff: "easy", type: "mcq",
      q: "How should a rider wear a helmet?",
      o: ["Fastened securely with a snug fit", "Carried in one hand", "Only at high speeds", "Resting on the head without the strap"], a: 0,
      e: "A helmet only protects when it fits properly and is strapped, so it cannot fall off during an impact." },

    /* ================= ROAD SAFETY ================= */
    /* ---- Seatbelt & Helmet ---- */
    { id: "dsafe-protection-01", sub: "dl-safety", ch: "protection", lvl: "any", mode: "concept", diff: "easy", type: "mcq",
      q: "The main purpose of a seat belt is to:",
      o: ["Restrain the occupant and prevent ejection in a crash", "Make the car look attractive", "Help the driver steer faster", "Keep the doors closed"], a: 0,
      e: "In a collision a seat belt holds the body in place, greatly reducing the risk of being thrown forward or out of the vehicle." },
    { id: "dsafe-protection-02", sub: "dl-safety", ch: "protection", lvl: "any", mode: "theory", diff: "medium", type: "tf",
      q: "An airbag replaces the need for wearing a seat belt.",
      o: ["True", "False"], a: 1,
      e: "Airbags are supplementary restraints; without a seat belt an occupant can slide under or be thrown past the airbag." },

    /* ---- Alcohol & Fatigue ---- */
    { id: "dsafe-alcohol-01", sub: "dl-safety", ch: "alcohol", lvl: "any", mode: "theory", diff: "medium", type: "mcq",
      q: "Alcohol mainly impairs a driver's:",
      o: ["Judgement and reaction time", "Eyesight only", "Hearing only", "Ability to steer only"], a: 0,
      e: "Alcohol slows the central nervous system, so drivers judge risk poorly and react more slowly to hazards." },

    /* ---- Weather & Night Driving ---- */
    { id: "dsafe-weather-01", sub: "dl-safety", ch: "weather", lvl: "any", mode: "theory", diff: "medium", type: "mcq",
      q: "During heavy rain a driver should:",
      o: ["Reduce speed and increase the gap behind the vehicle ahead", "Speed up to avoid aquaplaning", "Use hazard lights continuously while moving fast", "Drive in the middle of the road"], a: 0,
      e: "Wet roads reduce grip and stopping distance, so slower speed and a larger following gap keep the vehicle controllable." },
    { id: "dsafe-weather-02", sub: "dl-safety", ch: "weather", lvl: "any", mode: "theory", diff: "hard", type: "mcq",
      q: "When driving in fog, you should use:",
      o: ["Dipped (low) headlights and drive slowly", "High-beam headlights to see further", "Hazard lights instead of headlights", "No lights at all"], a: 0,
      e: "High beams reflect off fog and dazzle the driver, so low beams and reduced speed give better, safer visibility." },

    /* ---- Emergency Handling ---- */
    { id: "dsafe-emergency-01", sub: "dl-safety", ch: "emergency", lvl: "any", mode: "theory", diff: "hard", type: "mcq",
      q: "If your vehicle begins to skid, the first thing to do is:",
      o: ["Ease off the accelerator and steer gently in the direction you want to go", "Brake hard and firmly", "Turn the steering wheel sharply the other way", "Jump out of the vehicle"], a: 0,
      e: "Hard braking deepens a skid; steering smoothly towards the intended path and reducing power helps the tyres regain grip." },

    /* ================= DRIVING RULES ================= */
    /* ---- Driving Side & Speed ---- */
    { id: "dd-side-01", sub: "dl-driving", ch: "side", lvl: "any", mode: "concept", diff: "easy", type: "fill",
      q: "In Nepal, vehicles keep to the ______ side of the road. (one word)",
      a: "left",
      e: "Nepal follows the left-hand traffic system, so vehicles drive and keep to the left." },
    { id: "dd-side-02", sub: "dl-driving", ch: "side", lvl: "any", mode: "theory", diff: "easy", type: "tf",
      q: "A driver should use indicators before turning or changing lanes.",
      o: ["True", "False"], a: 0,
      e: "Early signalling gives other road users time to anticipate the move and avoid a collision." },

    /* ---- Junctions & Right of Way ---- */
    { id: "dd-junctions-01", sub: "dl-driving", ch: "junctions", lvl: "any", mode: "theory", diff: "medium", type: "mcq",
      q: "At a roundabout, a driver must:",
      o: ["Give way to traffic already on the roundabout", "Enter at full speed", "Stop in the middle of the roundabout", "Ignore other vehicles"], a: 0,
      e: "Vehicles circulating on the roundabout have priority; you enter only when there is a safe gap." },
    { id: "dd-junctions-02", sub: "dl-driving", ch: "junctions", lvl: "any", mode: "theory", diff: "hard", type: "mcq",
      q: "You want to turn right at a junction while a vehicle coming from the opposite side is going straight. Who has the right of way?",
      o: ["The vehicle going straight", "You, because you signalled first", "The larger vehicle", "Whichever vehicle is faster"], a: 0,
      e: "Straight-ahead traffic has priority over turning traffic, so you must wait for oncoming vehicles to pass." },

    /* ---- Overtaking ---- */
    { id: "dd-overtaking-01", sub: "dl-driving", ch: "overtaking", lvl: "any", mode: "theory", diff: "medium", type: "mcq",
      q: "Before overtaking another vehicle you should:",
      o: ["Check mirrors and the blind spot, signal, and make sure the road ahead is clear", "Sound the horn continuously", "Overtake from the left without looking", "Close the gap quickly"], a: 0,
      e: "Observation plus signalling ensures the manoeuvre is safe for everyone; blind spots often hide a vehicle from mirror view." },

    /* ---- Night Driving ---- */
    { id: "dd-night-01", sub: "dl-driving", ch: "night", lvl: "any", mode: "theory", diff: "medium", type: "mcq",
      q: "When meeting oncoming traffic at night you should:",
      o: ["Switch to dipped (low) beam", "Keep high beam on", "Switch off all lights", "Flash the horn instead of lights"], a: 0,
      e: "Dipped headlights illuminate the road without dazzling the other driver, preventing temporary blindness." },

    /* ================= WRITTEN LICENSE EXAMINATION ================= */
    /* ---- Model Set 1 ---- */
    { id: "dw-set1-01", sub: "dl-written", ch: "set1", lvl: "any", mode: "concept", diff: "easy", type: "mcq",
      q: "A vehicle with a yellow number plate is a:",
      o: ["Public transport vehicle", "Private two-wheeler", "Military vehicle", "Foreign diplomatic car"], a: 0,
      e: "In Nepal yellow plates mark public transport vehicles (buses, taxis, tempos) that carry passengers for hire." },
    { id: "dw-set1-02", sub: "dl-written", ch: "set1", lvl: "any", mode: "concept", diff: "medium", type: "mcq",
      q: "The 'L' sign displayed on a vehicle indicates that the driver:",
      o: ["Is a learner", "Is a driving instructor", "Has a professional licence", "Is a tourist"], a: 0,
      e: "The L plate identifies a learner vehicle so other road users can anticipate cautious, unpredictable driving." },
    { id: "dw-set1-03", sub: "dl-written", ch: "set1", lvl: "any", mode: "theory", diff: "easy", type: "tf",
      q: "An 'L' sign should be displayed on both the front and the rear of a learner vehicle.",
      o: ["True", "False"], a: 0,
      e: "Showing the sign at both ends makes the learner status visible to oncoming traffic as well as following traffic." },

    /* ---- Model Set 2 ---- */
    { id: "dw-set2-01", sub: "dl-written", ch: "set2", lvl: "any", mode: "concept", diff: "easy", type: "mcq",
      q: "The zebra crossing on the road is meant for:",
      o: ["Pedestrians", "Cyclists only", "Parked vehicles", "Emergency vehicles only"], a: 0,
      e: "A zebra crossing is the designated place for pedestrians to cross, and drivers must yield to them there." },
    { id: "dw-set2-02", sub: "dl-written", ch: "set2", lvl: "any", mode: "theory", diff: "medium", type: "mcq",
      q: "A horn should be used:",
      o: ["Only to warn others of danger", "To greet friends on the road", "Whenever the road is empty", "To ask pedestrians to hurry"], a: 0,
      e: "The horn is a warning device; unnecessary honking causes noise pollution and startles other road users." },
    { id: "dw-set2-03", sub: "dl-written", ch: "set2", lvl: "any", mode: "concept", diff: "easy", type: "fill",
      q: "Vehicles in Nepal are driven on the ______ side of the road. (one word)",
      a: "left",
      e: "Nepal uses the left-hand traffic system, so all vehicles keep to the left." },

    /* ================= MOCK DRIVING LICENSE TEST ================= */
    /* ---- Mock Test 1 ---- */
    { id: "dm-mock1-01", sub: "dl-mock", ch: "mock1", lvl: "any", mode: "concept", diff: "easy", type: "mcq",
      q: "You approach a red traffic light. You must:",
      o: ["Stop behind the stop line", "Move forward slowly", "Overtake the vehicle ahead", "Horn until the light changes"], a: 0,
      e: "Red requires a complete stop before the line; entering the junction is an offence." },
    { id: "dm-mock1-02", sub: "dl-mock", ch: "mock1", lvl: "any", mode: "theory", diff: "medium", type: "mcq",
      q: "Overloading a vehicle is dangerous mainly because it:",
      o: ["Increases stopping distance and reduces stability", "Makes the vehicle look different", "Uses less fuel", "Improves grip"], a: 0,
      e: "Extra weight lengthens braking distance and raises the centre of gravity, making skids and rollovers more likely." },
    { id: "dm-mock1-03", sub: "dl-mock", ch: "mock1", lvl: "any", mode: "theory", diff: "easy", type: "tf",
      q: "Both the rider and the pillion passenger of a two-wheeler should wear helmets.",
      o: ["True", "False"], a: 0,
      e: "Head injuries can affect any passenger, so helmets protect everyone on the motorcycle or scooter." },

    /* ---- Mock Test 2 ---- */
    { id: "dm-mock2-01", sub: "dl-mock", ch: "mock2", lvl: "any", mode: "theory", diff: "easy", type: "mcq",
      q: "Seat belts should be worn by:",
      o: ["The driver and every passenger", "Only the driver", "Only children", "Only the front passenger"], a: 0,
      e: "Every occupant is thrown forward in a crash, so each one needs the restraint of a seat belt." },
    { id: "dm-mock2-02", sub: "dl-mock", ch: "mock2", lvl: "any", mode: "concept", diff: "medium", type: "fill",
      q: "The Stop sign is ______ in shape. (one word)",
      a: "octagonal",
      e: "The red octagon is used worldwide for Stop so the sign can be recognised even from behind or in snow." },
    { id: "dm-mock2-03", sub: "dl-mock", ch: "mock2", lvl: "any", mode: "theory", diff: "medium", type: "mcq",
      q: "Defensive driving means:",
      o: ["Anticipating hazards and being ready to react safely", "Driving as fast as possible", "Challenging other drivers to a race", "Ignoring mirrors"], a: 0,
      e: "A defensive driver watches ahead, keeps a safe gap and plans an escape route for other people's mistakes." }
  ]);
})(window.QZ);
