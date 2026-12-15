import type { CbtQuestion } from '../types'

export const ASO322_QUESTIONS: CbtQuestion[] = [
  {
    "id": "aso322-q1",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Graded Assessment] What are the six classic flight instruments arranged in the standardized \"Basic Six-Pack (T-Scan)\" layout on traditional analog aircraft panels?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Fuel Gauge, Oil Pressure, Tachometer, Voltmeter, Cabin Heater, and Landing Gear Indicator"
      },
      {
        "id": "B",
        "text": "Airspeed Indicator (ASI), Attitude Indicator (Artificial Horizon), Altimeter, Turn Coordinator, Heading Indicator (Directional Gyro), and Vertical Speed Indicator (VSI)"
      },
      {
        "id": "C",
        "text": "Weather Radar, TCAS, Transponder, ADF, DME, and ILS"
      },
      {
        "id": "D",
        "text": "Cockpit Voice Recorder, Flight Data Recorder, ELT, APU, GPU, and Ram Air Turbine"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Airspeed Indicator (ASI), Attitude Indicator (Artificial Horizon), Altimeter, Turn Coordinator, Heading Indicator (Directional Gyro), and Vertical Speed Indicator (VSI)).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q2",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Graded Assessment] Which three primary flight instruments operate exclusively on the \"Pitot- Static Pressure System\"?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Attitude Indicator, Heading Indicator, and Turn Coordinator"
      },
      {
        "id": "B",
        "text": "Airspeed Indicator (ASI), Barometric Altimeter, and Vertical Speed Indicator (VSI)"
      },
      {
        "id": "C",
        "text": "Magnetic Compass, Outside Air Temperature Gauge, and Clock"
      },
      {
        "id": "D",
        "text": "VOR Receiver, GPS Navigator, and Radio Altimeter"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Airspeed Indicator (ASI), Barometric Altimeter, and Vertical Speed Indicator (VSI)).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q3",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "How does an Airspeed Indicator (ASI) physically compute Indicated Airspeed (IAS) using Pitot and Static pressure ports?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "By measuring static ambient pressure alone"
      },
      {
        "id": "B",
        "text": "By measuring Dynamic Pressure (q = Total Ram Pitot Pressure − Ambient Static Pressure) inside an aneroid diaphragm capsule"
      },
      {
        "id": "C",
        "text": "By counting propeller revolutions per minute"
      },
      {
        "id": "D",
        "text": "By bouncing radar waves off the ground"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (By measuring Dynamic Pressure (q = Total Ram Pitot Pressure − Ambient Static Pressure) inside an aneroid diaphragm capsule).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q4",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Graded Assessment] What hazardous instrument errors occur if the aircraft's Pitot tube AND its drain hole become completely blocked by ice while the static port remains clear?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "The Airspeed Indicator freezes permanently at zero"
      },
      {
        "id": "B",
        "text": "Trapped air inside the pitot system causes the Airspeed Indicator to act like an Altimeter—falsely reading HIGHER airspeed as the aircraft climbs and LOWER airspeed as it descends"
      },
      {
        "id": "C",
        "text": "The Attitude Indicator tumbles upside down"
      },
      {
        "id": "D",
        "text": "The Magnetic Compass spins rapidly"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Trapped air inside the pitot system causes the Airspeed Indicator to act like an Altimeter—falsely reading HIGHER airspeed as the aircraft climbs and LOWER airspeed as it descends).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q5",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "Why do modern transport aircraft replace individual pneumatic Pitot-Static gauges with an \"Air Data Computer (ADC)\" and \"ADIRU\" (Air Data Inertial Reference Unit)?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "To eliminate the need for pitot tubes on the fuselage"
      },
      {
        "id": "B",
        "text": "To digitally compute calibrated airspeed, true airspeed, Mach number, barometric altitude, vertical speed, and static air temperature while correcting for compressibility and position errors, feeding EFIS displays and flight control computers"
      },
      {
        "id": "C",
        "text": "To control cabin passenger entertainment screens"
      },
      {
        "id": "D",
        "text": "To compress black-box audio recordings"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (To digitally compute calibrated airspeed, true airspeed, Mach number, barometric altitude, vertical speed, and static air temperature while correcting for compressibility and position errors, feeding EFIS displays and flight control computers).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q6",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "Which two classic gyroscopic properties—Rigidity in Space and Precession—govern traditional mechanical Attitude Indicators and Heading Indicators?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Rigidity in space keeps a spinning rotor's axis fixed relative to inertial space as the aircraft pitches/rolls around it; Precession is the 90°-shifted gyroscopic response to an applied torque"
      },
      {
        "id": "B",
        "text": "Buoyancy and Capillary Action"
      },
      {
        "id": "C",
        "text": "Magnetic Attraction and Electrostatic Repulsion"
      },
      {
        "id": "D",
        "text": "Doppler Shift and Rayleigh Scattering"
      }
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Correct answer: A (Rigidity in space keeps a spinning rotor's axis fixed relative to inertial space as the aircraft pitches/rolls around it; Precession is the 90°-shifted gyroscopic response to an applied torque).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q7",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Graded Assessment] How do modern solid-state \"AHRS\" (Attitude and Heading Reference Systems) and \"IRS\" (Inertial Reference Systems) eliminate mechanical spinning gyroscopes?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "By using liquid mercury spirit levels"
      },
      {
        "id": "B",
        "text": "By using Ring Laser Gyroscopes (RLGs), Fiber-Optic Gyroscopes (FOGs) utilizing the Sagnac optical interference effect, or MEMS accelerometers/gyros paired with 3-axis magnetometers"
      },
      {
        "id": "C",
        "text": "By relying solely on ground radar stations"
      },
      {
        "id": "D",
        "text": "By measuring wingtip flex with strain gauges"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (By using Ring Laser Gyroscopes (RLGs), Fiber-Optic Gyroscopes (FOGs) utilizing the Sagnac optical interference effect, or MEMS accelerometers/gyros paired with 3-axis magnetometers).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q8",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is a \"Glass Cockpit\" and what are its two primary multi-function liquid crystal display units?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "A cockpit built entirely from transparent glass floors"
      },
      {
        "id": "B",
        "text": "An integrated digital flight deck replacing electro-mechanical analog dials with high-resolution electronic displays—primarily the Primary Flight Display (PFD) and Navigation Display (ND) alongside Engine-Indicating and Crew-Alerting Systems (EICAS/ECAM)"
      },
      {
        "id": "C",
        "text": "A cockpit with no flight instruments at all"
      },
      {
        "id": "D",
        "text": "A single monochrome CRT radar screen"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (An integrated digital flight deck replacing electro-mechanical analog dials with high-resolution electronic displays—primarily the Primary Flight Display (PFD) and Navigation Display (ND) alongside Engine-Indicating and Crew-Alerting Systems (EICAS/ECAM)).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q9",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Graded Assessment] On a standard modern \"Primary Flight Display (PFD)\", where are the Airspeed Tape, Altitude Tape, Attitude Sphere, and Heading Indicator positioned?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Airspeed on the right, Altitude on the left, Heading at the top"
      },
      {
        "id": "B",
        "text": "Attitude Indicator in the center, vertical Airspeed Tape on the left, vertical Altitude Tape (with VSI) on the right, and Heading Arc/Compass Rose at the bottom—preserving the classic T-scan ergonomics"
      },
      {
        "id": "C",
        "text": "All tapes stacked horizontally at the bottom"
      },
      {
        "id": "D",
        "text": "Randomly arranged per pilot preference"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Attitude Indicator in the center, vertical Airspeed Tape on the left, vertical Altitude Tape (with VSI) on the right, and Heading Arc/Compass Rose at the bottom—preserving the classic T-scan ergonomics).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q10",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is the function of the \"Flight Director (FD)\" command bars (magenta crosshairs or V-bars) displayed on the Primary Flight Display?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Showing the exact position of nearby enemy fighter jets"
      },
      {
        "id": "B",
        "text": "Displaying computed pitch and roll steering commands calculated by the Flight Management/Autopilot computer so the pilot (or autopilot) can smoothly intercept and track desired headings, altitudes, or ILS glidepaths"
      },
      {
        "id": "C",
        "text": "Indicating the aircraft's fuel center of gravity"
      },
      {
        "id": "D",
        "text": "Measuring cabin oxygen pressure"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Displaying computed pitch and roll steering commands calculated by the Flight Management/Autopilot computer so the pilot (or autopilot) can smoothly intercept and track desired headings, altitudes, or ILS glidepaths).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q11",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is the \"Flight Mode Annunciator (FMA)\" at the very top of the Primary Flight Display, and why is calling out FMA changes mandatory in airline Crew Resource Management?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "It displays the airline's stock ticker symbol"
      },
      {
        "id": "B",
        "text": "It displays the currently armed and active Autothrottle, Lateral (Roll), and Vertical (Pitch) automation modes—preventing \"automation surprise\" by confirming what the autopilot is actually doing"
      },
      {
        "id": "C",
        "text": "It lists passenger meal choices"
      },
      {
        "id": "D",
        "text": "It shows airport baggage carousel numbers"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (It displays the currently armed and active Autothrottle, Lateral (Roll), and Vertical (Pitch) automation modes—preventing \"automation surprise\" by confirming what the autopilot is actually doing).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q12",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Graded Assessment] What is the difference between \"EICAS\" (Boeing / Embraer) and \"ECAM\" (Airbus) on central cockpit displays?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "EICAS (Engine-Indicating and Crew-Alerting System) displays engine parameters and color-coded system alerts, while Airbus's ECAM (Electronic Centralized Aircraft Monitor) additionally displays automated electronic emergency checklists and dynamic system synoptic diagrams"
      },
      {
        "id": "B",
        "text": "EICAS controls landing gear while ECAM controls passenger Wi-Fi"
      },
      {
        "id": "C",
        "text": "Both systems are used exclusively on single-engine piston trainers"
      },
      {
        "id": "D",
        "text": "ECAM displays only outside weather radar"
      }
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Correct answer: A (EICAS (Engine-Indicating and Crew-Alerting System) displays engine parameters and color-coded system alerts, while Airbus's ECAM (Electronic Centralized Aircraft Monitor) additionally displays automated electronic emergency checklists and dynamic system synoptic diagrams).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q13",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "Under standard aviation human-factors color coding (FAA/EASA Part 25), what do Red, Amber/Yellow, and Green/Cyan signify on cockpit displays?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Red = Normal operation; Green = Immediate crash danger; Amber = Entertainment"
      },
      {
        "id": "B",
        "text": "Red = Warning (immediate corrective action required); Amber/Yellow = Caution (timely crew awareness/action needed); Green/Cyan = Normal operating status or advisory"
      },
      {
        "id": "C",
        "text": "Amber = Autopilot engaged; Red = Fuel full; Green = Engine fire"
      },
      {
        "id": "D",
        "text": "Colors are chosen purely for aesthetic decoration"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Red = Warning (immediate corrective action required); Amber/Yellow = Caution (timely crew awareness/action needed); Green/Cyan = Normal operating status or advisory).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q14",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is the \"Quiet Dark Cockpit Philosophy\" applied in modern commercial airliner flight decks?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Turning off all cockpit screens at night to save battery"
      },
      {
        "id": "B",
        "text": "Under normal operating conditions, all overhead pushbuttons remain unlit (dark) and no audio chimes sound; lights illuminate and chimes trigger ONLY when a system malfunctions or requires abnormal crew intervention"
      },
      {
        "id": "C",
        "text": "Forbidding pilots from speaking during cruise"
      },
      {
        "id": "D",
        "text": "Painting all cockpit walls matte black"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Under normal operating conditions, all overhead pushbuttons remain unlit (dark) and no audio chimes sound; lights illuminate and chimes trigger ONLY when a system malfunctions or requires abnormal crew intervention).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q15",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Graded Assessment] What is a \"Head-Up Display (HUD)\" in commercial and military cockpits?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "A smartphone app mounted on the yoke"
      },
      {
        "id": "B",
        "text": "A transparent optical combiner glass positioned in the pilot's forward line of sight that projects collimated (focused at infinity) flight symbology—flight path vector, airspeed, altitude, and runway guidance—allowing \"eyes-out\" flying during low-visibility approaches"
      },
      {
        "id": "C",
        "text": "A rear-view mirror mounted above the windshield"
      },
      {
        "id": "D",
        "text": "A virtual reality headset blocking outside view"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (A transparent optical combiner glass positioned in the pilot's forward line of sight that projects collimated (focused at infinity) flight symbology—flight path vector, airspeed, altitude, and runway guidance—allowing \"eyes-out\" flying during low-visibility approaches).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q16",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "On a Head-Up Display (HUD), what does the \"Flight Path Vector (FPV / Velocity Vector)\" symbol show the pilot?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Where the aircraft nose is pointing"
      },
      {
        "id": "B",
        "text": "The exact 3D trajectory point toward which the aircraft is actually moving through space (accounting for angle of attack and crosswind drift), enabling pinpoint touchdown aiming on the runway"
      },
      {
        "id": "C",
        "text": "The direction of the nearest airport lounge"
      },
      {
        "id": "D",
        "text": "The position of the sun"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (The exact 3D trajectory point toward which the aircraft is actually moving through space (accounting for angle of attack and crosswind drift), enabling pinpoint touchdown aiming on the runway).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q17",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "How do \"Synthetic Vision Systems (SVS)\" and \"Enhanced Flight Vision Systems (EFVS)\" eliminate Controlled Flight Into Terrain (CFIT) in zero-visibility fog or night?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "SVS renders a real-time 3D computer-generated terrain/runway database driven by GPS/IRS on the PFD/HUD, while EFVS overlays live forward-looking infrared (FLIR) / millimeter-wave sensor imagery onto the HUD to see real runway lights through fog"
      },
      {
        "id": "B",
        "text": "Both systems use giant halogen spotlights"
      },
      {
        "id": "C",
        "text": "SVS relies on ground radar controllers shouting directions"
      },
      {
        "id": "D",
        "text": "EFVS works only in clear daytime weather"
      }
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Correct answer: A (SVS renders a real-time 3D computer-generated terrain/runway database driven by GPS/IRS on the PFD/HUD, while EFVS overlays live forward-looking infrared (FLIR) / millimeter-wave sensor imagery onto the HUD to see real runway lights through fog).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q18",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Graded Assessment] What is the core function of the \"Flight Management System (FMS)\" and \"MCDU\" (Multipurpose Control and Display Unit)?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Controlling cabin seat reclines"
      },
      {
        "id": "B",
        "text": "Automating 4D navigation (lateral LNAV route, vertical VNAV climb/cruise/descent profile, and arrival time), fuel/performance optimization (Cost Index), and radio tuning using a global AIRAC navigation database"
      },
      {
        "id": "C",
        "text": "Operating passenger oxygen masks"
      },
      {
        "id": "D",
        "text": "De-icing the aircraft wings"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Automating 4D navigation (lateral LNAV route, vertical VNAV climb/cruise/descent profile, and arrival time), fuel/performance optimization (Cost Index), and radio tuning using a global AIRAC navigation database).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q19",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"Cost Index (CI)\" entered into the Flight Management System before every airline flight?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "The retail price of passenger tickets"
      },
      {
        "id": "B",
        "text": "The ratio of time-related operating costs (crew, maintenance) to fuel cost (CI = Cost of Time / Cost of Fuel), allowing the FMS to compute the most economical ECON cruise speed and climb/descent profile"
      },
      {
        "id": "C",
        "text": "The airport landing fee in dollars"
      },
      {
        "id": "D",
        "text": "The insurance value of cargo"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (The ratio of time-related operating costs (crew, maintenance) to fuel cost (CI = Cost of Time / Cost of Fuel), allowing the FMS to compute the most economical ECON cruise speed and climb/descent profile).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q20",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "How often is the FMS global navigation database updated under the international \"AIRAC\" (Aeronautical Information Regulation and Control) cycle?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Every 28 days"
      },
      {
        "id": "B",
        "text": "Once every 5 years"
      },
      {
        "id": "C",
        "text": "Every 24 hours"
      },
      {
        "id": "D",
        "text": "Once every 6 months"
      }
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Correct answer: A (Every 28 days).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q21",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Graded Assessment] How does an \"Instrument Landing System (ILS)\" guide an aircraft precisely onto a runway centerline and descent angle in low visibility?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Using GPS satellites exclusively"
      },
      {
        "id": "B",
        "text": "Using two ground-based VHF/UHF radio beams: the Localizer (providing lateral horizontal centerline alignment) and the Glideslope (providing vertical ~3° descent angle guidance), supplemented by marker beacons or DME"
      },
      {
        "id": "C",
        "text": "Using infrared lasers from the control tower"
      },
      {
        "id": "D",
        "text": "Using underwater sonar buoys"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Using two ground-based VHF/UHF radio beams: the Localizer (providing lateral horizontal centerline alignment) and the Glideslope (providing vertical ~3° descent angle guidance), supplemented by marker beacons or DME).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q22",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What distinguishes a \"CAT IIIb / CAT IIIc Autoland\" ILS capability from a standard \"CAT I\" ILS approach?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "CAT I requires at least 200 ft Decision Height and 550 m Runway Visual Range (RVR), whereas CAT IIIb permits automated coupled autopilot landing and rollout down to <50 ft Decision Height (or 0 ft) and RVR as low as 50–75 meters in dense fog"
      },
      {
        "id": "B",
        "text": "CAT IIIb is flown purely visually without instruments"
      },
      {
        "id": "C",
        "text": "CAT I is used only by helicopters"
      },
      {
        "id": "D",
        "text": "CAT IIIb disables the autothrottle"
      }
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Correct answer: A (CAT I requires at least 200 ft Decision Height and 550 m Runway Visual Range (RVR), whereas CAT IIIb permits automated coupled autopilot landing and rollout down to <50 ft Decision Height (or 0 ft) and RVR as low as 50–75 meters in dense fog).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q23",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"PBN\" (Performance-Based Navigation), encompassing \"RNAV\" and \"RNP\" (Required Navigation Performance)?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Navigating strictly by looking out the window at highways"
      },
      {
        "id": "B",
        "text": "Area navigation using onboard multi-sensor FMS (GNSS, DME/DME, IRS) to fly direct curved paths independent of ground beacons—where RNP additionally requires onboard real-time navigation accuracy monitoring and alerting (e.g., RNP AR 0.1 for curved mountain approaches)"
      },
      {
        "id": "C",
        "text": "Using paper road maps in the cockpit"
      },
      {
        "id": "D",
        "text": "Navigating by celestial stars"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Area navigation using onboard multi-sensor FMS (GNSS, DME/DME, IRS) to fly direct curved paths independent of ground beacons—where RNP additionally requires onboard real-time navigation accuracy monitoring and alerting (e.g., RNP AR 0.1 for curved mountain approaches)).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q24",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Graded Assessment] How does \"SBAS\" (Satellite-Based Augmentation System, such as WAAS in the US, EGNOS in Europe, and GAGAN in India) enable precision LPV approaches without ground ILS antennas?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "By installing lasers on every runway"
      },
      {
        "id": "B",
        "text": "Ground reference stations measure GPS atmospheric/clock errors and broadcast real-time differential integrity and correction messages via geostationary satellites, achieving ~1-meter vertical and lateral accuracy"
      },
      {
        "id": "C",
        "text": "By lowering aircraft cruising altitude to 500 feet"
      },
      {
        "id": "D",
        "text": "By replacing GPS with cellular 4G"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Ground reference stations measure GPS atmospheric/clock errors and broadcast real-time differential integrity and correction messages via geostationary satellites, achieving ~1-meter vertical and lateral accuracy).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q25",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"TCAS II\" (Traffic Alert and Collision Avoidance System / ACAS II) and how does it prevent mid-air collisions independently of ground Air Traffic Control?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "It uses ground weather radar towers"
      },
      {
        "id": "B",
        "text": "It interrogates Mode-S transponders of nearby aircraft to compute closure rates, issuing a \"Traffic Advisory (TA)\" (~35–48 sec before closest approach) and coordinated vertical \"Resolution Advisory (RA — e.g., Climb / Descend)\" (~20–35 sec out) with complementary opposite commands sent to both cockpits"
      },
      {
        "id": "C",
        "text": "It steers aircraft horizontally left or right automatically"
      },
      {
        "id": "D",
        "text": "It jams nearby aircraft radios"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (It interrogates Mode-S transponders of nearby aircraft to compute closure rates, issuing a \"Traffic Advisory (TA)\" (~35–48 sec before closest approach) and coordinated vertical \"Resolution Advisory (RA — e.g., Climb / Descend)\" (~20–35 sec out) with complementary opposite commands sent to both cockpits).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q26",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "If Air Traffic Control instructs a pilot to \"Descend\" at the exact same moment TCAS II issues a \"Climb, Climb\" Resolution Advisory (RA), what is the mandatory pilot action?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Follow ATC's verbal instruction and ignore TCAS"
      },
      {
        "id": "B",
        "text": "Immediately follow the TCAS Resolution Advisory (\"Climb\") smoothly and promptly, and notify ATC once clear of conflict—because TCAS coordinates directly with the intruder aircraft's transponder"
      },
      {
        "id": "C",
        "text": "Turn off the transponder"
      },
      {
        "id": "D",
        "text": "Hold level altitude and wait for clarification"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Immediately follow the TCAS Resolution Advisory (\"Climb\") smoothly and promptly, and notify ATC once clear of conflict—because TCAS coordinates directly with the intruder aircraft's transponder).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q27",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Graded Assessment] What is \"EGPWS / TAWS\" (Enhanced Ground Proximity Warning System / Terrain Awareness and Warning System)?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "A parking sensor for airport terminal gates"
      },
      {
        "id": "B",
        "text": "A cockpit safety system combining radio altimeter, air data, GPS position, and a global high-resolution terrain/obstacle database to provide predictive visual terrain maps and urgent voice alerts (\"TERRAIN, TERRAIN — PULL UP\") before Controlled Flight Into Terrain (CFIT)"
      },
      {
        "id": "C",
        "text": "A soil moisture sensor for runways"
      },
      {
        "id": "D",
        "text": "A cabin pressure relief valve"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (A cockpit safety system combining radio altimeter, air data, GPS position, and a global high-resolution terrain/obstacle database to provide predictive visual terrain maps and urgent voice alerts (\"TERRAIN, TERRAIN — PULL UP\") before Controlled Flight Into Terrain (CFIT)).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q28",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"Predictive Windshear System (PWS)\" integrated into modern airborne X-band weather radars?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Measuring wind speed inside the passenger cabin"
      },
      {
        "id": "B",
        "text": "Scanning raindrops ahead of the aircraft during takeoff and landing via Doppler radar to detect dangerous microburst windshear outflows 10–40 seconds BEFORE the aircraft enters the hazard, issuing \"WINDSHEAR AHEAD\" warnings"
      },
      {
        "id": "C",
        "text": "Forecasting next week's weather in destination cities"
      },
      {
        "id": "D",
        "text": "De-icing the radar radome nose cone"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Scanning raindrops ahead of the aircraft during takeoff and landing via Doppler radar to detect dangerous microburst windshear outflows 10–40 seconds BEFORE the aircraft enters the hazard, issuing \"WINDSHEAR AHEAD\" warnings).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q29",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Graded Assessment] How does a \"Fly-By-Wire (FBW)\" flight control system (pioneered on the Airbus A320 and used on Boeing 777/787) differ from traditional hydromechanical cable/pulley flight controls?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Pilots control the airplane via a mobile phone app"
      },
      {
        "id": "B",
        "text": "Mechanical linkages between pilot sidesticks/yokes and control surfaces are replaced by electronic sensors, redundant digital Flight Control Computers (FCCs), and electro-hydraulic/electro-hydrostatic actuators—enabling active gust alleviation, weight savings, and Flight Envelope Protection"
      },
      {
        "id": "C",
        "text": "Fly-by-wire aircraft have no rudders or elevators"
      },
      {
        "id": "D",
        "text": "Fly-by-wire works without electrical power"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Mechanical linkages between pilot sidesticks/yokes and control surfaces are replaced by electronic sensors, redundant digital Flight Control Computers (FCCs), and electro-hydraulic/electro-hydrostatic actuators—enabling active gust alleviation, weight savings, and Flight Envelope Protection).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q30",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"Flight Envelope Protection\" in Normal Law on modern Fly-By-Wire airliners?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "A waterproof plastic folder for paper flight plans"
      },
      {
        "id": "B",
        "text": "Software control laws that prevent the aircraft from exceeding safe aerodynamic and structural limits— protecting against aerodynamic stall (alpha floor), overspeed, excessive bank angle, and excessive G- load even under full sidestick deflection"
      },
      {
        "id": "C",
        "text": "Limiting aircraft cruising altitude to 10,000 feet"
      },
      {
        "id": "D",
        "text": "Preventing the autopilot from ever disengaging"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Software control laws that prevent the aircraft from exceeding safe aerodynamic and structural limits— protecting against aerodynamic stall (alpha floor), overspeed, excessive bank angle, and excessive G- load even under full sidestick deflection).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q31",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "How do Airbus \"Passive Sidesticks\" differ ergonomically from Boeing \"Back-Driven Control Yokes\" and Gulfstream/Irkut \"Active Coupled Sidesticks\"?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Airbus passive sidesticks do not move when the autopilot flies or when the other pilot moves their stick (requiring a \"Priority\" takeover button and Dual-Input audio alert), whereas active/back-driven controls provide tactile mechanical cross-cockpit force feedback"
      },
      {
        "id": "B",
        "text": "Airbus aircraft have no pedals"
      },
      {
        "id": "C",
        "text": "Boeing aircraft have no autopilot"
      },
      {
        "id": "D",
        "text": "Sidesticks control only engine thrust"
      }
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Correct answer: A (Airbus passive sidesticks do not move when the autopilot flies or when the other pilot moves their stick (requiring a \"Priority\" takeover button and Dual-Input audio alert), whereas active/back-driven controls provide tactile mechanical cross-cockpit force feedback).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q32",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Graded Assessment] What is \"Autothrottle / Autothrust (A/THR)\" and what is \"Alpha Floor (α- Floor) Protection\"?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Autothrottle automatically regulates engine thrust to hold target airspeed or thrust rating; Alpha Floor is an automated safety protection that commands maximum TOGA (Take-Off/Go-Around) thrust instantly if the aircraft approaches a critical high angle-of-attack stall"
      },
      {
        "id": "B",
        "text": "Autothrottle steers the nose wheel during taxi"
      },
      {
        "id": "C",
        "text": "Alpha Floor drops the oxygen masks"
      },
      {
        "id": "D",
        "text": "Autothrottle works only on the ground"
      }
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Correct answer: A (Autothrottle automatically regulates engine thrust to hold target airspeed or thrust rating; Alpha Floor is an automated safety protection that commands maximum TOGA (Take-Off/Go-Around) thrust instantly if the aircraft approaches a critical high angle-of-attack stall).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q33",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is the difference between \"ARINC 429\" and \"ARINC 664 Part 7 (AFDX — Avionics Full- Duplex Switched Ethernet)\" cockpit avionics data buses?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "ARINC 429 is a legacy point-to-point unidirectional twisted-pair bus (100 kbps) requiring heavy wire bundles, whereas AFDX (used on A380, B787, A350) is a deterministic, redundant 100 Mbps/1 Gbps switched Ethernet network slashing aircraft wiring weight and latency"
      },
      {
        "id": "B",
        "text": "ARINC 429 is a wireless Bluetooth protocol"
      },
      {
        "id": "C",
        "text": "AFDX is used exclusively for passenger Wi-Fi"
      },
      {
        "id": "D",
        "text": "Both buses run on hydraulic fluid"
      }
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Correct answer: A (ARINC 429 is a legacy point-to-point unidirectional twisted-pair bus (100 kbps) requiring heavy wire bundles, whereas AFDX (used on A380, B787, A350) is a deterministic, redundant 100 Mbps/1 Gbps switched Ethernet network slashing aircraft wiring weight and latency).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q34",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"IMA\" (Integrated Modular Avionics) in modern glass cockpits (such as Honeywell Primus Epic or Collins Pro Line Fusion)?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Installing separate standalone analog boxes for every single function"
      },
      {
        "id": "B",
        "text": "Hosting multiple independent avionics software applications (FMS, display graphics, air data, maintenance) on shared, standardized, partitioned multi-core compute modules using ARINC 653 time- and-space partitioning—reducing weight, power, and spare parts"
      },
      {
        "id": "C",
        "text": "Replacing pilots with humanoid robots"
      },
      {
        "id": "D",
        "text": "Using consumer tablets glued to the dashboard"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Hosting multiple independent avionics software applications (FMS, display graphics, air data, maintenance) on shared, standardized, partitioned multi-core compute modules using ARINC 653 time- and-space partitioning—reducing weight, power, and spare parts).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q35",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Graded Assessment] What does \"DO-178C\" (Software Considerations in Airborne Systems) and \"Design Assurance Level A (DAL-A)\" govern in cockpit avionics?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Cabin seat upholstery flammability"
      },
      {
        "id": "B",
        "text": "The strictest aviation software certification standard—where DAL-A applies to software whose failure would cause a catastrophic aircraft loss (such as Primary Fly-By-Wire Flight Control Computers), requiring 100% MC/DC code coverage and formal verification"
      },
      {
        "id": "C",
        "text": "Airline ticket booking websites"
      },
      {
        "id": "D",
        "text": "Airport runway asphalt thickness"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (The strictest aviation software certification standard—where DAL-A applies to software whose failure would cause a catastrophic aircraft loss (such as Primary Fly-By-Wire Flight Control Computers), requiring 100% MC/DC code coverage and formal verification).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q36",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"CPDLC\" (Controller-Pilot Data Link Communications) and \"ACARS\" in modern oceanic and en-route cockpit communications?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "In-flight passenger text messaging apps"
      },
      {
        "id": "B",
        "text": "Digital text-based air-ground data links allowing Air Traffic Controllers and pilots to exchange clearances, altitude changes, weather updates, and maintenance telemetry directly onto cockpit screens—eliminating VHF voice congestion and readback errors"
      },
      {
        "id": "C",
        "text": "Entertainment audio channels"
      },
      {
        "id": "D",
        "text": "Ground baggage cart radios"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Digital text-based air-ground data links allowing Air Traffic Controllers and pilots to exchange clearances, altitude changes, weather updates, and maintenance telemetry directly onto cockpit screens—eliminating VHF voice congestion and readback errors).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q37",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"ADS-B Out\" (Automatic Dependent Surveillance-Broadcast) in modern air traffic surveillance?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Broadcasting commercial advertisements to nearby planes"
      },
      {
        "id": "B",
        "text": "Continuous automated 1090 MHz ES broadcast of an aircraft's precise GNSS-derived 3D position, barometric altitude, ground velocity, and ICAO hex identity every second to ATC ground stations and nearby aircraft"
      },
      {
        "id": "C",
        "text": "An emergency parachute beacon"
      },
      {
        "id": "D",
        "text": "A cockpit voice recorder microphone"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Continuous automated 1090 MHz ES broadcast of an aircraft's precise GNSS-derived 3D position, barometric altitude, ground velocity, and ICAO hex identity every second to ATC ground stations and nearby aircraft).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q38",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Graded Assessment] What are the two crash-survivable \"Black Boxes\" (actually painted bright International Orange with reflective stripes) carried aboard commercial aircraft?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "GPS Receiver and Weather Radar"
      },
      {
        "id": "B",
        "text": "Flight Data Recorder (FDR — logging hundreds of flight parameters over 25+ hours) and Cockpit Voice Recorder (CVR — recording crew audio, radio transmissions, and ambient cockpit sounds)"
      },
      {
        "id": "C",
        "text": "Autopilot Computer and Air Data Computer"
      },
      {
        "id": "D",
        "text": "APU Controller and Fuel Pump"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Flight Data Recorder (FDR — logging hundreds of flight parameters over 25+ hours) and Cockpit Voice Recorder (CVR — recording crew audio, radio transmissions, and ambient cockpit sounds)).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q39",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is an \"Underwater Locator Beacon (ULB / Pinger)\" attached to Cockpit Voice and Flight Data Recorders?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "A floating life raft"
      },
      {
        "id": "B",
        "text": "A water-activated acoustic transducer emitting a 37.5 kHz ultrasonic pulse once per second for up to 90 days down to 6,000 meters ocean depth so search vessels can locate submerged recorders"
      },
      {
        "id": "C",
        "text": "A satellite internet dish"
      },
      {
        "id": "D",
        "text": "A flare gun"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (A water-activated acoustic transducer emitting a 37.5 kHz ultrasonic pulse once per second for up to 90 days down to 6,000 meters ocean depth so search vessels can locate submerged recorders).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q40",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is an \"Electronic Flight Bag (EFB)\" in modern paperless cockpits?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "A leather briefcase for carrying paper manuals"
      },
      {
        "id": "B",
        "text": "A ruggedized tablet or integrated cockpit display hosting interactive digital airport charts, approach plates, aircraft performance takeoff/landing calculators, electronic checklists, and real-time weather"
      },
      {
        "id": "C",
        "text": "A carry-on suitcase for pilot uniforms"
      },
      {
        "id": "D",
        "text": "An automated baggage loader"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (A ruggedized tablet or integrated cockpit display hosting interactive digital airport charts, approach plates, aircraft performance takeoff/landing calculators, electronic checklists, and real-time weather).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q41",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Graded Assessment] What is \"Crew Resource Management (CRM)\" and \"Threat and Error Management (TEM)\" in flight deck operations?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Human-factors training and cockpit design philosophy emphasizing effective cross-cockpit communication, leadership, shared situational awareness, workload distribution, checklist discipline, and trapping errors before they escalate"
      },
      {
        "id": "B",
        "text": "Managing airline human resources payroll"
      },
      {
        "id": "C",
        "text": "Booking hotel rooms for flight attendants"
      },
      {
        "id": "D",
        "text": "Designing passenger seat legroom"
      }
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Correct answer: A (Human-factors training and cockpit design philosophy emphasizing effective cross-cockpit communication, leadership, shared situational awareness, workload distribution, checklist discipline, and trapping errors before they escalate).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q42",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"Automation Complacency / Mode Confusion\" in highly automated glass cockpits?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Pilots falling asleep because the cockpit is too warm"
      },
      {
        "id": "B",
        "text": "Over-trusting automated flight systems (reducing active scan vigilance) or misunderstanding which vertical/lateral FMA mode is active—mitigated by strict FMA callouts and manual flying proficiency"
      },
      {
        "id": "C",
        "text": "Computers refusing to boot up"
      },
      {
        "id": "D",
        "text": "Passengers changing seat assignments"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Over-trusting automated flight systems (reducing active scan vigilance) or misunderstanding which vertical/lateral FMA mode is active—mitigated by strict FMA callouts and manual flying proficiency).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q43",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"Spatial Disorientation\" (such as \"The Leans\" or \"Somatogravic Illusion\") in Instrument Meteorological Conditions (IMC), and how does cockpit instrumentation overcome it?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Misreading airport gate signs"
      },
      {
        "id": "B",
        "text": "False vestibular inner-ear sensations of banking or pitching during prolonged turns or forward acceleration in clouds; pilots must trust their Attitude Indicator (Artificial Horizon) over bodily sensations"
      },
      {
        "id": "C",
        "text": "Forgetting which direction is North on a map"
      },
      {
        "id": "D",
        "text": "Motion sickness from turbulence"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (False vestibular inner-ear sensations of banking or pitching during prolonged turns or forward acceleration in clouds; pilots must trust their Attitude Indicator (Artificial Horizon) over bodily sensations).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q44",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Graded Assessment] What is the \"Ram Air Turbine (RAT)\" in commercial transport aircraft emergency systems?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "A small rodent trap in the cargo hold"
      },
      {
        "id": "B",
        "text": "A small drop-down wind-driven turbine deployed from the fuselage or wing fairing during a total dual- engine/electrical failure to generate emergency hydraulic and electrical power for essential flight controls and cockpit displays"
      },
      {
        "id": "C",
        "text": "The main cabin air conditioning compressor"
      },
      {
        "id": "D",
        "text": "A jet engine starter motor"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (A small drop-down wind-driven turbine deployed from the fuselage or wing fairing during a total dual- engine/electrical failure to generate emergency hydraulic and electrical power for essential flight controls and cockpit displays).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q45",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"Minimum Equipment List (MEL)\" in flight deck dispatch?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "A list of minimum tools mechanics keep in their toolbox"
      },
      {
        "id": "B",
        "text": "An aviation-authority-approved operational document specifying which instruments or avionics subsystems may be temporarily inoperative for dispatch under specific compensating conditions/procedures"
      },
      {
        "id": "C",
        "text": "The smallest airplane an airline owns"
      },
      {
        "id": "D",
        "text": "The minimum number of passengers required for takeoff"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (An aviation-authority-approved operational document specifying which instruments or avionics subsystems may be temporarily inoperative for dispatch under specific compensating conditions/procedures).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q46",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"Autobrake\" and \"Rejected Takeoff (RTO)\" cockpit logic?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Applying brakes automatically during cruise flight"
      },
      {
        "id": "B",
        "text": "Armed prior to takeoff, RTO mode automatically applies maximum wheel braking and deploys ground spoilers the instant thrust levers are retarded to idle above ~80–90 knots during an aborted takeoff"
      },
      {
        "id": "C",
        "text": "Parking the aircraft at the gate automatically"
      },
      {
        "id": "D",
        "text": "Disabling wheel brakes on wet runways"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Armed prior to takeoff, RTO mode automatically applies maximum wheel braking and deploys ground spoilers the instant thrust levers are retarded to idle above ~80–90 knots during an aborted takeoff).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q47",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"RAAS\" (Runway Awareness and Advisory System) integrated into modern EGPWS cockpit avionics?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "A system that plays boarding music"
      },
      {
        "id": "B",
        "text": "An automated voice advisory system using GPS and airport database geometry to announce runway entry (\"Approaching Runway 27 Left\"), remaining runway distance during rollout, and alerts against taking off from a taxiway or landing on a short runway"
      },
      {
        "id": "C",
        "text": "A runway snow-plowing schedule"
      },
      {
        "id": "D",
        "text": "A radar altimeter test button"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (An automated voice advisory system using GPS and airport database geometry to announce runway entry (\"Approaching Runway 27 Left\"), remaining runway distance during rollout, and alerts against taking off from a taxiway or landing on a short runway).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q48",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Graded Assessment] What is \"BTV\" (Brake-to-Vacate, pioneered on the Airbus A380/A350)?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Braking hard at the beginning of the runway"
      },
      {
        "id": "B",
        "text": "An intelligent runway deceleration system where pilots select their desired high-speed exit taxiway on the airport moving map prior to landing, and the aircraft automatically modulates brake pressure to reach target taxiway exit speed smoothly right at the turnoff"
      },
      {
        "id": "C",
        "text": "Stopping the aircraft before touching the runway"
      },
      {
        "id": "D",
        "text": "Applying parking brakes mid-air"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (An intelligent runway deceleration system where pilots select their desired high-speed exit taxiway on the airport moving map prior to landing, and the aircraft automatically modulates brake pressure to reach target taxiway exit speed smoothly right at the turnoff).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q49",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"ROPS\" (Runway Overrun Prevention System)?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Installing rubber nets at the end of runways"
      },
      {
        "id": "B",
        "text": "A cockpit energy-monitoring computer that continuously calculates real-time stopping distance on wet/contaminated runways during landing and triggers visual/aural \"RUNWAY TOO SHORT\" or \"MAX BRAKING\" alerts if overrun risk is detected"
      },
      {
        "id": "C",
        "text": "Extending concrete runways automatically"
      },
      {
        "id": "D",
        "text": "Turning off thrust reversers"
      }
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Correct answer: A (Installing rubber nets at the end of runways).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q50",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"Stick Shaker\" and \"Stick Pusher\" in aircraft stall warning and protection systems?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "A tactile mechanical vibrator that shakes the pilot's control column violently near stall angle of attack (Stick Shaker), followed by an automated actuator that pitches the nose downward to reduce angle of attack if the pilot fails to recover (Stick Pusher)"
      },
      {
        "id": "B",
        "text": "A massage feature built into pilot seats"
      },
      {
        "id": "C",
        "text": "A manual lever used to pump hydraulic fluid"
      },
      {
        "id": "D",
        "text": "A rudder pedal adjustment knob"
      }
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Correct answer: A (A tactile mechanical vibrator that shakes the pilot's control column violently near stall angle of attack (Stick Shaker), followed by an automated actuator that pitches the nose downward to reduce angle of attack if the pilot fails to recover (Stick Pusher)).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q51",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Graded Assessment] What is \"Yaw Damper\" in swept-wing jet aircraft flight control systems?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "A spray nozzle that wets the vertical tail"
      },
      {
        "id": "B",
        "text": "An automated stability augmentation computer sensing yaw rate via gyros and applying small rudder deflections to suppress \"Dutch Roll\" coupled roll-yaw oscillations without requiring pilot rudder input"
      },
      {
        "id": "C",
        "text": "A manual trim wheel for nose pitch"
      },
      {
        "id": "D",
        "text": "A brake for the nose landing gear"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (An automated stability augmentation computer sensing yaw rate via gyros and applying small rudder deflections to suppress \"Dutch Roll\" coupled roll-yaw oscillations without requiring pilot rudder input).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q52",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"Mach Tuck\" in transonic jet aircraft and how does a \"Mach Trim\" cockpit system counteract it?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Tucking the landing gear into the fuselage"
      },
      {
        "id": "B",
        "text": "As airspeed approaches Mach 1, shockwaves form on the wing and shift the Center of Pressure aft, causing a dangerous nose-down pitching tendency; Mach Trim automatically adjusts the horizontal stabilizer upward to maintain longitudinal stability"
      },
      {
        "id": "C",
        "text": "Reducing cabin noise above Mach 0.8"
      },
      {
        "id": "D",
        "text": "Folding the wings backward"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (As airspeed approaches Mach 1, shockwaves form on the wing and shift the Center of Pressure aft, causing a dangerous nose-down pitching tendency; Mach Trim automatically adjusts the horizontal stabilizer upward to maintain longitudinal stability).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q53",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"VNAV\" (Vertical Navigation) vs. \"LNAV\" (Lateral Navigation) in FMS autopilot modes?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "LNAV guides the aircraft horizontally along programmed waypoints and airways, whereas VNAV computes and controls optimal vertical climb, cruise step-climbs, Top-of-Descent (ToD), and altitude/speed-constrained descent profiles"
      },
      {
        "id": "B",
        "text": "VNAV steers left and right while LNAV controls altitude"
      },
      {
        "id": "C",
        "text": "Both modes operate only on the ground"
      },
      {
        "id": "D",
        "text": "LNAV controls cabin lighting"
      }
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Correct answer: A (LNAV guides the aircraft horizontally along programmed waypoints and airways, whereas VNAV computes and controls optimal vertical climb, cruise step-climbs, Top-of-Descent (ToD), and altitude/speed-constrained descent profiles).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q54",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"Top of Descent (ToD)\" calculated by the Flight Management System?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "The highest mountain peak along the route"
      },
      {
        "id": "B",
        "text": "The exact geographic point along the cruise route where the aircraft must begin an idle-thrust continuous descent to arrive at the destination approach fix at the required altitude and speed with minimum fuel burn"
      },
      {
        "id": "C",
        "text": "The maximum ceiling of the aircraft"
      },
      {
        "id": "D",
        "text": "The point where passengers fasten seatbelts"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (The exact geographic point along the cruise route where the aircraft must begin an idle-thrust continuous descent to arrive at the destination approach fix at the required altitude and speed with minimum fuel burn).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q55",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Graded Assessment] What is \"RNP AR\" (Required Navigation Performance Authorization Required) approach technology?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Landing visually without any instruments"
      },
      {
        "id": "B",
        "text": "High-precision satellite-and-IRS navigation enabling curved Radius-to-Fix (RF) approach paths through narrow mountainous valleys (such as Paro, Kathmandu, or Queenstown) down to 0.1 NM lateral accuracy"
      },
      {
        "id": "C",
        "text": "Landing on aircraft carriers"
      },
      {
        "id": "D",
        "text": "Using ground radar vectors exclusively"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (High-precision satellite-and-IRS navigation enabling curved Radius-to-Fix (RF) approach paths through narrow mountainous valleys (such as Paro, Kathmandu, or Queenstown) down to 0.1 NM lateral accuracy).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q56",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"GBAS\" (Ground-Based Augmentation System / GLS Landing System)?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "A ground-based radar gun"
      },
      {
        "id": "B",
        "text": "A single airport-located differential GNSS reference station broadcasting VHF correction signals to aircraft within ~23 NM, supporting multiple precision CAT I/II/III curved approaches across all runways simultaneously without ILS beam interference"
      },
      {
        "id": "C",
        "text": "A satellite radio entertainment network"
      },
      {
        "id": "D",
        "text": "A runway lighting dimmer switch"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (A single airport-located differential GNSS reference station broadcasting VHF correction signals to aircraft within ~23 NM, supporting multiple precision CAT I/II/III curved approaches across all runways simultaneously without ILS beam interference).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q57",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"Mode S Transponder\" (Selective Interrogation) in cockpit surveillance avionics?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "A silent mode that turns off cockpit alerts"
      },
      {
        "id": "B",
        "text": "An intelligent secondary surveillance radar transponder assigned a unique 24-bit ICAO aircraft address that responds selectively to ATC and TCAS interrogations with altitude, flight ID, and Flight Control Unit selected altitude"
      },
      {
        "id": "C",
        "text": "A weather radio receiver"
      },
      {
        "id": "D",
        "text": "A satellite phone"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (An intelligent secondary surveillance radar transponder assigned a unique 24-bit ICAO aircraft address that responds selectively to ATC and TCAS interrogations with altitude, flight ID, and Flight Control Unit selected altitude).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q58",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What are the three emergency \"Transponder Squawk Codes\" memorized by every pilot worldwide?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "1200 (VFR), 2000 (IFR), and 0000 (Test)"
      },
      {
        "id": "B",
        "text": "7500 (Hijacking / Unlawful Interference), 7600 (Radio Communication Failure), and 7700 (General Emergency)"
      },
      {
        "id": "C",
        "text": "9110, 1120, and 9990"
      },
      {
        "id": "D",
        "text": "1000, 5000, and 9000"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (7500 (Hijacking / Unlawful Interference), 7600 (Radio Communication Failure), and 7700 (General Emergency)).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q59",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Graded Assessment] What is \"Radio Altimeter (Radar Altimeter)\" and how does it differ from a Barometric Altimeter?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "A radio altimeter measures exact height Above Ground Level (AGL) below 2,500 ft by timing FMCW radio waves reflected directly off the terrain beneath the aircraft, whereas a barometric altimeter measures altitude Above Mean Sea Level (MSL) via atmospheric pressure"
      },
      {
        "id": "B",
        "text": "A radio altimeter works up to 60,000 feet"
      },
      {
        "id": "C",
        "text": "A barometric altimeter uses laser beams"
      },
      {
        "id": "D",
        "text": "Both instruments measure identical things"
      }
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Correct answer: A (A radio altimeter measures exact height Above Ground Level (AGL) below 2,500 ft by timing FMCW radio waves reflected directly off the terrain beneath the aircraft, whereas a barometric altimeter measures altitude Above Mean Sea Level (MSL) via atmospheric pressure).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q60",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"Altimeter Setting (QNH vs. QNE / Standard 1013.25 hPa / 29.92 inHg)\" above the \"Transition Altitude\"?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Pilots set local airport QNH pressure at all altitudes up to 45,000 feet"
      },
      {
        "id": "B",
        "text": "Climbing past the Transition Altitude, pilots switch altimeters from local QNH to Standard Pressure (1013.25 hPa / 29.92 inHg, QNE) so all en-route aircraft fly standardized Flight Levels (e.g., FL350) referenced to the exact same pressure datum"
      },
      {
        "id": "C",
        "text": "Pilots turn off their altimeters in cruise"
      },
      {
        "id": "D",
        "text": "QNE measures airspeed in knots"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Climbing past the Transition Altitude, pilots switch altimeters from local QNH to Standard Pressure (1013.25 hPa / 29.92 inHg, QNE) so all en-route aircraft fly standardized Flight Levels (e.g., FL350) referenced to the exact same pressure datum).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q61",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"RVSM\" (Reduced Vertical Separation Minimum) airspace between FL290 and FL410?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Flying planes 100 feet apart vertically"
      },
      {
        "id": "B",
        "text": "Reducing mandatory vertical separation between cruising airliners from 2,000 ft down to 1,000 ft— requiring certified dual precision Air Data Computers, altitude alerters, and high-accuracy autopilots to double high-altitude airspace capacity"
      },
      {
        "id": "C",
        "text": "Banning commercial jets above 29,000 feet"
      },
      {
        "id": "D",
        "text": "Separating aircraft by 50 miles horizontally"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Reducing mandatory vertical separation between cruising airliners from 2,000 ft down to 1,000 ft— requiring certified dual precision Air Data Computers, altitude alerters, and high-accuracy autopilots to double high-altitude airspace capacity).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q62",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Graded Assessment] What is \"Single-Pilot Operations / Extended Minimum Crew Operations (eMCO)\" and \"Autonomous Flight Deck Assistance\" (such as Garmin Autoland)?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Replacing all commercial pilots with unpaid interns"
      },
      {
        "id": "B",
        "text": "Advanced cockpit automation capable of monitoring pilot incapacitation, computing terrain/weather/runway options, communicating with ATC, and executing a complete autonomous landing at the press of a button"
      },
      {
        "id": "C",
        "text": "Removing all instruments from the cockpit"
      },
      {
        "id": "D",
        "text": "Flying without any autopilot"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Advanced cockpit automation capable of monitoring pilot incapacitation, computing terrain/weather/runway options, communicating with ATC, and executing a complete autonomous landing at the press of a button).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q63",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"Touchscreen Avionics\" ergonomic challenge in turbulent flight, and how do cockpit engineers solve it?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Touchscreens break during turbulence"
      },
      {
        "id": "B",
        "text": "Turbulence causes finger-touch inaccuracies; engineers add physical raised hand-steadying bezels/finger-rests around screens, large touch targets, tactile rotary knobs, and voice/cursor-control trackballs"
      },
      {
        "id": "C",
        "text": "Touchscreens are banned in airplanes"
      },
      {
        "id": "D",
        "text": "Pilots wear thick oven mitts"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Turbulence causes finger-touch inaccuracies; engineers add physical raised hand-steadying bezels/finger-rests around screens, large touch targets, tactile rotary knobs, and voice/cursor-control trackballs).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q64",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"Cockpit Ergonomics / Design Eye Position (DEP)\"?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "A decorative painting of an eye on the nose cone"
      },
      {
        "id": "B",
        "text": "The exact 3D spatial reference point in the cockpit where a pilot's eyes must align (using seat height/fore-aft adjustment and colored alignment balls on the windshield center post) to guarantee unobstructed downward over-nose runway vision and full HUD/instrument sightlines"
      },
      {
        "id": "C",
        "text": "An eye-exam chart posted in the crew lounge"
      },
      {
        "id": "D",
        "text": "The camera lens of the security system"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (The exact 3D spatial reference point in the cockpit where a pilot's eyes must align (using seat height/fore-aft adjustment and colored alignment balls on the windshield center post) to guarantee unobstructed downward over-nose runway vision and full HUD/instrument sightlines).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q65",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"NVG (Night Vision Goggles) Compatible Cockpit Lighting\" in military and search-and- rescue helicopters?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Installing bright white stadium floodlights in the cockpit"
      },
      {
        "id": "B",
        "text": "Filtering cockpit display backlighting to block near-infrared and red wavelengths that would otherwise bloom and blind sensitive image-intensifier Night Vision Goggles"
      },
      {
        "id": "C",
        "text": "Turning off all cockpit instruments at night"
      },
      {
        "id": "D",
        "text": "Using UV blacklights"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Filtering cockpit display backlighting to block near-infrared and red wavelengths that would otherwise bloom and blind sensitive image-intensifier Night Vision Goggles).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q66",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Graded Assessment] What is \"HMDS\" (Helmet-Mounted Display System, used in the F-35 Lightning II and attack helicopters)?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "A bicycle helmet with a flashlight"
      },
      {
        "id": "B",
        "text": "Projecting collimated flight data, weapon/sensor targeting cues, and 360° Distributed Aperture System (DAS) infrared video directly onto the pilot's helmet visor—allowing the pilot to \"look through\" the aircraft floor and wings in any head direction"
      },
      {
        "id": "C",
        "text": "A headphone set for listening to music"
      },
      {
        "id": "D",
        "text": "A crash helmet with no electronics"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Projecting collimated flight data, weapon/sensor targeting cues, and 360° Distributed Aperture System (DAS) infrared video directly onto the pilot's helmet visor—allowing the pilot to \"look through\" the aircraft floor and wings in any head direction).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q67",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"HOTAS\" (Hands On Throttle-And-Stick) cockpit control philosophy?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Heating the throttle handles in winter"
      },
      {
        "id": "B",
        "text": "Placing all critical combat, sensor, radio, and autopilot switches directly onto the throttle lever and flight control stick so the pilot never has to take their hands off primary flight controls during high-G or high- workload phases"
      },
      {
        "id": "C",
        "text": "Holding the stick with both feet"
      },
      {
        "id": "D",
        "text": "Disabling all cockpit buttons"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Placing all critical combat, sensor, radio, and autopilot switches directly onto the throttle lever and flight control stick so the pilot never has to take their hands off primary flight controls during high-G or high- workload phases).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q68",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"Weather Radar Tilt and Gain Management\" in the cockpit?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Tilting the entire airplane to see clouds"
      },
      {
        "id": "B",
        "text": "Adjusting the nose radome antenna's vertical tilt angle (and modern automated volumetric 3D multi- scan radar) to scan convective storm cell moisture cores at different altitudes without picking up false ground clutter returns"
      },
      {
        "id": "C",
        "text": "Changing the color of rain on the screen"
      },
      {
        "id": "D",
        "text": "Measuring cabin air pressure"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Adjusting the nose radome antenna's vertical tilt angle (and modern automated volumetric 3D multi- scan radar) to scan convective storm cell moisture cores at different altitudes without picking up false ground clutter returns).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q69",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"ELT\" (Emergency Locator Transmitter) in cockpit and airframe safety systems?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "An electronic landing timer"
      },
      {
        "id": "B",
        "text": "A G-switch-activated distress radio beacon transmitting on 406 MHz (to Cospas-Sarsat search-and- rescue satellites with GPS coordinates) and 121.5 MHz homing frequency immediately upon crash impact"
      },
      {
        "id": "C",
        "text": "An engine lubrication thermometer"
      },
      {
        "id": "D",
        "text": "An emergency lighting switch"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (A G-switch-activated distress radio beacon transmitting on 406 MHz (to Cospas-Sarsat search-and- rescue satellites with GPS coordinates) and 121.5 MHz homing frequency immediately upon crash impact).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q70",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Graded Assessment] What is \"ACARS\" (Aircraft Communications Addressing and Reporting System)?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Air conditioning control panel"
      },
      {
        "id": "B",
        "text": "A digital datalink system transmitting automated OOOI (Out, Off, On, In) flight times, real-time engine health telemetry, weight-and-balance loadsheets, and dispatch messages between aircraft and airline operations centers via VHF or SATCOM"
      },
      {
        "id": "C",
        "text": "A collision avoidance radar"
      },
      {
        "id": "D",
        "text": "An airport runway sweeper"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (A digital datalink system transmitting automated OOOI (Out, Off, On, In) flight times, real-time engine health telemetry, weight-and-balance loadsheets, and dispatch messages between aircraft and airline operations centers via VHF or SATCOM).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q71",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"SATCOM\" (Satellite Communications — L-band, Ka-band, LEO constellations) in long- haul oceanic/polar cockpit operations?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Talking to astronauts on the space station"
      },
      {
        "id": "B",
        "text": "Beyond-line-of-sight global voice and CPDLC/ACARS data connectivity over oceans and polar regions where ground VHF radio stations do not exist"
      },
      {
        "id": "C",
        "text": "Measuring satellite fuel levels"
      },
      {
        "id": "D",
        "text": "Controlling airport baggage belts"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Beyond-line-of-sight global voice and CPDLC/ACARS data connectivity over oceans and polar regions where ground VHF radio stations do not exist).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q72",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"SELCAL\" (Selective Calling) in HF oceanic radio communications?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Calling passengers' personal cell phones"
      },
      {
        "id": "B",
        "text": "A coded audio-tone alert system that chimes in the cockpit when ground stations wish to contact a specific aircraft on noisy High-Frequency (HF) oceanic channels, sparing pilots from listening to constant static hiss"
      },
      {
        "id": "C",
        "text": "A self-calibrating compass"
      },
      {
        "id": "D",
        "text": "An emergency fuel dump valve"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (A coded audio-tone alert system that chimes in the cockpit when ground stations wish to contact a specific aircraft on noisy High-Frequency (HF) oceanic channels, sparing pilots from listening to constant static hiss).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q73",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"Cabin Pressurization Controller\" on the cockpit overhead panel?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "A switch that inflates emergency slides"
      },
      {
        "id": "B",
        "text": "An automated pneumatic system regulating outflow valves to maintain a comfortable cabin altitude (~6,000–8,000 ft, or ~5,500 ft on composite B787/A350 aircraft) while the aircraft cruises at 35,000– 43,000 ft"
      },
      {
        "id": "C",
        "text": "A tire pressure gauge"
      },
      {
        "id": "D",
        "text": "A cockpit door lock"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (An automated pneumatic system regulating outflow valves to maintain a comfortable cabin altitude (~6,000–8,000 ft, or ~5,500 ft on composite B787/A350 aircraft) while the aircraft cruises at 35,000– 43,000 ft).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q74",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Graded Assessment] What cockpit warning triggers if cabin altitude climbs unexpectedly above 10,000–14,000 feet due to a pressurization failure?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "A green advisory light"
      },
      {
        "id": "B",
        "text": "An urgent \"CABIN ALTITUDE\" master warning horn/alert requiring pilots to don quick-donning 100% oxygen masks immediately and execute an emergency descent to 10,000 ft (preventing incapacitating Hypoxia)"
      },
      {
        "id": "C",
        "text": "Automatic deployment of landing gear at 35,000 ft"
      },
      {
        "id": "D",
        "text": "Shutting down both engines"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (An urgent \"CABIN ALTITUDE\" master warning horn/alert requiring pilots to don quick-donning 100% oxygen masks immediately and execute an emergency descent to 10,000 ft (preventing incapacitating Hypoxia)).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q75",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"Time of Useful Consciousness (TUC)\" at 35,000–40,000 feet during rapid decompression without supplemental oxygen?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "30 to 45 minutes"
      },
      {
        "id": "B",
        "text": "Only 15 to 30 seconds (and as little as 10–15 seconds at 40,000 ft), explaining why cockpit quick- donning oxygen masks must be engineered to be put on with one hand in under 5 seconds"
      },
      {
        "id": "C",
        "text": "2 hours"
      },
      {
        "id": "D",
        "text": "5 minutes"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Only 15 to 30 seconds (and as little as 10–15 seconds at 40,000 ft), explaining why cockpit quick- donning oxygen masks must be engineered to be put on with one hand in under 5 seconds).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q76",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"Engine Fire Handle / Fire Suppression Switch\" ergonomic design on the cockpit glareshield or pedestal?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "A tiny unmarked toggle switch"
      },
      {
        "id": "B",
        "text": "A large illuminated red T-handle or guarded push-switch that illuminates during an engine fire, isolates fuel, hydraulic, bleed-air, and generator connections when pulled, and discharges Halon fire- extinguishing bottles when rotated"
      },
      {
        "id": "C",
        "text": "A water sprinkler above the pilots' heads"
      },
      {
        "id": "D",
        "text": "An automatic parachute release"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (A large illuminated red T-handle or guarded push-switch that illuminates during an engine fire, isolates fuel, hydraulic, bleed-air, and generator connections when pulled, and discharges Halon fire- extinguishing bottles when rotated).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q77",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"Landing Gear Lever Shape Coding\" in cockpit human-factors engineering (invented by Alphonse Chapanis)?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Making all cockpit levers identical smooth metal rods"
      },
      {
        "id": "B",
        "text": "Shaping the Landing Gear lever knob like a miniature rubber tire/wheel and the Flap lever knob like an airfoil wing section so pilots can distinguish them immediately by touch in dark or smoke-filled cockpits without looking"
      },
      {
        "id": "C",
        "text": "Painting all levers bright blue"
      },
      {
        "id": "D",
        "text": "Hiding the gear lever behind the seat"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Shaping the Landing Gear lever knob like a miniature rubber tire/wheel and the Flap lever knob like an airfoil wing section so pilots can distinguish them immediately by touch in dark or smoke-filled cockpits without looking).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q78",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Graded Assessment] What is \"FADEC\" (Full Authority Digital Engine Control) in modern jet and turboprop cockpits?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "A manual fuel mixture lever"
      },
      {
        "id": "B",
        "text": "Dual-channel digital engine computers that optimize fuel flow, compressor vane geometry, EGT limits, and thrust output automatically based on cockpit thrust-lever detent position while preventing engine overspeed or over-temperature"
      },
      {
        "id": "C",
        "text": "A cabin entertainment controller"
      },
      {
        "id": "D",
        "text": "An airport refueling truck"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Dual-channel digital engine computers that optimize fuel flow, compressor vane geometry, EGT limits, and thrust output automatically based on cockpit thrust-lever detent position while preventing engine overspeed or over-temperature).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q79",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"EGT (Exhaust Gas Temperature)\" and \"N1 / EPR\" displayed on the primary engine display?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Cabin seat temperature and passenger count"
      },
      {
        "id": "B",
        "text": "N1 (low-pressure fan rotational speed %) or EPR (Engine Pressure Ratio) indicates primary jet thrust output, while EGT monitors turbine thermal health to prevent hot-start or over-temp turbine blade damage"
      },
      {
        "id": "C",
        "text": "Outside air temperature and runway length"
      },
      {
        "id": "D",
        "text": "Hydraulic oil pressure and battery voltage"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (N1 (low-pressure fan rotational speed %) or EPR (Engine Pressure Ratio) indicates primary jet thrust output, while EGT monitors turbine thermal health to prevent hot-start or over-temp turbine blade damage).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q80",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"Electronic Checklist (ECL)\" with sensed item completion?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "A laminated paper card clipped to the yoke"
      },
      {
        "id": "B",
        "text": "An interactive display checklist linked to aircraft system sensors that automatically turns completed items green when switches/valves are verified in the correct state, preventing skipped checklist steps under stress"
      },
      {
        "id": "C",
        "text": "A grocery shopping list"
      },
      {
        "id": "D",
        "text": "A flight attendant duty roster"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (An interactive display checklist linked to aircraft system sensors that automatically turns completed items green when switches/valves are verified in the correct state, preventing skipped checklist steps under stress).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q81",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"Synthetic Airport Moving Map (AMM)\" on the Navigation Display?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "A tourist map of city hotels"
      },
      {
        "id": "B",
        "text": "A high-resolution GPS-driven diagram of runways, taxiways, hold-short lines, gates, and live ADS-B ground traffic displayed on the ND during taxi—preventing deadly Runway Incursions at complex airports in fog or night"
      },
      {
        "id": "C",
        "text": "A world globe showing ocean currents"
      },
      {
        "id": "D",
        "text": "A satellite view of clouds"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (A high-resolution GPS-driven diagram of runways, taxiways, hold-short lines, gates, and live ADS-B ground traffic displayed on the ND during taxi—preventing deadly Runway Incursions at complex airports in fog or night).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q82",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Graded Assessment] What is \"Avionics Cybersecurity\" (governed by DO-326A / ED-202A) in connected modern cockpits?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Installing consumer antivirus pop-ups on the PFD"
      },
      {
        "id": "B",
        "text": "Air-gapping or hardware-firewalling safety-critical flight control and avionics domains (Aircraft Control Domain) from passenger cabin Wi-Fi/IFE networks, with cryptographic signing of AIRAC navigation and software updates"
      },
      {
        "id": "C",
        "text": "Disabling all radio communications"
      },
      {
        "id": "D",
        "text": "Using plain-text passwords on cockpit screens"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Air-gapping or hardware-firewalling safety-critical flight control and avionics domains (Aircraft Control Domain) from passenger cabin Wi-Fi/IFE networks, with cryptographic signing of AIRAC navigation and software updates).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q83",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"DME\" (Distance Measuring Equipment) and \"VOR\" (VHF Omnidirectional Range) in traditional radio navigation avionics?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "VOR provides magnetic radial bearing from a ground beacon, while DME measures slant-range distance in nautical miles by timing UHF pulse-pair round-trip propagation"
      },
      {
        "id": "B",
        "text": "DME measures fuel weight in kilograms"
      },
      {
        "id": "C",
        "text": "VOR measures aircraft altitude above sea level"
      },
      {
        "id": "D",
        "text": "Both systems work only underwater"
      }
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Correct answer: A (VOR provides magnetic radial bearing from a ground beacon, while DME measures slant-range distance in nautical miles by timing UHF pulse-pair round-trip propagation).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q84",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "Why is \"DME/DME Updating\" retained inside modern FMS computers alongside GNSS/GPS?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Because GPS satellites turn off every weekend"
      },
      {
        "id": "B",
        "text": "As a resilient terrestrial backup navigation source that triangulates aircraft position from multiple ground DME stations if GNSS signals are lost or jammed"
      },
      {
        "id": "C",
        "text": "Because DME uses zero electricity"
      },
      {
        "id": "D",
        "text": "To communicate with submarines"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (As a resilient terrestrial backup navigation source that triangulates aircraft position from multiple ground DME stations if GNSS signals are lost or jammed).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q85",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"Angle of Attack (AoA) Vane / Probe\" and \"AoA Disagreement Alert\" on the PFD?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "A wind vane on the airport control tower"
      },
      {
        "id": "B",
        "text": "Fuselage-mounted airflow sensors measuring local angle of attack; comparing left and right AoA vanes triggers an \"AOA DISAGREE\" alert if one sensor jams or is damaged by bird strike/ice, preventing erroneous stall-protection commands"
      },
      {
        "id": "C",
        "text": "A compass needle pointing North"
      },
      {
        "id": "D",
        "text": "A fuel flow meter"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Fuselage-mounted airflow sensors measuring local angle of attack; comparing left and right AoA vanes triggers an \"AOA DISAGREE\" alert if one sensor jams or is damaged by bird strike/ice, preventing erroneous stall-protection commands).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q86",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Graded Assessment] What is \"Takeoff Configuration Warning\" in commercial jet cockpits?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "A chime that plays when coffee is ready"
      },
      {
        "id": "B",
        "text": "An automated aural/visual warning that triggers the instant thrust levers are advanced for takeoff if flaps/slats, horizontal stabilizer trim, speedbrakes, or parking brakes are not set in a safe takeoff configuration"
      },
      {
        "id": "C",
        "text": "A warning that passenger seatbelts are unbuckled"
      },
      {
        "id": "D",
        "text": "An alert that the runway is too long"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (An automated aural/visual warning that triggers the instant thrust levers are advanced for takeoff if flaps/slats, horizontal stabilizer trim, speedbrakes, or parking brakes are not set in a safe takeoff configuration).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q87",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"Cockpit Voice and Flight Data Streaming / Autonomous Distress Tracking (ADT)\" under ICAO GADSS (Global Aeronautical Distress and Safety System)?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Streaming live cockpit video to public YouTube channels"
      },
      {
        "id": "B",
        "text": "Automatically transmitting aircraft position at least once per minute whenever an aircraft enters an abnormal distress state, ensuring immediate crash-site localization over remote oceans without waiting months for underwater pinger searches"
      },
      {
        "id": "C",
        "text": "Deleting flight data after every landing"
      },
      {
        "id": "D",
        "text": "Replacing black boxes with paper notebooks"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Automatically transmitting aircraft position at least once per minute whenever an aircraft enters an abnormal distress state, ensuring immediate crash-site localization over remote oceans without waiting months for underwater pinger searches).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q88",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"Full-Flight Simulator (FFS Level D)\" technology in pilot cockpit training?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "A desktop computer game with a plastic joystick"
      },
      {
        "id": "B",
        "text": "An exact, full-scale working replica of an aircraft cockpit mounted on a 6-DoF hydraulic/electric Stewart motion platform with 200°+ wraparound collimated visuals and realistic control force-loading—certified for \"Zero-Flight-Time\" pilot type-rating qualification"
      },
      {
        "id": "C",
        "text": "A static cardboard cockpit poster"
      },
      {
        "id": "D",
        "text": "A VR headset used without any controls"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (An exact, full-scale working replica of an aircraft cockpit mounted on a 6-DoF hydraulic/electric Stewart motion platform with 200°+ wraparound collimated visuals and realistic control force-loading—certified for \"Zero-Flight-Time\" pilot type-rating qualification).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q89",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"Active Force-Feedback Control Loading\" in modern cockpit controls and simulators?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Bolting the control yoke permanently in place"
      },
      {
        "id": "B",
        "text": "Using precision brushless servo motors to generate realistic aerodynamic hinge-moment resistance, stick-shaker buffeting, and soft tactile detents proportional to airspeed and G-load"
      },
      {
        "id": "C",
        "text": "Removing all springs from flight controls"
      },
      {
        "id": "D",
        "text": "Using heavy lead weights attached to cables"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Using precision brushless servo motors to generate realistic aerodynamic hinge-moment resistance, stick-shaker buffeting, and soft tactile detents proportional to airspeed and G-load).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q90",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Graded Assessment] What is \"Eye-Tracking and Cognitive Workload Monitoring\" in next- generation adaptive cockpits?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Recording pilots to punish them for blinking"
      },
      {
        "id": "B",
        "text": "Using non-intrusive cockpit cameras to monitor pilot gaze scan patterns, blink rate, and fatigue/incapacitation—allowing adaptive avionics to declutter non-essential alerts during high- workload emergencies"
      },
      {
        "id": "C",
        "text": "Replacing pilots' glasses with VR goggles"
      },
      {
        "id": "D",
        "text": "Measuring cabin air temperature"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Using non-intrusive cockpit cameras to monitor pilot gaze scan patterns, blink rate, and fatigue/incapacitation—allowing adaptive avionics to declutter non-essential alerts during high- workload emergencies).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q91",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"4D Trajectory-Based Operations (4D-TBO)\" in NextGen and SESAR future airspace cockpit systems?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Flying in four parallel lanes"
      },
      {
        "id": "B",
        "text": "Integrating 3D spatial coordinates (latitude, longitude, altitude) with the 4th dimension of precise Time (Required Time of Arrival, RTA) in the FMS so aircraft arrive at congested hubs without fuel-wasting holding patterns"
      },
      {
        "id": "C",
        "text": "Using 4D cinema glasses in the cockpit"
      },
      {
        "id": "D",
        "text": "Flying four engines at maximum thrust"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Integrating 3D spatial coordinates (latitude, longitude, altitude) with the 4th dimension of precise Time (Required Time of Arrival, RTA) in the FMS so aircraft arrive at congested hubs without fuel-wasting holding patterns).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q92",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"Wake Vortex / Wake Turbulence Alerting\" in modern cockpit displays?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Waking up sleeping crew members"
      },
      {
        "id": "B",
        "text": "Using ADS-B broadcasts from preceding heavy aircraft combined with wind data to display hazardous trailing wingtip wake vortices on the Navigation Display during closely spaced parallel approaches"
      },
      {
        "id": "C",
        "text": "Measuring ocean waves below the aircraft"
      },
      {
        "id": "D",
        "text": "Testing cabin vibration"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Using ADS-B broadcasts from preceding heavy aircraft combined with wind data to display hazardous trailing wingtip wake vortices on the Navigation Display during closely spaced parallel approaches).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q93",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"Electronic Circuit Breaker (ECB)\" management on modern glass-cockpit overhead panels?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Replacing hundreds of physical thermal pop-out circuit breaker buttons with solid-state power controllers monitored and resettable directly via cockpit MFD synoptic pages"
      },
      {
        "id": "B",
        "text": "Turning off all electrical power in flight"
      },
      {
        "id": "C",
        "text": "Using household glass fuses"
      },
      {
        "id": "D",
        "text": "Disabling battery backups"
      }
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Correct answer: A (Replacing hundreds of physical thermal pop-out circuit breaker buttons with solid-state power controllers monitored and resettable directly via cockpit MFD synoptic pages).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q94",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"Common Type Rating / Cross-Crew Qualification (CCQ)\" enabled by standardized cockpit technology (such as Airbus A320/A330/A350 or Boeing 777/787)?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Allowing pilots to fly any car or boat"
      },
      {
        "id": "B",
        "text": "Designing nearly identical cockpit layouts, FMA symbology, fly-by-wire handling laws, and normal/abnormal procedures across an aircraft family so pilots can transition between short-haul and long-haul aircraft with minimal retraining and lower human-error risk"
      },
      {
        "id": "C",
        "text": "Eliminating pilot license exams"
      },
      {
        "id": "D",
        "text": "Using identical engines on every airplane"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Designing nearly identical cockpit layouts, FMA symbology, fly-by-wire handling laws, and normal/abnormal procedures across an aircraft family so pilots can transition between short-haul and long-haul aircraft with minimal retraining and lower human-error risk).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q95",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Graded Assessment] What is \"Continuous Descent Operations (CDO / Tailored Arrivals)\" executed by the FMS?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Diving vertically at 90 degrees toward the airport"
      },
      {
        "id": "B",
        "text": "Planning an uninterrupted, smooth idle-thrust descent from cruise altitude straight to final approach— eliminating noisy, fuel-burning level-off \"stair-step\" segments and cutting approach fuel burn and community noise by ~25%–30%"
      },
      {
        "id": "C",
        "text": "Landing with engines shut off"
      },
      {
        "id": "D",
        "text": "Circling the airport ten times before landing"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Planning an uninterrupted, smooth idle-thrust descent from cruise altitude straight to final approach— eliminating noisy, fuel-burning level-off \"stair-step\" segments and cutting approach fuel burn and community noise by ~25%–30%).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q96",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"Pitot Heat / Probe Heat\" and \"Windshield Anti-Ice\" cockpit protection?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Air conditioning for the pilots' feet"
      },
      {
        "id": "B",
        "text": "Electrical resistance heating elements built into pitot tubes, static ports, AoA vanes, and laminated cockpit windshields to prevent supercooled cloud water droplets from freezing and blocking critical air- data sensors or forward vision"
      },
      {
        "id": "C",
        "text": "Heating the passenger cargo hold"
      },
      {
        "id": "D",
        "text": "Warming jet fuel inside wing tanks"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Electrical resistance heating elements built into pitot tubes, static ports, AoA vanes, and laminated cockpit windshields to prevent supercooled cloud water droplets from freezing and blocking critical air- data sensors or forward vision).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q97",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"Standby Integrated Instrument System (ISIS)\" in a modern all-glass cockpit?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "A spare handheld radio"
      },
      {
        "id": "B",
        "text": "A compact, self-contained, battery-backed solid-state LCD display combining backup attitude, airspeed, altitude, and ILS cues powered independently of the main aircraft electrical buses in case all primary displays fail"
      },
      {
        "id": "C",
        "text": "A backup seat cushion"
      },
      {
        "id": "D",
        "text": "A printed paper atlas"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (A compact, self-contained, battery-backed solid-state LCD display combining backup attitude, airspeed, altitude, and ILS cues powered independently of the main aircraft electrical buses in case all primary displays fail).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q98",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"Crew Alerting System (CAS) Prioritization and Inhibit Logic\" during critical flight phases (Takeoff and Landing)?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Turning off all warnings during takeoff"
      },
      {
        "id": "B",
        "text": "Suppressing non-critical caution/advisory messages (such as a galley coffee-maker fault) during high- workload Takeoff (80 knots to 1,500 ft) and Final Approach/Landing so pilots are never distracted by trivial alerts"
      },
      {
        "id": "C",
        "text": "Playing loud music during takeoff"
      },
      {
        "id": "D",
        "text": "Delaying engine fire warnings until after landing"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Suppressing non-critical caution/advisory messages (such as a galley coffee-maker fault) during high- workload Takeoff (80 knots to 1,500 ft) and Final Approach/Landing so pilots are never distracted by trivial alerts).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q99",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"Haptic / Tactile Detent\" on cockpit flap levers and thrust levers (e.g., CL, FLX/MCT, TOGA detents)?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Mechanical notches/gates providing unmistakable physical click feedback as the pilot moves the lever into specific thrust or flap positions without needing to look down away from the runway"
      },
      {
        "id": "B",
        "text": "Locks that prevent levers from ever moving"
      },
      {
        "id": "C",
        "text": "Heating elements inside plastic knobs"
      },
      {
        "id": "D",
        "text": "Digital touchscreen sliders"
      }
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Correct answer: A (Mechanical notches/gates providing unmistakable physical click feedback as the pilot moves the lever into specific thrust or flap positions without needing to look down away from the runway).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q100",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Graded Assessment] Which overarching principle defines the evolution of modern Cockpit Technology?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Replacing human pilots with unmonitored black-box algorithms without transparency"
      },
      {
        "id": "B",
        "text": "Human-centered automation and integrated situational awareness—fusing redundant sensors, intuitive glass/HUD displays, fly-by-wire envelope protections, and collaborative CRM design to keep pilots firmly in command with minimal cognitive overload"
      },
      {
        "id": "C",
        "text": "Maximizing the number of individual analog dials and warning lights"
      },
      {
        "id": "D",
        "text": "Eliminating all manual flight controls"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Human-centered automation and integrated situational awareness—fusing redundant sensors, intuitive glass/HUD displays, fly-by-wire envelope protections, and collaborative CRM design to keep pilots firmly in command with minimal cognitive overload).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q101",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages",
    "partName": "Section B: Unseen Case-Study Passages (50 MCQs)",
    "question": "[Passage 1: Pitot-Static Icing, Air Data Reliability, and Spatial Disorientation]\nWhile climbing through supercooled convective clouds at 32,000 feet, an airliner encountered severe ice crystals that temporarily overwhelmed the heating elements on two of its three Pitot probes. Within seconds, inconsistent dynamic pressure readings caused the autopilot and autothrottle to disconnect automatically, while the Primary Flight Display (PFD) flagged an \"IAS DISAGREE\" amber caution. Drawing on cockpit instrument fundamentals, the flight crew recognized that the Attitude Indicator (driven by the independent Inertial Reference System) and the GPS groundspeed/radio altimeter remained completely valid. Applying the \"Pitch + Power\" unreliable-airspeed memory drill (setting known pitch attitude on the PFD and N1 thrust on EICAS), the crew stabilized the aircraft calmly until the heated pitot probes cleared.\n\nWhich cockpit subsystem was directly affected by the supercooled ice crystal blockage?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "The Inertial Reference System (IRS) ring laser gyros"
      },
      {
        "id": "B",
        "text": "The Pitot-Static Air Data system measuring dynamic ram pressure for Indicated Airspeed"
      },
      {
        "id": "C",
        "text": "The landing gear hydraulic brakes"
      },
      {
        "id": "D",
        "text": "The cabin oxygen masks"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (The Pitot-Static Air Data system measuring dynamic ram pressure for Indicated Airspeed).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q102",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages",
    "partName": "Section B: Unseen Case-Study Passages (50 MCQs)",
    "question": "[Passage 1: Pitot-Static Icing, Air Data Reliability, and Spatial Disorientation]\nWhile climbing through supercooled convective clouds at 32,000 feet, an airliner encountered severe ice crystals that temporarily overwhelmed the heating elements on two of its three Pitot probes. Within seconds, inconsistent dynamic pressure readings caused the autopilot and autothrottle to disconnect automatically, while the Primary Flight Display (PFD) flagged an \"IAS DISAGREE\" amber caution. Drawing on cockpit instrument fundamentals, the flight crew recognized that the Attitude Indicator (driven by the independent Inertial Reference System) and the GPS groundspeed/radio altimeter remained completely valid. Applying the \"Pitch + Power\" unreliable-airspeed memory drill (setting known pitch attitude on the PFD and N1 thrust on EICAS), the crew stabilized the aircraft calmly until the heated pitot probes cleared.\n\nWhy did the Attitude Indicator on the PFD remain completely unaffected by the Pitot probe icing?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Because the Attitude Indicator uses a magnetic compass"
      },
      {
        "id": "B",
        "text": "Because attitude (pitch and roll) is computed by the independent Inertial Reference System (IRS) using laser gyroscopes and accelerometers rather than external airflow probes"
      },
      {
        "id": "C",
        "text": "Because the Attitude Indicator uses GPS satellites"
      },
      {
        "id": "D",
        "text": "Because ice cannot stick to glass screens"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Because attitude (pitch and roll) is computed by the independent Inertial Reference System (IRS) using laser gyroscopes and accelerometers rather than external airflow probes).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q103",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages",
    "partName": "Section B: Unseen Case-Study Passages (50 MCQs)",
    "question": "[Passage 1: Pitot-Static Icing, Air Data Reliability, and Spatial Disorientation]\nWhile climbing through supercooled convective clouds at 32,000 feet, an airliner encountered severe ice crystals that temporarily overwhelmed the heating elements on two of its three Pitot probes. Within seconds, inconsistent dynamic pressure readings caused the autopilot and autothrottle to disconnect automatically, while the Primary Flight Display (PFD) flagged an \"IAS DISAGREE\" amber caution. Drawing on cockpit instrument fundamentals, the flight crew recognized that the Attitude Indicator (driven by the independent Inertial Reference System) and the GPS groundspeed/radio altimeter remained completely valid. Applying the \"Pitch + Power\" unreliable-airspeed memory drill (setting known pitch attitude on the PFD and N1 thrust on EICAS), the crew stabilized the aircraft calmly until the heated pitot probes cleared.\n\nHow did the crew maintain safe flight when airspeed tapes became unreliable?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "By pitching the nose straight down to 45 degrees"
      },
      {
        "id": "B",
        "text": "By executing the \"Pitch + Power\" memory procedure—flying a verified pitch angle on the Attitude Indicator paired with a known N1 engine thrust setting"
      },
      {
        "id": "C",
        "text": "By shutting down all engines"
      },
      {
        "id": "D",
        "text": "By deploying the Ram Air Turbine"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (By executing the \"Pitch + Power\" memory procedure—flying a verified pitch angle on the Attitude Indicator paired with a known N1 engine thrust setting).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q104",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages",
    "partName": "Section B: Unseen Case-Study Passages (50 MCQs)",
    "question": "[Passage 1: Pitot-Static Icing, Air Data Reliability, and Spatial Disorientation]\nWhile climbing through supercooled convective clouds at 32,000 feet, an airliner encountered severe ice crystals that temporarily overwhelmed the heating elements on two of its three Pitot probes. Within seconds, inconsistent dynamic pressure readings caused the autopilot and autothrottle to disconnect automatically, while the Primary Flight Display (PFD) flagged an \"IAS DISAGREE\" amber caution. Drawing on cockpit instrument fundamentals, the flight crew recognized that the Attitude Indicator (driven by the independent Inertial Reference System) and the GPS groundspeed/radio altimeter remained completely valid. Applying the \"Pitch + Power\" unreliable-airspeed memory drill (setting known pitch attitude on the PFD and N1 thrust on EICAS), the crew stabilized the aircraft calmly until the heated pitot probes cleared.\n\nWhy did the autopilot disconnect automatically when the two Pitot probes disagreed?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Because the autopilot refuses to fly inside clouds"
      },
      {
        "id": "B",
        "text": "Because triple-redundant voting logic detected conflicting air data inputs and safely handed control back to the human pilots rather than acting on corrupted speed data"
      },
      {
        "id": "C",
        "text": "Because the aircraft ran out of battery power"
      },
      {
        "id": "D",
        "text": "Because ATC disconnected it remotely"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Because triple-redundant voting logic detected conflicting air data inputs and safely handed control back to the human pilots rather than acting on corrupted speed data).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q105",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages",
    "partName": "Section B: Unseen Case-Study Passages (50 MCQs)",
    "question": "[Passage 1: Pitot-Static Icing, Air Data Reliability, and Spatial Disorientation]\nWhile climbing through supercooled convective clouds at 32,000 feet, an airliner encountered severe ice crystals that temporarily overwhelmed the heating elements on two of its three Pitot probes. Within seconds, inconsistent dynamic pressure readings caused the autopilot and autothrottle to disconnect automatically, while the Primary Flight Display (PFD) flagged an \"IAS DISAGREE\" amber caution. Drawing on cockpit instrument fundamentals, the flight crew recognized that the Attitude Indicator (driven by the independent Inertial Reference System) and the GPS groundspeed/radio altimeter remained completely valid. Applying the \"Pitch + Power\" unreliable-airspeed memory drill (setting known pitch attitude on the PFD and N1 thrust on EICAS), the crew stabilized the aircraft calmly until the heated pitot probes cleared.\n\nWhat preventive cockpit system normally keeps Pitot tubes ice-free in sub-zero clouds?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Windshield wipers"
      },
      {
        "id": "B",
        "text": "Electrical Pitot Probe Heating elements"
      },
      {
        "id": "C",
        "text": "Engine bleed-air cabin vents"
      },
      {
        "id": "D",
        "text": "De-icing fluid sprayers inside the nose cone"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Electrical Pitot Probe Heating elements).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q106",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages",
    "partName": "Section B: Unseen Case-Study Passages (50 MCQs)",
    "question": "[Passage 2: Fly-By-Wire Flight Envelope Protection & Predictive Windshear Escape]\nDuring final approach into a tropical airport, an airliner's X-band Predictive Windshear Radar detected a violent microburst downdraft 1.5 nautical miles ahead of the runway threshold, triggering an urgent red \"WINDSHEAR AHEAD\" warning. The Pilot Flying immediately pushed the thrust levers fully forward into the TOGA (Take-Off/Go-Around) detent and pulled the sidestick full aft to climb out of the downdraft. Because the aircraft operated in Fly-By-Wire Normal Law, Flight Envelope Protection (Alpha Floor and High-Angle-of-Attack Protection) automatically commanded maximum rated thrust and held the exact optimum lift angle of attack just below stall without requiring the pilot to feather the stick—enabling a safe climb out of severe shear.\n\nHow did the cockpit radar detect the invisible microburst windshear ahead of the aircraft before impact?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "By measuring tire temperature"
      },
      {
        "id": "B",
        "text": "Using forward-looking Doppler X-band weather radar to measure rapid horizontal velocity shifts in falling rain droplets ahead of the flight path"
      },
      {
        "id": "C",
        "text": "By listening to thunder through cabin microphones"
      },
      {
        "id": "D",
        "text": "By checking barometric pressure at the departure airport"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Using forward-looking Doppler X-band weather radar to measure rapid horizontal velocity shifts in falling rain droplets ahead of the flight path).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q107",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages",
    "partName": "Section B: Unseen Case-Study Passages (50 MCQs)",
    "question": "[Passage 2: Fly-By-Wire Flight Envelope Protection & Predictive Windshear Escape]\nDuring final approach into a tropical airport, an airliner's X-band Predictive Windshear Radar detected a violent microburst downdraft 1.5 nautical miles ahead of the runway threshold, triggering an urgent red \"WINDSHEAR AHEAD\" warning. The Pilot Flying immediately pushed the thrust levers fully forward into the TOGA (Take-Off/Go-Around) detent and pulled the sidestick full aft to climb out of the downdraft. Because the aircraft operated in Fly-By-Wire Normal Law, Flight Envelope Protection (Alpha Floor and High-Angle-of-Attack Protection) automatically commanded maximum rated thrust and held the exact optimum lift angle of attack just below stall without requiring the pilot to feather the stick—enabling a safe climb out of severe shear.\n\nHow did Fly-By-Wire \"High-Angle-of-Attack Protection\" assist the pilot when pulling the sidestick full aft during the windshear escape?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "It prevented the pilot from pitching upward"
      },
      {
        "id": "B",
        "text": "It allowed the pilot to command maximum aerodynamic lift safely without risking an aerodynamic stall, automatically capping angle of attack below the critical stall threshold"
      },
      {
        "id": "C",
        "text": "It lowered the landing gear automatically"
      },
      {
        "id": "D",
        "text": "It turned off the autothrottle"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (It allowed the pilot to command maximum aerodynamic lift safely without risking an aerodynamic stall, automatically capping angle of attack below the critical stall threshold).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q108",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages",
    "partName": "Section B: Unseen Case-Study Passages (50 MCQs)",
    "question": "[Passage 2: Fly-By-Wire Flight Envelope Protection & Predictive Windshear Escape]\nDuring final approach into a tropical airport, an airliner's X-band Predictive Windshear Radar detected a violent microburst downdraft 1.5 nautical miles ahead of the runway threshold, triggering an urgent red \"WINDSHEAR AHEAD\" warning. The Pilot Flying immediately pushed the thrust levers fully forward into the TOGA (Take-Off/Go-Around) detent and pulled the sidestick full aft to climb out of the downdraft. Because the aircraft operated in Fly-By-Wire Normal Law, Flight Envelope Protection (Alpha Floor and High-Angle-of-Attack Protection) automatically commanded maximum rated thrust and held the exact optimum lift angle of attack just below stall without requiring the pilot to feather the stick—enabling a safe climb out of severe shear.\n\nWhat tactile cockpit feature allowed the pilot to select maximum Go-Around thrust instantly without looking down at the pedestal?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "A physical mechanical TOGA detent stop at the forward end of the thrust lever quadrant"
      },
      {
        "id": "B",
        "text": "A touchscreen menu buried three levels deep"
      },
      {
        "id": "C",
        "text": "A voice command"
      },
      {
        "id": "D",
        "text": "A button on the overhead panel"
      }
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Correct answer: A (A physical mechanical TOGA detent stop at the forward end of the thrust lever quadrant).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q109",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages",
    "partName": "Section B: Unseen Case-Study Passages (50 MCQs)",
    "question": "[Passage 2: Fly-By-Wire Flight Envelope Protection & Predictive Windshear Escape]\nDuring final approach into a tropical airport, an airliner's X-band Predictive Windshear Radar detected a violent microburst downdraft 1.5 nautical miles ahead of the runway threshold, triggering an urgent red \"WINDSHEAR AHEAD\" warning. The Pilot Flying immediately pushed the thrust levers fully forward into the TOGA (Take-Off/Go-Around) detent and pulled the sidestick full aft to climb out of the downdraft. Because the aircraft operated in Fly-By-Wire Normal Law, Flight Envelope Protection (Alpha Floor and High-Angle-of-Attack Protection) automatically commanded maximum rated thrust and held the exact optimum lift angle of attack just below stall without requiring the pilot to feather the stick—enabling a safe climb out of severe shear.\n\nWhich onboard sensor measures exact height Above Ground Level (AGL) during a low- altitude windshear escape?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Magnetic Compass"
      },
      {
        "id": "B",
        "text": "Radio Altimeter (Radar Altimeter)"
      },
      {
        "id": "C",
        "text": "Outside Air Temperature probe"
      },
      {
        "id": "D",
        "text": "Transponder"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Radio Altimeter (Radar Altimeter)).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q110",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages",
    "partName": "Section B: Unseen Case-Study Passages (50 MCQs)",
    "question": "[Passage 2: Fly-By-Wire Flight Envelope Protection & Predictive Windshear Escape]\nDuring final approach into a tropical airport, an airliner's X-band Predictive Windshear Radar detected a violent microburst downdraft 1.5 nautical miles ahead of the runway threshold, triggering an urgent red \"WINDSHEAR AHEAD\" warning. The Pilot Flying immediately pushed the thrust levers fully forward into the TOGA (Take-Off/Go-Around) detent and pulled the sidestick full aft to climb out of the downdraft. Because the aircraft operated in Fly-By-Wire Normal Law, Flight Envelope Protection (Alpha Floor and High-Angle-of-Attack Protection) automatically commanded maximum rated thrust and held the exact optimum lift angle of attack just below stall without requiring the pilot to feather the stick—enabling a safe climb out of severe shear.\n\nWhy is pulling back cautiously on a traditional non-FBW airplane risky during windshear compared to an envelope-protected FBW airliner?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "On a traditional airplane, pulling full aft without envelope protection can exceed critical angle of attack and stall the wing, whereas FBW Normal Law extracts peak safe lift automatically"
      },
      {
        "id": "B",
        "text": "Traditional airplanes have no elevators"
      },
      {
        "id": "C",
        "text": "Traditional airplanes cannot climb"
      },
      {
        "id": "D",
        "text": "Traditional airplanes have no stall warnings"
      }
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Correct answer: A (On a traditional airplane, pulling full aft without envelope protection can exceed critical angle of attack and stall the wing, whereas FBW Normal Law extracts peak safe lift automatically).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q111",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages",
    "partName": "Section B: Unseen Case-Study Passages (50 MCQs)",
    "question": "[Passage 3: Head-Up Display (HUD), Synthetic Vision (SVS), and Enhanced Flight Vision]\n(EFVS) Approaching a coastal airport blanketed in dense 150-meter-visibility fog lacking CAT III ground ILS equipment, a modern business jet utilized a combined Synthetic Vision System (SVS) and Enhanced Flight Vision System (EFVS) projected onto a transparent Head-Up Display (HUD). SVS rendered a crisp 3D conformal wireframe of surrounding hills and the runway outline derived from GPS/IRS terrain databases, while the nose-mounted cooled infrared FLIR camera penetrated the fog to display glowing real-world runway approach lights directly on the HUD combiner. Keeping their eyes focused outside through the HUD, the pilot aligned the Flight Path Vector symbol onto the runway touchdown zone and landed safely.\n\nHow does a Head-Up Display (HUD) eliminate the cognitive transition delay of looking down at cockpit panels during low-visibility landings?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "By projecting collimated (focused at infinity) flight symbology directly in the pilot's forward windshield line of sight so eyes remain focused outside"
      },
      {
        "id": "B",
        "text": "By removing all instrument panels from the cockpit"
      },
      {
        "id": "C",
        "text": "By enlarging the cockpit windows"
      },
      {
        "id": "D",
        "text": "By flashing bright strobe lights"
      }
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Correct answer: A (By projecting collimated (focused at infinity) flight symbology directly in the pilot's forward windshield line of sight so eyes remain focused outside).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q112",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages",
    "partName": "Section B: Unseen Case-Study Passages (50 MCQs)",
    "question": "[Passage 3: Head-Up Display (HUD), Synthetic Vision (SVS), and Enhanced Flight Vision]\n(EFVS) Approaching a coastal airport blanketed in dense 150-meter-visibility fog lacking CAT III ground ILS equipment, a modern business jet utilized a combined Synthetic Vision System (SVS) and Enhanced Flight Vision System (EFVS) projected onto a transparent Head-Up Display (HUD). SVS rendered a crisp 3D conformal wireframe of surrounding hills and the runway outline derived from GPS/IRS terrain databases, while the nose-mounted cooled infrared FLIR camera penetrated the fog to display glowing real-world runway approach lights directly on the HUD combiner. Keeping their eyes focused outside through the HUD, the pilot aligned the Flight Path Vector symbol onto the runway touchdown zone and landed safely.\n\nWhat is the fundamental difference between Synthetic Vision (SVS) and Enhanced Flight Vision (EFVS)?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "SVS uses stored 3D digital terrain/runway databases driven by GPS/IRS, whereas EFVS uses live real-time infrared/millimeter-wave sensors to see actual physical runway lights and obstacles through fog"
      },
      {
        "id": "B",
        "text": "SVS works only at night while EFVS works only in sunny weather"
      },
      {
        "id": "C",
        "text": "EFVS uses stored satellite maps from 10 years ago"
      },
      {
        "id": "D",
        "text": "Both systems are identical"
      }
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Correct answer: A (SVS uses stored 3D digital terrain/runway databases driven by GPS/IRS, whereas EFVS uses live real-time infrared/millimeter-wave sensors to see actual physical runway lights and obstacles through fog).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q113",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages",
    "partName": "Section B: Unseen Case-Study Passages (50 MCQs)",
    "question": "[Passage 3: Head-Up Display (HUD), Synthetic Vision (SVS), and Enhanced Flight Vision]\n(EFVS) Approaching a coastal airport blanketed in dense 150-meter-visibility fog lacking CAT III ground ILS equipment, a modern business jet utilized a combined Synthetic Vision System (SVS) and Enhanced Flight Vision System (EFVS) projected onto a transparent Head-Up Display (HUD). SVS rendered a crisp 3D conformal wireframe of surrounding hills and the runway outline derived from GPS/IRS terrain databases, while the nose-mounted cooled infrared FLIR camera penetrated the fog to display glowing real-world runway approach lights directly on the HUD combiner. Keeping their eyes focused outside through the HUD, the pilot aligned the Flight Path Vector symbol onto the runway touchdown zone and landed safely.\n\nWhich HUD symbol showed the pilot the exact runway touchdown point toward which the jet was traveling despite crosswinds?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "The Magnetic Compass card"
      },
      {
        "id": "B",
        "text": "The Flight Path Vector (Velocity Vector)"
      },
      {
        "id": "C",
        "text": "The Outside Air Temperature readout"
      },
      {
        "id": "D",
        "text": "The Cabin Pressure gauge"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (The Flight Path Vector (Velocity Vector)).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q114",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages",
    "partName": "Section B: Unseen Case-Study Passages (50 MCQs)",
    "question": "[Passage 3: Head-Up Display (HUD), Synthetic Vision (SVS), and Enhanced Flight Vision]\n(EFVS) Approaching a coastal airport blanketed in dense 150-meter-visibility fog lacking CAT III ground ILS equipment, a modern business jet utilized a combined Synthetic Vision System (SVS) and Enhanced Flight Vision System (EFVS) projected onto a transparent Head-Up Display (HUD). SVS rendered a crisp 3D conformal wireframe of surrounding hills and the runway outline derived from GPS/IRS terrain databases, while the nose-mounted cooled infrared FLIR camera penetrated the fog to display glowing real-world runway approach lights directly on the HUD combiner. Keeping their eyes focused outside through the HUD, the pilot aligned the Flight Path Vector symbol onto the runway touchdown zone and landed safely.\n\nWhy must HUD optics be \"collimated\" (focused at optical infinity)?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "So the pilot's eyes do not have to constantly refocus between a close glass screen (50 cm away) and the distant real-world runway, and so conformal symbology stays locked onto real terrain even if the pilot moves their head slightly"
      },
      {
        "id": "B",
        "text": "To magnify distant airplanes 50×"
      },
      {
        "id": "C",
        "text": "To block ultraviolet sunlight"
      },
      {
        "id": "D",
        "text": "To save electrical power"
      }
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Correct answer: A (So the pilot's eyes do not have to constantly refocus between a close glass screen (50 cm away) and the distant real-world runway, and so conformal symbology stays locked onto real terrain even if the pilot moves their head slightly).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q115",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages",
    "partName": "Section B: Unseen Case-Study Passages (50 MCQs)",
    "question": "[Passage 3: Head-Up Display (HUD), Synthetic Vision (SVS), and Enhanced Flight Vision]\n(EFVS) Approaching a coastal airport blanketed in dense 150-meter-visibility fog lacking CAT III ground ILS equipment, a modern business jet utilized a combined Synthetic Vision System (SVS) and Enhanced Flight Vision System (EFVS) projected onto a transparent Head-Up Display (HUD). SVS rendered a crisp 3D conformal wireframe of surrounding hills and the runway outline derived from GPS/IRS terrain databases, while the nose-mounted cooled infrared FLIR camera penetrated the fog to display glowing real-world runway approach lights directly on the HUD combiner. Keeping their eyes focused outside through the HUD, the pilot aligned the Flight Path Vector symbol onto the runway touchdown zone and landed safely.\n\nWhat operational benefit does EFVS provide at regional airports lacking expensive CAT III ILS ground installations?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "It allows certified crews to descend below standard minimums and land safely in low visibility using onboard infrared sensor vision"
      },
      {
        "id": "B",
        "text": "It eliminates the need for runways"
      },
      {
        "id": "C",
        "text": "It doubles passenger seating capacity"
      },
      {
        "id": "D",
        "text": "It replaces jet fuel with electricity"
      }
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Correct answer: A (It allows certified crews to descend below standard minimums and land safely in low visibility using onboard infrared sensor vision).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q116",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages",
    "partName": "Section B: Unseen Case-Study Passages (50 MCQs)",
    "question": "[Passage 4: TCAS II Resolution Advisories & Mid-Air Collision Avoidance]\nIn busy terminal airspace at 12,000 feet, two commercial jets converged on conflicting trajectories due to a congested VHF radio frequency. At 40 seconds before Closest Point of Approach (CPA), both cockpits received an amber \"TRAFFIC, TRAFFIC\" Traffic Advisory (TA) on their Navigation Displays. Fifteen seconds later, with closure continuing, TCAS II computers negotiated automatically via Mode-S transponder data links—issuing an urgent red \"CLIMB, CLIMB\" Resolution Advisory (RA) with a green target vertical-speed arc on the PFD of Aircraft A, and a coordinated opposite \"DESCEND, DESCEND\" RA to Aircraft B. Both crews disconnected autopilots and followed the PFD pitch guidance smoothly, passing with 900 feet of safe vertical separation.\n\nHow did TCAS II ensure that both converging aircraft did not climb or descend into each other?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "By asking pilots to negotiate over VHF voice radio"
      },
      {
        "id": "B",
        "text": "Through automated air-to-air Mode-S transponder coordination that assigned complementary opposite vertical maneuvers (Climb to Aircraft A, Descend to Aircraft B)"
      },
      {
        "id": "C",
        "text": "By turning one aircraft left and the other right"
      },
      {
        "id": "D",
        "text": "By slowing both aircraft to a hover"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Through automated air-to-air Mode-S transponder coordination that assigned complementary opposite vertical maneuvers (Climb to Aircraft A, Descend to Aircraft B)).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q117",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages",
    "partName": "Section B: Unseen Case-Study Passages (50 MCQs)",
    "question": "[Passage 4: TCAS II Resolution Advisories & Mid-Air Collision Avoidance]\nIn busy terminal airspace at 12,000 feet, two commercial jets converged on conflicting trajectories due to a congested VHF radio frequency. At 40 seconds before Closest Point of Approach (CPA), both cockpits received an amber \"TRAFFIC, TRAFFIC\" Traffic Advisory (TA) on their Navigation Displays. Fifteen seconds later, with closure continuing, TCAS II computers negotiated automatically via Mode-S transponder data links—issuing an urgent red \"CLIMB, CLIMB\" Resolution Advisory (RA) with a green target vertical-speed arc on the PFD of Aircraft A, and a coordinated opposite \"DESCEND, DESCEND\" RA to Aircraft B. Both crews disconnected autopilots and followed the PFD pitch guidance smoothly, passing with 900 feet of safe vertical separation.\n\nWhat are the two progressive alert stages generated by TCAS II?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Traffic Advisory (TA — alerting crew to visually acquire traffic) followed by Resolution Advisory (RA — commanding immediate vertical pitch maneuver)"
      },
      {
        "id": "B",
        "text": "Runway Advisory followed by Gate Advisory"
      },
      {
        "id": "C",
        "text": "Weather Advisory followed by Fuel Advisory"
      },
      {
        "id": "D",
        "text": "Taxi Advisory followed by Takeoff Advisory"
      }
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Correct answer: A (Traffic Advisory (TA — alerting crew to visually acquire traffic) followed by Resolution Advisory (RA — commanding immediate vertical pitch maneuver)).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q118",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages",
    "partName": "Section B: Unseen Case-Study Passages (50 MCQs)",
    "question": "[Passage 4: TCAS II Resolution Advisories & Mid-Air Collision Avoidance]\nIn busy terminal airspace at 12,000 feet, two commercial jets converged on conflicting trajectories due to a congested VHF radio frequency. At 40 seconds before Closest Point of Approach (CPA), both cockpits received an amber \"TRAFFIC, TRAFFIC\" Traffic Advisory (TA) on their Navigation Displays. Fifteen seconds later, with closure continuing, TCAS II computers negotiated automatically via Mode-S transponder data links—issuing an urgent red \"CLIMB, CLIMB\" Resolution Advisory (RA) with a green target vertical-speed arc on the PFD of Aircraft A, and a coordinated opposite \"DESCEND, DESCEND\" RA to Aircraft B. Both crews disconnected autopilots and followed the PFD pitch guidance smoothly, passing with 900 feet of safe vertical separation.\n\nIn which plane of motion (vertical vs. horizontal) does TCAS II issue Resolution Advisories?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Horizontal left/right turns only"
      },
      {
        "id": "B",
        "text": "Vertical climb/descend rate adjustments only"
      },
      {
        "id": "C",
        "text": "360-degree barrel rolls"
      },
      {
        "id": "D",
        "text": "Speedbrake deployment only"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Vertical climb/descend rate adjustments only).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q119",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages",
    "partName": "Section B: Unseen Case-Study Passages (50 MCQs)",
    "question": "[Passage 4: TCAS II Resolution Advisories & Mid-Air Collision Avoidance]\nIn busy terminal airspace at 12,000 feet, two commercial jets converged on conflicting trajectories due to a congested VHF radio frequency. At 40 seconds before Closest Point of Approach (CPA), both cockpits received an amber \"TRAFFIC, TRAFFIC\" Traffic Advisory (TA) on their Navigation Displays. Fifteen seconds later, with closure continuing, TCAS II computers negotiated automatically via Mode-S transponder data links—issuing an urgent red \"CLIMB, CLIMB\" Resolution Advisory (RA) with a green target vertical-speed arc on the PFD of Aircraft A, and a coordinated opposite \"DESCEND, DESCEND\" RA to Aircraft B. Both crews disconnected autopilots and followed the PFD pitch guidance smoothly, passing with 900 feet of safe vertical separation.\n\nWhat essential equipment must an intruder aircraft carry for TCAS II to detect and track it?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "A functioning altitude-encoding transponder (Mode C or Mode S)"
      },
      {
        "id": "B",
        "text": "A high-definition weather radar"
      },
      {
        "id": "C",
        "text": "A Head-Up Display"
      },
      {
        "id": "D",
        "text": "A satellite internet antenna"
      }
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Correct answer: A (A functioning altitude-encoding transponder (Mode C or Mode S)).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q120",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages",
    "partName": "Section B: Unseen Case-Study Passages (50 MCQs)",
    "question": "[Passage 4: TCAS II Resolution Advisories & Mid-Air Collision Avoidance]\nIn busy terminal airspace at 12,000 feet, two commercial jets converged on conflicting trajectories due to a congested VHF radio frequency. At 40 seconds before Closest Point of Approach (CPA), both cockpits received an amber \"TRAFFIC, TRAFFIC\" Traffic Advisory (TA) on their Navigation Displays. Fifteen seconds later, with closure continuing, TCAS II computers negotiated automatically via Mode-S transponder data links—issuing an urgent red \"CLIMB, CLIMB\" Resolution Advisory (RA) with a green target vertical-speed arc on the PFD of Aircraft A, and a coordinated opposite \"DESCEND, DESCEND\" RA to Aircraft B. Both crews disconnected autopilots and followed the PFD pitch guidance smoothly, passing with 900 feet of safe vertical separation.\n\nHow is the required vertical climb/descend rate displayed clearly to the pilot on a modern Primary Flight Display during an RA?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "As a green target zone on the Vertical Speed Indicator (VSI) tape and pitch-guidance box on the Attitude Indicator, paired with red \"fly-to-avoid\" zones"
      },
      {
        "id": "B",
        "text": "As a text paragraph in the Flight Management System"
      },
      {
        "id": "C",
        "text": "As a flashing green light on the overhead fuel panel"
      },
      {
        "id": "D",
        "text": "Through seat vibrations"
      }
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Correct answer: A (As a green target zone on the Vertical Speed Indicator (VSI) tape and pitch-guidance box on the Attitude Indicator, paired with red \"fly-to-avoid\" zones).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q121",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages",
    "partName": "Section B: Unseen Case-Study Passages (50 MCQs)",
    "question": "[Passage 5: Flight Management System (FMS), 4D-TBO, and Continuous Descent]\nOperations Before departure on a 4-hour flight, pilots initialized the Flight Management System (FMS) with zero-fuel weight, cruising flight level, wind aloft forecasts, and a low Cost Index (CI = 18) to prioritize fuel savings. Approaching the destination hub under 4D Trajectory-Based Operations (4D-TBO), Air Traffic Control uplinked a Required Time of Arrival (RTA) via CPDLC datalink directly into the FMS. The FMS automatically adjusted cruise Mach and calculated an exact Top of Descent (ToD) point to execute an uninterrupted, idle-thrust Continuous Descent Operation (CDO) straight onto the RNP curved approach— saving 420 kg of jet fuel and cutting approach noise by 30 percent.\n\nWhat effect did entering a low Cost Index (CI = 18) have on the FMS's computed cruise speed?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "It commanded maximum supersonic speed"
      },
      {
        "id": "B",
        "text": "It prioritized fuel economy over time savings, computing a lower, fuel-optimal ECON cruise Mach number"
      },
      {
        "id": "C",
        "text": "It disabled the autothrottle"
      },
      {
        "id": "D",
        "text": "It lowered cruising altitude to 5,000 feet"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (It prioritized fuel economy over time savings, computing a lower, fuel-optimal ECON cruise Mach number).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q122",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages",
    "partName": "Section B: Unseen Case-Study Passages (50 MCQs)",
    "question": "[Passage 5: Flight Management System (FMS), 4D-TBO, and Continuous Descent]\nOperations Before departure on a 4-hour flight, pilots initialized the Flight Management System (FMS) with zero-fuel weight, cruising flight level, wind aloft forecasts, and a low Cost Index (CI = 18) to prioritize fuel savings. Approaching the destination hub under 4D Trajectory-Based Operations (4D-TBO), Air Traffic Control uplinked a Required Time of Arrival (RTA) via CPDLC datalink directly into the FMS. The FMS automatically adjusted cruise Mach and calculated an exact Top of Descent (ToD) point to execute an uninterrupted, idle-thrust Continuous Descent Operation (CDO) straight onto the RNP curved approach— saving 420 kg of jet fuel and cutting approach noise by 30 percent.\n\nHow was the Required Time of Arrival (RTA) transmitted from ATC into the cockpit without voice radio confusion?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Via CPDLC (Controller-Pilot Data Link Communications) digital text uplink loaded directly into the FMS"
      },
      {
        "id": "B",
        "text": "By flashing runway lights in Morse code"
      },
      {
        "id": "C",
        "text": "By sending a paper telegram"
      },
      {
        "id": "D",
        "text": "By calling the lead flight attendant"
      }
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Correct answer: A (Via CPDLC (Controller-Pilot Data Link Communications) digital text uplink loaded directly into the FMS).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q123",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages",
    "partName": "Section B: Unseen Case-Study Passages (50 MCQs)",
    "question": "[Passage 5: Flight Management System (FMS), 4D-TBO, and Continuous Descent]\nOperations Before departure on a 4-hour flight, pilots initialized the Flight Management System (FMS) with zero-fuel weight, cruising flight level, wind aloft forecasts, and a low Cost Index (CI = 18) to prioritize fuel savings. Approaching the destination hub under 4D Trajectory-Based Operations (4D-TBO), Air Traffic Control uplinked a Required Time of Arrival (RTA) via CPDLC datalink directly into the FMS. The FMS automatically adjusted cruise Mach and calculated an exact Top of Descent (ToD) point to execute an uninterrupted, idle-thrust Continuous Descent Operation (CDO) straight onto the RNP curved approach— saving 420 kg of jet fuel and cutting approach noise by 30 percent.\n\nWhy does an FMS-guided Continuous Descent Operation (CDO) save 420 kg of fuel compared to conventional \"stair-step\" descents?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Because the aircraft glides at near-idle engine thrust continuously from Top of Descent to final approach without leveling off at intermediate altitudes where high thrust is needed to maintain speed"
      },
      {
        "id": "B",
        "text": "Because CDO turns off all navigation lights"
      },
      {
        "id": "C",
        "text": "Because CDO flies backward against tailwinds"
      },
      {
        "id": "D",
        "text": "Because CDO retracts the wings"
      }
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Correct answer: A (Because the aircraft glides at near-idle engine thrust continuously from Top of Descent to final approach without leveling off at intermediate altitudes where high thrust is needed to maintain speed).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q124",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages",
    "partName": "Section B: Unseen Case-Study Passages (50 MCQs)",
    "question": "[Passage 5: Flight Management System (FMS), 4D-TBO, and Continuous Descent]\nOperations Before departure on a 4-hour flight, pilots initialized the Flight Management System (FMS) with zero-fuel weight, cruising flight level, wind aloft forecasts, and a low Cost Index (CI = 18) to prioritize fuel savings. Approaching the destination hub under 4D Trajectory-Based Operations (4D-TBO), Air Traffic Control uplinked a Required Time of Arrival (RTA) via CPDLC datalink directly into the FMS. The FMS automatically adjusted cruise Mach and calculated an exact Top of Descent (ToD) point to execute an uninterrupted, idle-thrust Continuous Descent Operation (CDO) straight onto the RNP curved approach— saving 420 kg of jet fuel and cutting approach noise by 30 percent.\n\nWhat does the 4th dimension in \"4D Trajectory-Based Operations (4D-TBO)\" represent?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Cabin air pressure"
      },
      {
        "id": "B",
        "text": "Precise Time (Required Time of Arrival at specific 3D waypoints)"
      },
      {
        "id": "C",
        "text": "Engine oil temperature"
      },
      {
        "id": "D",
        "text": "Passenger baggage weight"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Precise Time (Required Time of Arrival at specific 3D waypoints)).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q125",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages",
    "partName": "Section B: Unseen Case-Study Passages (50 MCQs)",
    "question": "[Passage 5: Flight Management System (FMS), 4D-TBO, and Continuous Descent]\nOperations Before departure on a 4-hour flight, pilots initialized the Flight Management System (FMS) with zero-fuel weight, cruising flight level, wind aloft forecasts, and a low Cost Index (CI = 18) to prioritize fuel savings. Approaching the destination hub under 4D Trajectory-Based Operations (4D-TBO), Air Traffic Control uplinked a Required Time of Arrival (RTA) via CPDLC datalink directly into the FMS. The FMS automatically adjusted cruise Mach and calculated an exact Top of Descent (ToD) point to execute an uninterrupted, idle-thrust Continuous Descent Operation (CDO) straight onto the RNP curved approach— saving 420 kg of jet fuel and cutting approach noise by 30 percent.\n\nHow did CDO benefit communities living beneath the airport approach path?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "By keeping the aircraft higher for longer with engines at quiet idle thrust, reducing ground noise levels by ~30%"
      },
      {
        "id": "B",
        "text": "By dropping free headphones"
      },
      {
        "id": "C",
        "text": "By flying at 500 feet for 50 miles"
      },
      {
        "id": "D",
        "text": "It had no effect on noise"
      }
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Correct answer: A (By keeping the aircraft higher for longer with engines at quiet idle thrust, reducing ground noise levels by ~30%).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q126",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages",
    "partName": "Section B: Unseen Case-Study Passages (50 MCQs)",
    "question": "[Passage 6: Integrated Modular Avionics (IMA) & AFDX Switched Ethernet]\nEarlier-generation commercial airliners relied on \"Federated Avionics\"—dozens of separate, dedicated Line Replaceable Units (LRUs) linked by heavy point-to-point ARINC 429 twisted-pair copper wire bundles. On modern composite wide-body jets, engineers transitioned to Integrated Modular Avionics (IMA) interconnected by a dual-redundant 100 Mbps AFDX (ARINC 664 Part 7) deterministic switched Ethernet network. Standardized general-purpose compute modules host isolated software partitions (Display graphics, FMS, Air Data, Cabin Control) under strict ARINC 653 time-and-space partitioning—slashing avionics weight by 350 kg, cutting wiring by 40 percent, and eliminating single-point software fault propagation.\n\nWhat major architectural shift distinguishes Integrated Modular Avionics (IMA) from legacy Federated Avionics?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Replacing all digital screens with mechanical needles"
      },
      {
        "id": "B",
        "text": "Consolidating multiple independent avionics functions onto shared, standardized compute cabinets using strict software partitioning rather than separate dedicated hardware boxes for every subsystem"
      },
      {
        "id": "C",
        "text": "Removing all backup computers"
      },
      {
        "id": "D",
        "text": "Running avionics over public Wi-Fi"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Consolidating multiple independent avionics functions onto shared, standardized compute cabinets using strict software partitioning rather than separate dedicated hardware boxes for every subsystem).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q127",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages",
    "partName": "Section B: Unseen Case-Study Passages (50 MCQs)",
    "question": "[Passage 6: Integrated Modular Avionics (IMA) & AFDX Switched Ethernet]\nEarlier-generation commercial airliners relied on \"Federated Avionics\"—dozens of separate, dedicated Line Replaceable Units (LRUs) linked by heavy point-to-point ARINC 429 twisted-pair copper wire bundles. On modern composite wide-body jets, engineers transitioned to Integrated Modular Avionics (IMA) interconnected by a dual-redundant 100 Mbps AFDX (ARINC 664 Part 7) deterministic switched Ethernet network. Standardized general-purpose compute modules host isolated software partitions (Display graphics, FMS, Air Data, Cabin Control) under strict ARINC 653 time-and-space partitioning—slashing avionics weight by 350 kg, cutting wiring by 40 percent, and eliminating single-point software fault propagation.\n\nWhy is \"ARINC 653 Time-and-Space Partitioning\" essential when running multiple applications on a shared IMA processor?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "It guarantees that a memory leak or CPU hang in a lower-criticality partition (e.g., maintenance logging) can NEVER corrupt memory or steal execution time from a DAL-A safety-critical partition (e.g., Primary Flight Display)"
      },
      {
        "id": "B",
        "text": "It allows pilots to play video games on the PFD"
      },
      {
        "id": "C",
        "text": "It slows down processor clock speed"
      },
      {
        "id": "D",
        "text": "It erases memory every 10 minutes"
      }
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Correct answer: A (It guarantees that a memory leak or CPU hang in a lower-criticality partition (e.g., maintenance logging) can NEVER corrupt memory or steal execution time from a DAL-A safety-critical partition (e.g., Primary Flight Display)).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q128",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages",
    "partName": "Section B: Unseen Case-Study Passages (50 MCQs)",
    "question": "[Passage 6: Integrated Modular Avionics (IMA) & AFDX Switched Ethernet]\nEarlier-generation commercial airliners relied on \"Federated Avionics\"—dozens of separate, dedicated Line Replaceable Units (LRUs) linked by heavy point-to-point ARINC 429 twisted-pair copper wire bundles. On modern composite wide-body jets, engineers transitioned to Integrated Modular Avionics (IMA) interconnected by a dual-redundant 100 Mbps AFDX (ARINC 664 Part 7) deterministic switched Ethernet network. Standardized general-purpose compute modules host isolated software partitions (Display graphics, FMS, Air Data, Cabin Control) under strict ARINC 653 time-and-space partitioning—slashing avionics weight by 350 kg, cutting wiring by 40 percent, and eliminating single-point software fault propagation.\n\nHow does AFDX (ARINC 664 Part 7) improve upon consumer office Ethernet for safety-critical cockpit data?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "It uses wireless radio antennas"
      },
      {
        "id": "B",
        "text": "It enforces deterministic bandwidth allocation (Virtual Links) with guaranteed bounded latency, zero packet collision, and dual-redundant physical networks"
      },
      {
        "id": "C",
        "text": "It transmits data at 10 bits per second"
      },
      {
        "id": "D",
        "text": "It requires no network switches"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (It enforces deterministic bandwidth allocation (Virtual Links) with guaranteed bounded latency, zero packet collision, and dual-redundant physical networks).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q129",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages",
    "partName": "Section B: Unseen Case-Study Passages (50 MCQs)",
    "question": "[Passage 6: Integrated Modular Avionics (IMA) & AFDX Switched Ethernet]\nEarlier-generation commercial airliners relied on \"Federated Avionics\"—dozens of separate, dedicated Line Replaceable Units (LRUs) linked by heavy point-to-point ARINC 429 twisted-pair copper wire bundles. On modern composite wide-body jets, engineers transitioned to Integrated Modular Avionics (IMA) interconnected by a dual-redundant 100 Mbps AFDX (ARINC 664 Part 7) deterministic switched Ethernet network. Standardized general-purpose compute modules host isolated software partitions (Display graphics, FMS, Air Data, Cabin Control) under strict ARINC 653 time-and-space partitioning—slashing avionics weight by 350 kg, cutting wiring by 40 percent, and eliminating single-point software fault propagation.\n\nWhat physical weight and maintenance benefits did IMA + AFDX deliver on the wide-body aircraft?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Saved 350 kg of avionics hardware weight, cut wiring complexity by 40%, and reduced spare-part inventory to standardized modules"
      },
      {
        "id": "B",
        "text": "Added 2,000 kg of copper wire"
      },
      {
        "id": "C",
        "text": "Doubled fuel consumption"
      },
      {
        "id": "D",
        "text": "Increased cockpit noise"
      }
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Correct answer: A (Saved 350 kg of avionics hardware weight, cut wiring complexity by 40%, and reduced spare-part inventory to standardized modules).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q130",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages",
    "partName": "Section B: Unseen Case-Study Passages (50 MCQs)",
    "question": "[Passage 6: Integrated Modular Avionics (IMA) & AFDX Switched Ethernet]\nEarlier-generation commercial airliners relied on \"Federated Avionics\"—dozens of separate, dedicated Line Replaceable Units (LRUs) linked by heavy point-to-point ARINC 429 twisted-pair copper wire bundles. On modern composite wide-body jets, engineers transitioned to Integrated Modular Avionics (IMA) interconnected by a dual-redundant 100 Mbps AFDX (ARINC 664 Part 7) deterministic switched Ethernet network. Standardized general-purpose compute modules host isolated software partitions (Display graphics, FMS, Air Data, Cabin Control) under strict ARINC 653 time-and-space partitioning—slashing avionics weight by 350 kg, cutting wiring by 40 percent, and eliminating single-point software fault propagation.\n\nWhich software certification standard and highest assurance level govern DAL-A flight-critical IMA software?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "ISO 9001 Level 1"
      },
      {
        "id": "B",
        "text": "DO-178C Design Assurance Level A (DAL-A)"
      },
      {
        "id": "C",
        "text": "ASTM C150"
      },
      {
        "id": "D",
        "text": "HTML5 W3C"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (DO-178C Design Assurance Level A (DAL-A)).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q131",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages",
    "partName": "Section B: Unseen Case-Study Passages (50 MCQs)",
    "question": "[Passage 7: Cockpit Ergonomics, Shape Coding, and Quiet Dark Cockpit Philosophy]\nDuring a nighttime cargo flight, an electrical bus fault filled the flight deck with acrid smoke and tripped main dome lighting. Because the cockpit adhered to aviation human-factors engineering, the pilots executed emergency memory actions smoothly without visual confusion: tactile shape-coded controls let them distinguish the wheel-shaped Landing Gear lever from the airfoil-shaped Flap lever immediately by touch; the illuminated red Engine Fire T-handle stood out unmistakably on the Quiet Dark overhead/glareshield panel; and the battery-backed Standby Integrated Instrument System (ISIS) provided crisp attitude, airspeed, and altitude cues until the smoke-evacuation checklist restored clear visibility.\n\nHow did tactile \"Shape Coding\" prevent a catastrophic flap-versus-landing-gear confusion error in the smoke-filled cockpit?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Both levers were placed inside locked boxes"
      },
      {
        "id": "B",
        "text": "The Landing Gear knob was shaped like a round wheel/tire while the Flap lever was shaped like a flat airfoil wing, enabling instant tactile identification without vision"
      },
      {
        "id": "C",
        "text": "Both levers were painted bright green"
      },
      {
        "id": "D",
        "text": "The Flap lever was mounted on the floor"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (The Landing Gear knob was shaped like a round wheel/tire while the Flap lever was shaped like a flat airfoil wing, enabling instant tactile identification without vision).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q132",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages",
    "partName": "Section B: Unseen Case-Study Passages (50 MCQs)",
    "question": "[Passage 7: Cockpit Ergonomics, Shape Coding, and Quiet Dark Cockpit Philosophy]\nDuring a nighttime cargo flight, an electrical bus fault filled the flight deck with acrid smoke and tripped main dome lighting. Because the cockpit adhered to aviation human-factors engineering, the pilots executed emergency memory actions smoothly without visual confusion: tactile shape-coded controls let them distinguish the wheel-shaped Landing Gear lever from the airfoil-shaped Flap lever immediately by touch; the illuminated red Engine Fire T-handle stood out unmistakably on the Quiet Dark overhead/glareshield panel; and the battery-backed Standby Integrated Instrument System (ISIS) provided crisp attitude, airspeed, and altitude cues until the smoke-evacuation checklist restored clear visibility.\n\nHow did the \"Quiet Dark Cockpit Philosophy\" help the crew spot the critical fault immediately?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Because normal systems stay unlit (dark), any illuminated warning/caution pushbutton immediately draws visual attention without competing against dozens of glowing normal status lights"
      },
      {
        "id": "B",
        "text": "Because all warning lights are turned off permanently"
      },
      {
        "id": "C",
        "text": "Because the cockpit has no overhead buttons"
      },
      {
        "id": "D",
        "text": "Because loud music plays during normal cruise"
      }
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Correct answer: A (Because normal systems stay unlit (dark), any illuminated warning/caution pushbutton immediately draws visual attention without competing against dozens of glowing normal status lights).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q133",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages",
    "partName": "Section B: Unseen Case-Study Passages (50 MCQs)",
    "question": "[Passage 7: Cockpit Ergonomics, Shape Coding, and Quiet Dark Cockpit Philosophy]\nDuring a nighttime cargo flight, an electrical bus fault filled the flight deck with acrid smoke and tripped main dome lighting. Because the cockpit adhered to aviation human-factors engineering, the pilots executed emergency memory actions smoothly without visual confusion: tactile shape-coded controls let them distinguish the wheel-shaped Landing Gear lever from the airfoil-shaped Flap lever immediately by touch; the illuminated red Engine Fire T-handle stood out unmistakably on the Quiet Dark overhead/glareshield panel; and the battery-backed Standby Integrated Instrument System (ISIS) provided crisp attitude, airspeed, and altitude cues until the smoke-evacuation checklist restored clear visibility.\n\nWhich backup cockpit instrument kept attitude, airspeed, and altitude visible when main electrical buses tripped?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "The passenger entertainment screen"
      },
      {
        "id": "B",
        "text": "The self-contained, battery-powered Standby Integrated Instrument System (ISIS)"
      },
      {
        "id": "C",
        "text": "The weather radar screen"
      },
      {
        "id": "D",
        "text": "The galley coffee timer"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (The self-contained, battery-powered Standby Integrated Instrument System (ISIS)).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q134",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages",
    "partName": "Section B: Unseen Case-Study Passages (50 MCQs)",
    "question": "[Passage 7: Cockpit Ergonomics, Shape Coding, and Quiet Dark Cockpit Philosophy]\nDuring a nighttime cargo flight, an electrical bus fault filled the flight deck with acrid smoke and tripped main dome lighting. Because the cockpit adhered to aviation human-factors engineering, the pilots executed emergency memory actions smoothly without visual confusion: tactile shape-coded controls let them distinguish the wheel-shaped Landing Gear lever from the airfoil-shaped Flap lever immediately by touch; the illuminated red Engine Fire T-handle stood out unmistakably on the Quiet Dark overhead/glareshield panel; and the battery-backed Standby Integrated Instrument System (ISIS) provided crisp attitude, airspeed, and altitude cues until the smoke-evacuation checklist restored clear visibility.\n\nWhat emergency device deploys automatically or manually if all engine generators and APU fail completely in flight?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "The Ram Air Turbine (RAT)"
      },
      {
        "id": "B",
        "text": "The passenger oxygen generator"
      },
      {
        "id": "C",
        "text": "The thrust reverser doors"
      },
      {
        "id": "D",
        "text": "The cargo smoke detector"
      }
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Correct answer: A (The Ram Air Turbine (RAT)).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q135",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages",
    "partName": "Section B: Unseen Case-Study Passages (50 MCQs)",
    "question": "[Passage 7: Cockpit Ergonomics, Shape Coding, and Quiet Dark Cockpit Philosophy]\nDuring a nighttime cargo flight, an electrical bus fault filled the flight deck with acrid smoke and tripped main dome lighting. Because the cockpit adhered to aviation human-factors engineering, the pilots executed emergency memory actions smoothly without visual confusion: tactile shape-coded controls let them distinguish the wheel-shaped Landing Gear lever from the airfoil-shaped Flap lever immediately by touch; the illuminated red Engine Fire T-handle stood out unmistakably on the Quiet Dark overhead/glareshield panel; and the battery-backed Standby Integrated Instrument System (ISIS) provided crisp attitude, airspeed, and altitude cues until the smoke-evacuation checklist restored clear visibility.\n\nWhy are emergency cockpit oxygen masks designed as \"quick-donning\" harnesses?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "To save storage space in pockets"
      },
      {
        "id": "B",
        "text": "Because Time of Useful Consciousness at 35,000–40,000 ft during depressurization or smoke is only 15–30 seconds, requiring one-handed donning in under 5 seconds"
      },
      {
        "id": "C",
        "text": "To filter out radio static"
      },
      {
        "id": "D",
        "text": "To cool the pilots' faces"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Because Time of Useful Consciousness at 35,000–40,000 ft during depressurization or smoke is only 15–30 seconds, requiring one-handed donning in under 5 seconds).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q136",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages",
    "partName": "Section B: Unseen Case-Study Passages (50 MCQs)",
    "question": "[Passage 8: Runway Incursion Prevention — Airport Moving Maps, RAAS, and Brake-to-]\nVacate Low-visibility fog at complex international airports with intersecting runways and taxiways poses a high risk of Runway Incursions—historically responsible for aviation's deadliest ground collisions. Modern flight decks combat ground confusion through three synergistic technologies: (1) an Airport Moving Map (AMM) on the Navigation Display showing own-ship GPS position, taxiway labels, and live ADS-B ground traffic; (2) the Runway Awareness and Advisory System (RAAS), which speaks \"Approaching Runway 09 Right\" before crossing any hold-short line; and (3) Brake-to-Vacate (BTV), which modulates landing autobrakes smoothly to exit at the pre-selected taxiway—cutting runway occupancy time by 25 percent.\n\nHow does the Airport Moving Map (AMM) prevent pilots from getting lost on complex taxiways in dense fog?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "By projecting green lasers onto the asphalt outside"
      },
      {
        "id": "B",
        "text": "By displaying a live, GPS-centered high-resolution airport chart on the Navigation Display showing exact own-ship position, taxiway designators, and surrounding ADS-B vehicles"
      },
      {
        "id": "C",
        "text": "By steering the nose wheel automatically via satellite"
      },
      {
        "id": "D",
        "text": "By turning off all taxiway lights"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (By displaying a live, GPS-centered high-resolution airport chart on the Navigation Display showing exact own-ship position, taxiway designators, and surrounding ADS-B vehicles).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q137",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages",
    "partName": "Section B: Unseen Case-Study Passages (50 MCQs)",
    "question": "[Passage 8: Runway Incursion Prevention — Airport Moving Maps, RAAS, and Brake-to-]\nVacate Low-visibility fog at complex international airports with intersecting runways and taxiways poses a high risk of Runway Incursions—historically responsible for aviation's deadliest ground collisions. Modern flight decks combat ground confusion through three synergistic technologies: (1) an Airport Moving Map (AMM) on the Navigation Display showing own-ship GPS position, taxiway labels, and live ADS-B ground traffic; (2) the Runway Awareness and Advisory System (RAAS), which speaks \"Approaching Runway 09 Right\" before crossing any hold-short line; and (3) Brake-to-Vacate (BTV), which modulates landing autobrakes smoothly to exit at the pre-selected taxiway—cutting runway occupancy time by 25 percent.\n\nWhat automated safety callout does RAAS (Runway Awareness and Advisory System) provide when taxiing near an active runway?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "\"Cabin crew prepare for landing\""
      },
      {
        "id": "B",
        "text": "A clear synthetic voice alert announcing \"Approaching Runway [Number]\" prior to crossing hold-short bars, plus alerts if attempting takeoff from a taxiway"
      },
      {
        "id": "C",
        "text": "\"Pull up, terrain ahead\""
      },
      {
        "id": "D",
        "text": "\"Traffic, traffic\""
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (A clear synthetic voice alert announcing \"Approaching Runway [Number]\" prior to crossing hold-short bars, plus alerts if attempting takeoff from a taxiway).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q138",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages",
    "partName": "Section B: Unseen Case-Study Passages (50 MCQs)",
    "question": "[Passage 8: Runway Incursion Prevention — Airport Moving Maps, RAAS, and Brake-to-]\nVacate Low-visibility fog at complex international airports with intersecting runways and taxiways poses a high risk of Runway Incursions—historically responsible for aviation's deadliest ground collisions. Modern flight decks combat ground confusion through three synergistic technologies: (1) an Airport Moving Map (AMM) on the Navigation Display showing own-ship GPS position, taxiway labels, and live ADS-B ground traffic; (2) the Runway Awareness and Advisory System (RAAS), which speaks \"Approaching Runway 09 Right\" before crossing any hold-short line; and (3) Brake-to-Vacate (BTV), which modulates landing autobrakes smoothly to exit at the pre-selected taxiway—cutting runway occupancy time by 25 percent.\n\nHow does Brake-to-Vacate (BTV) improve both airport runway capacity and brake longevity?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "By slamming maximum emergency brakes immediately at touchdown"
      },
      {
        "id": "B",
        "text": "By computing optimal deceleration profiles to reach comfortable taxiway exit speed precisely at the pilot-selected exit turnoff—avoiding unnecessary harsh braking and cutting runway occupancy time by 25%"
      },
      {
        "id": "C",
        "text": "By deploying parachutes behind the tail"
      },
      {
        "id": "D",
        "text": "By landing without using wheel brakes"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (By computing optimal deceleration profiles to reach comfortable taxiway exit speed precisely at the pilot-selected exit turnoff—avoiding unnecessary harsh braking and cutting runway occupancy time by 25%).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q139",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages",
    "partName": "Section B: Unseen Case-Study Passages (50 MCQs)",
    "question": "[Passage 8: Runway Incursion Prevention — Airport Moving Maps, RAAS, and Brake-to-]\nVacate Low-visibility fog at complex international airports with intersecting runways and taxiways poses a high risk of Runway Incursions—historically responsible for aviation's deadliest ground collisions. Modern flight decks combat ground confusion through three synergistic technologies: (1) an Airport Moving Map (AMM) on the Navigation Display showing own-ship GPS position, taxiway labels, and live ADS-B ground traffic; (2) the Runway Awareness and Advisory System (RAAS), which speaks \"Approaching Runway 09 Right\" before crossing any hold-short line; and (3) Brake-to-Vacate (BTV), which modulates landing autobrakes smoothly to exit at the pre-selected taxiway—cutting runway occupancy time by 25 percent.\n\nWhich complementary system warns pilots if a contaminated icy runway is too short for the aircraft's current landing energy?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "ROPS (Runway Overrun Prevention System)"
      },
      {
        "id": "B",
        "text": "SELCAL"
      },
      {
        "id": "C",
        "text": "Yaw Damper"
      },
      {
        "id": "D",
        "text": "Mach Trim"
      }
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Correct answer: A (ROPS (Runway Overrun Prevention System)).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q140",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages",
    "partName": "Section B: Unseen Case-Study Passages (50 MCQs)",
    "question": "[Passage 8: Runway Incursion Prevention — Airport Moving Maps, RAAS, and Brake-to-]\nVacate Low-visibility fog at complex international airports with intersecting runways and taxiways poses a high risk of Runway Incursions—historically responsible for aviation's deadliest ground collisions. Modern flight decks combat ground confusion through three synergistic technologies: (1) an Airport Moving Map (AMM) on the Navigation Display showing own-ship GPS position, taxiway labels, and live ADS-B ground traffic; (2) the Runway Awareness and Advisory System (RAAS), which speaks \"Approaching Runway 09 Right\" before crossing any hold-short line; and (3) Brake-to-Vacate (BTV), which modulates landing autobrakes smoothly to exit at the pre-selected taxiway—cutting runway occupancy time by 25 percent.\n\nHow are nearby ground support vehicles and taxiing aircraft displayed on the cockpit Airport Moving Map?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Via ADS-B / Mode-S surface surveillance broadcasts"
      },
      {
        "id": "B",
        "text": "Via sonar echoes"
      },
      {
        "id": "C",
        "text": "Via barometric altimeters"
      },
      {
        "id": "D",
        "text": "Via pitot tubes"
      }
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Correct answer: A (Via ADS-B / Mode-S surface surveillance broadcasts).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q141",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages",
    "partName": "Section B: Unseen Case-Study Passages (50 MCQs)",
    "question": "[Passage 9: Avionics Cybersecurity & Network Domain Separation]\nAs commercial airliners integrate high-speed Ka-band satellite passenger Wi-Fi, Electronic Flight Bags (EFBs), and wireless ACARS/maintenance datalinks, regulators enforce strict Avionics Cybersecurity standards (DO-326A / ED-202A). Cockpit engineers segregate aircraft networks into isolated security domains: the safety-critical Aircraft Control Domain (ACD — hosting flight controls, FMS, and cockpit displays) is separated from the Airline Information Services Domain and Passenger Entertainment Domain via hardware unidirectional data diodes and certified firewall gateways. Furthermore, every monthly AIRAC navigation database and avionics software load requires cryptographic digital signature verification before installation.\n\nHow do aircraft network architects prevent a compromised passenger Wi-Fi device from accessing safety-critical cockpit flight controls?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "By banning laptops from passenger cabins"
      },
      {
        "id": "B",
        "text": "By isolating the Aircraft Control Domain (ACD) from Passenger Entertainment domains using physical network segregation, certified firewalls, and one-way hardware data diodes"
      },
      {
        "id": "C",
        "text": "By changing the Wi-Fi password every hour"
      },
      {
        "id": "D",
        "text": "By turning off cockpit displays during cruise"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (By isolating the Aircraft Control Domain (ACD) from Passenger Entertainment domains using physical network segregation, certified firewalls, and one-way hardware data diodes).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q142",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages",
    "partName": "Section B: Unseen Case-Study Passages (50 MCQs)",
    "question": "[Passage 9: Avionics Cybersecurity & Network Domain Separation]\nAs commercial airliners integrate high-speed Ka-band satellite passenger Wi-Fi, Electronic Flight Bags (EFBs), and wireless ACARS/maintenance datalinks, regulators enforce strict Avionics Cybersecurity standards (DO-326A / ED-202A). Cockpit engineers segregate aircraft networks into isolated security domains: the safety-critical Aircraft Control Domain (ACD — hosting flight controls, FMS, and cockpit displays) is separated from the Airline Information Services Domain and Passenger Entertainment Domain via hardware unidirectional data diodes and certified firewall gateways. Furthermore, every monthly AIRAC navigation database and avionics software load requires cryptographic digital signature verification before installation.\n\nWhat does a \"Hardware Unidirectional Data Diode\" enforce between cockpit avionics and external maintenance/EFB networks?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "It allows read-only telemetry data to flow OUT of avionics for diagnostics while physically making it impossible for external commands to flow IN"
      },
      {
        "id": "B",
        "text": "It doubles Wi-Fi download speeds"
      },
      {
        "id": "C",
        "text": "It encrypts passenger movies"
      },
      {
        "id": "D",
        "text": "It blocks all GPS satellite signals"
      }
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Correct answer: A (It allows read-only telemetry data to flow OUT of avionics for diagnostics while physically making it impossible for external commands to flow IN).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q143",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages",
    "partName": "Section B: Unseen Case-Study Passages (50 MCQs)",
    "question": "[Passage 9: Avionics Cybersecurity & Network Domain Separation]\nAs commercial airliners integrate high-speed Ka-band satellite passenger Wi-Fi, Electronic Flight Bags (EFBs), and wireless ACARS/maintenance datalinks, regulators enforce strict Avionics Cybersecurity standards (DO-326A / ED-202A). Cockpit engineers segregate aircraft networks into isolated security domains: the safety-critical Aircraft Control Domain (ACD — hosting flight controls, FMS, and cockpit displays) is separated from the Airline Information Services Domain and Passenger Entertainment Domain via hardware unidirectional data diodes and certified firewall gateways. Furthermore, every monthly AIRAC navigation database and avionics software load requires cryptographic digital signature verification before installation.\n\nHow does the FMS protect against tampered or corrupted monthly AIRAC navigation database uploads?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "By checking file size manually"
      },
      {
        "id": "B",
        "text": "By verifying cryptographic digital signatures (PKI) before loading any software or navigation database into airborne LRUs"
      },
      {
        "id": "C",
        "text": "By printing all waypoints on paper"
      },
      {
        "id": "D",
        "text": "By disabling LNAV"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (By verifying cryptographic digital signatures (PKI) before loading any software or navigation database into airborne LRUs).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q144",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages",
    "partName": "Section B: Unseen Case-Study Passages (50 MCQs)",
    "question": "[Passage 9: Avionics Cybersecurity & Network Domain Separation]\nAs commercial airliners integrate high-speed Ka-band satellite passenger Wi-Fi, Electronic Flight Bags (EFBs), and wireless ACARS/maintenance datalinks, regulators enforce strict Avionics Cybersecurity standards (DO-326A / ED-202A). Cockpit engineers segregate aircraft networks into isolated security domains: the safety-critical Aircraft Control Domain (ACD — hosting flight controls, FMS, and cockpit displays) is separated from the Airline Information Services Domain and Passenger Entertainment Domain via hardware unidirectional data diodes and certified firewall gateways. Furthermore, every monthly AIRAC navigation database and avionics software load requires cryptographic digital signature verification before installation.\n\nWhich aviation cybersecurity certification standard governs airborne system security risk assessment and protection?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "DO-326A / ED-202A"
      },
      {
        "id": "B",
        "text": "ISO 14001"
      },
      {
        "id": "C",
        "text": "ICAO Annex 9"
      },
      {
        "id": "D",
        "text": "FAA Part 107"
      }
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Correct answer: A (DO-326A / ED-202A).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q145",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages",
    "partName": "Section B: Unseen Case-Study Passages (50 MCQs)",
    "question": "[Passage 9: Avionics Cybersecurity & Network Domain Separation]\nAs commercial airliners integrate high-speed Ka-band satellite passenger Wi-Fi, Electronic Flight Bags (EFBs), and wireless ACARS/maintenance datalinks, regulators enforce strict Avionics Cybersecurity standards (DO-326A / ED-202A). Cockpit engineers segregate aircraft networks into isolated security domains: the safety-critical Aircraft Control Domain (ACD — hosting flight controls, FMS, and cockpit displays) is separated from the Airline Information Services Domain and Passenger Entertainment Domain via hardware unidirectional data diodes and certified firewall gateways. Furthermore, every monthly AIRAC navigation database and avionics software load requires cryptographic digital signature verification before installation.\n\nWhy must portable Electronic Flight Bag (EFB) tablets used by pilots be secured in certified cockpit mounts and isolated from primary flight control buses?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "To prevent loose tablets from becoming dangerous projectiles in turbulence and ensure commercial off- the-shelf tablets cannot inject uncertified data into flight-critical avionics"
      },
      {
        "id": "B",
        "text": "Because tablets interfere with magnetic compasses from 10 meters away"
      },
      {
        "id": "C",
        "text": "Because tablets weigh 50 kg"
      },
      {
        "id": "D",
        "text": "To prevent passengers from seeing pilot charts"
      }
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Correct answer: A (To prevent loose tablets from becoming dangerous projectiles in turbulence and ensure commercial off- the-shelf tablets cannot inject uncertified data into flight-critical avionics).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q146",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages",
    "partName": "Section B: Unseen Case-Study Passages (50 MCQs)",
    "question": "[Passage 10: Next-Generation Adaptive Cockpits, Garmin Autoland, and Eye-Tracking]\nResearch into Reduced-Crew Operations and General Aviation safety has produced autonomous cockpit assistance systems capable of saving lives during sudden pilot incapacitation. In aircraft equipped with Emergency Autoland, if a pilot suffers a medical emergency or fails to respond to automated incapacitation checks, the system engages autonomously—selecting the optimal airport based on runway length, wind, terrain, and fuel; broadcasting emergency squawk 7700 and automated voice radio messages to ATC; flying a coupled approach; flaring, landing, braking to a full stop on the centerline; and shutting down engines. Concurrently, experimental commercial cockpits integrate inward-facing eye-tracking sensors to monitor pilot gaze distribution and fatigue, dynamically decluttering non-essential alerts during peak workload.\n\nWhich variables does an Emergency Autoland cockpit computer evaluate automatically when selecting a diversion airport?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Hotel star ratings and airport duty-free shops"
      },
      {
        "id": "B",
        "text": "Runway length/surface, prevailing crosswinds, surrounding terrain clearance, weather conditions, and remaining fuel range"
      },
      {
        "id": "C",
        "text": "Ticket prices at the destination"
      },
      {
        "id": "D",
        "text": "Airline frequent flyer lounges"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Runway length/surface, prevailing crosswinds, surrounding terrain clearance, weather conditions, and remaining fuel range).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q147",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages",
    "partName": "Section B: Unseen Case-Study Passages (50 MCQs)",
    "question": "[Passage 10: Next-Generation Adaptive Cockpits, Garmin Autoland, and Eye-Tracking]\nResearch into Reduced-Crew Operations and General Aviation safety has produced autonomous cockpit assistance systems capable of saving lives during sudden pilot incapacitation. In aircraft equipped with Emergency Autoland, if a pilot suffers a medical emergency or fails to respond to automated incapacitation checks, the system engages autonomously—selecting the optimal airport based on runway length, wind, terrain, and fuel; broadcasting emergency squawk 7700 and automated voice radio messages to ATC; flying a coupled approach; flaring, landing, braking to a full stop on the centerline; and shutting down engines. Concurrently, experimental commercial cockpits integrate inward-facing eye-tracking sensors to monitor pilot gaze distribution and fatigue, dynamically decluttering non-essential alerts during peak workload.\n\nHow does Emergency Autoland alert Air Traffic Control and nearby aircraft during an automated diversion?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "By flashing landing lights"
      },
      {
        "id": "B",
        "text": "By automatically setting transponder code 7700 (Emergency) and transmitting synthesized automated VHF voice position/intent broadcasts on ATC frequencies"
      },
      {
        "id": "C",
        "text": "By dropping paper notes out the window"
      },
      {
        "id": "D",
        "text": "By shutting off all radios"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (By automatically setting transponder code 7700 (Emergency) and transmitting synthesized automated VHF voice position/intent broadcasts on ATC frequencies).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q148",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages",
    "partName": "Section B: Unseen Case-Study Passages (50 MCQs)",
    "question": "[Passage 10: Next-Generation Adaptive Cockpits, Garmin Autoland, and Eye-Tracking]\nResearch into Reduced-Crew Operations and General Aviation safety has produced autonomous cockpit assistance systems capable of saving lives during sudden pilot incapacitation. In aircraft equipped with Emergency Autoland, if a pilot suffers a medical emergency or fails to respond to automated incapacitation checks, the system engages autonomously—selecting the optimal airport based on runway length, wind, terrain, and fuel; broadcasting emergency squawk 7700 and automated voice radio messages to ATC; flying a coupled approach; flaring, landing, braking to a full stop on the centerline; and shutting down engines. Concurrently, experimental commercial cockpits integrate inward-facing eye-tracking sensors to monitor pilot gaze distribution and fatigue, dynamically decluttering non-essential alerts during peak workload.\n\nHow do inward-facing eye-tracking cameras enhance safety in next-generation adaptive flight decks?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "By recording pilots for social media"
      },
      {
        "id": "B",
        "text": "By detecting missed instrument scan items, cognitive overload, or micro-sleep fatigue—enabling the cockpit to highlight critical FMA changes or declutter secondary alerts"
      },
      {
        "id": "C",
        "text": "By replacing the Attitude Indicator"
      },
      {
        "id": "D",
        "text": "By adjusting cabin seat recline"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (By detecting missed instrument scan items, cognitive overload, or micro-sleep fatigue—enabling the cockpit to highlight critical FMA changes or declutter secondary alerts).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q149",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages",
    "partName": "Section B: Unseen Case-Study Passages (50 MCQs)",
    "question": "[Passage 10: Next-Generation Adaptive Cockpits, Garmin Autoland, and Eye-Tracking]\nResearch into Reduced-Crew Operations and General Aviation safety has produced autonomous cockpit assistance systems capable of saving lives during sudden pilot incapacitation. In aircraft equipped with Emergency Autoland, if a pilot suffers a medical emergency or fails to respond to automated incapacitation checks, the system engages autonomously—selecting the optimal airport based on runway length, wind, terrain, and fuel; broadcasting emergency squawk 7700 and automated voice radio messages to ATC; flying a coupled approach; flaring, landing, braking to a full stop on the centerline; and shutting down engines. Concurrently, experimental commercial cockpits integrate inward-facing eye-tracking sensors to monitor pilot gaze distribution and fatigue, dynamically decluttering non-essential alerts during peak workload.\n\nWhat happens after Emergency Autoland touches down on the runway?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "It immediately takes off again"
      },
      {
        "id": "B",
        "text": "It maintains centerline tracking, applies autobrakes to bring the aircraft to a complete stop, and shuts down the engines so rescue crews can approach safely"
      },
      {
        "id": "C",
        "text": "It taxis into the terminal building"
      },
      {
        "id": "D",
        "text": "It turns off all navigation lights"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (It maintains centerline tracking, applies autobrakes to bring the aircraft to a complete stop, and shuts down the engines so rescue crews can approach safely).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aso322-q150",
    "subjectCode": "ASO-322",
    "subjectName": "Cockpit Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages",
    "partName": "Section B: Unseen Case-Study Passages (50 MCQs)",
    "question": "[Passage 10: Next-Generation Adaptive Cockpits, Garmin Autoland, and Eye-Tracking]\nResearch into Reduced-Crew Operations and General Aviation safety has produced autonomous cockpit assistance systems capable of saving lives during sudden pilot incapacitation. In aircraft equipped with Emergency Autoland, if a pilot suffers a medical emergency or fails to respond to automated incapacitation checks, the system engages autonomously—selecting the optimal airport based on runway length, wind, terrain, and fuel; broadcasting emergency squawk 7700 and automated voice radio messages to ATC; flying a coupled approach; flaring, landing, braking to a full stop on the centerline; and shutting down engines. Concurrently, experimental commercial cockpits integrate inward-facing eye-tracking sensors to monitor pilot gaze distribution and fatigue, dynamically decluttering non-essential alerts during peak workload.\n\nWhat core design philosophy is demonstrated by Emergency Autoland and adaptive cockpit decluttering?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Human-centered safety automation—acting as an intelligent, transparent safety net that supports human pilots under high workload and assumes full recovery authority only if human incapacitation occurs"
      },
      {
        "id": "B",
        "text": "Eliminating all pilot training"
      },
      {
        "id": "C",
        "text": "Making cockpits more complex to operate"
      },
      {
        "id": "D",
        "text": "Removing manual override switches Complete"
      }
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Correct answer: A (Human-centered safety automation—acting as an intelligent, transparent safety net that supports human pilots under high workload and assumes full recovery authority only if human incapacitation occurs).",
    "difficulty": "medium",
    "status": "approved"
  }
]
