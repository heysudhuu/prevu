import type { CbtQuestion } from '../types'

export const AEO381_QUESTIONS: CbtQuestion[] = [
  {
    "id": "aeo381-q1",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Coursera Graded] According to the SAE J3016 standard for driving automation, which level requires a human driver to remain constantly engaged and supervise all active driver-assistance features (such as Adaptive Cruise Control plus Lane Centering)?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "SAE Level 0 (No Driving Automation)"
      },
      {
        "id": "B",
        "text": "SAE Level 2 (Partial Driving Automation)"
      },
      {
        "id": "C",
        "text": "SAE Level 4 (High Driving Automation)"
      },
      {
        "id": "D",
        "text": "SAE Level 5 (Full Driving Automation)"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (SAE Level 2 (Partial Driving Automation)).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q2",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Coursera Graded] What is the key operational distinction between SAE Level 3 (Conditional Automation) and SAE Level 4 (High Automation)?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Level 3 vehicles have no steering wheel, whereas Level 4 vehicles require pedals"
      },
      {
        "id": "B",
        "text": "At Level 3, the human driver must be ready to take over as a fallback when requested by the system; at Level 4, the vehicle can achieve a Minimal Risk Condition (MRC) autonomously within its Operational Design Domain (ODD) without human intervention"
      },
      {
        "id": "C",
        "text": "Level 3 operates only on highways, whereas Level 4 operates only in parking garages"
      },
      {
        "id": "D",
        "text": "Level 3 uses LiDAR, whereas Level 4 uses only ultrasonic sensors"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (At Level 3, the human driver must be ready to take over as a fallback when requested by the system; at Level 4, the vehicle can achieve a Minimal Risk Condition (MRC) autonomously within its Operational Design Domain (ODD) without human intervention).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q3",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "In autonomous driving terminology, what does \"Operational Design Domain (ODD)\" define?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "The maximum battery capacity of an electric autonomous vehicle"
      },
      {
        "id": "B",
        "text": "The specific operating conditions under which a given driving automation system is designed to function safely, including road types, speed range, weather, lighting, and geographic boundaries"
      },
      {
        "id": "C",
        "text": "The cloud server IP address used for over-the-air updates"
      },
      {
        "id": "D",
        "text": "The aerodynamic drag coefficient of the vehicle chassis"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (The specific operating conditions under which a given driving automation system is designed to function safely, including road types, speed range, weather, lighting, and geographic boundaries).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q4",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Coursera Graded] What is the Dynamic Driving Task (DDT) as defined in SAE J3016?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Trip scheduling and destination selection only"
      },
      {
        "id": "B",
        "text": "All real-time operational and tactical functions required to operate a vehicle in on-road traffic, including lateral control, longitudinal control, and Object and Event Detection and Response (OEDR)"
      },
      {
        "id": "C",
        "text": "Routine oil changes and tire rotation"
      },
      {
        "id": "D",
        "text": "Passenger entertainment selection"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (All real-time operational and tactical functions required to operate a vehicle in on-road traffic, including lateral control, longitudinal control, and Object and Event Detection and Response (OEDR)).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q5",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "In a modular self-driving software stack, which module is directly responsible for converting raw sensor streams into detected lanes, traffic lights, pedestrians, and tracked 3D bounding boxes?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Low-Level Actuation Controller"
      },
      {
        "id": "B",
        "text": "Perception Module"
      },
      {
        "id": "C",
        "text": "Global Route Planner"
      },
      {
        "id": "D",
        "text": "CAN Bus Diagnostic Logger"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Perception Module).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q6",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is the primary functional sequence of the standard autonomous driving software architecture?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Control → Planning → Perception → Sensing"
      },
      {
        "id": "B",
        "text": "Sensing → Perception & Localization → Planning (Mission, Behavioral, Local) → Control"
      },
      {
        "id": "C",
        "text": "Planning → Control → Sensing → Localization"
      },
      {
        "id": "D",
        "text": "Localization → Actuation → Sensing → Behavioral Planning"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Sensing → Perception & Localization → Planning (Mission, Behavioral, Local) → Control).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q7",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Coursera Graded] Which sensor operates on the Time-of-Flight (ToF) principle using pulsed near-infrared laser beams (typically 905 nm or 1550 nm) to construct a dense 3D point cloud of the environment?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "FMCW Automotive Radar"
      },
      {
        "id": "B",
        "text": "LiDAR (Light Detection and Ranging)"
      },
      {
        "id": "C",
        "text": "Monocular RGB Camera"
      },
      {
        "id": "D",
        "text": "Wheel Odometry Encoder"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (LiDAR (Light Detection and Ranging)).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q8",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Coursera Graded] Why do autonomous vehicles combine Radar with Cameras and LiDAR rather than relying solely on optical sensors?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Radar has higher angular pixel resolution than 4K cameras"
      },
      {
        "id": "B",
        "text": "Radar directly measures relative radial velocity via the Doppler effect and remains robust in heavy rain, fog, snow, and dust where cameras and LiDAR degrade"
      },
      {
        "id": "C",
        "text": "Radar can read text on highway traffic signs"
      },
      {
        "id": "D",
        "text": "Radar requires zero electrical power"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Radar directly measures relative radial velocity via the Doppler effect and remains robust in heavy rain, fog, snow, and dust where cameras and LiDAR degrade).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q9",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "Which automotive radar frequency band is globally standardized for high-resolution long-range and short-range autonomous driving perception?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "2.4 GHz"
      },
      {
        "id": "B",
        "text": "77 GHz (76–81 GHz millimeter-wave band)"
      },
      {
        "id": "C",
        "text": "5.8 GHz"
      },
      {
        "id": "D",
        "text": "900 MHz"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (77 GHz (76–81 GHz millimeter-wave band)).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q10",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is a primary limitation of passive monocular RGB cameras in self-driving perception?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "They cannot distinguish colors of traffic lights"
      },
      {
        "id": "B",
        "text": "They lack direct metric depth measurement from a single frame and suffer performance drops in low light, sun glare, and adverse weather"
      },
      {
        "id": "C",
        "text": "They consume more power than spinning 64-beam LiDARs"
      },
      {
        "id": "D",
        "text": "They cannot detect painted lane markings"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (They lack direct metric depth measurement from a single frame and suffer performance drops in low light, sun glare, and adverse weather).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q11",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Coursera Graded] In stereo vision depth estimation, how is the depth (Z) of a matched feature point calculated from disparity (d), focal length (f), and camera baseline (b)?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Z = (f × d) / b"
      },
      {
        "id": "B",
        "text": "Z = (f × b) / d"
      },
      {
        "id": "C",
        "text": "Z = (b × d) / f"
      },
      {
        "id": "D",
        "text": "Z = f + b + d"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Z = (f × b) / d).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q12",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is the purpose of \"Extrinsic Calibration\" between a LiDAR sensor and a front-facing camera?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Adjusting the camera lens aperture and ISO sensitivity"
      },
      {
        "id": "B",
        "text": "Determining the exact 6-DoF rigid-body transformation (3D rotation matrix R and 3D translation vector t) relating the LiDAR coordinate frame to the camera coordinate frame"
      },
      {
        "id": "C",
        "text": "Cleaning dust from the LiDAR glass cover"
      },
      {
        "id": "D",
        "text": "Setting the CAN bus baud rate"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Determining the exact 6-DoF rigid-body transformation (3D rotation matrix R and 3D translation vector t) relating the LiDAR coordinate frame to the camera coordinate frame).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q13",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What does \"Intrinsic Calibration\" of an onboard camera determine?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "The GPS latitude and longitude of the vehicle"
      },
      {
        "id": "B",
        "text": "Internal camera parameters including focal length (fx, fy), optical principal point (cx, cy), and lens radial/tangential distortion coefficients"
      },
      {
        "id": "C",
        "text": "The distance between the front and rear axles"
      },
      {
        "id": "D",
        "text": "The tire cornering stiffness"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Internal camera parameters including focal length (fx, fy), optical principal point (cx, cy), and lens radial/tangential distortion coefficients).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q14",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Coursera Graded] In the Pinhole Camera Model, what happens to the projected image size of an object as its distance Z along the optical axis doubles?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Its projected pixel height doubles"
      },
      {
        "id": "B",
        "text": "Its projected pixel height is halved (inversely proportional to Z)"
      },
      {
        "id": "C",
        "text": "Its projected pixel height remains constant"
      },
      {
        "id": "D",
        "text": "Its projected pixel height quadruples"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Its projected pixel height is halved (inversely proportional to Z)).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q15",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is the function of an Inertial Measurement Unit (IMU) in vehicle state estimation?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Measuring atmospheric barometric pressure only"
      },
      {
        "id": "B",
        "text": "Measuring high-frequency 3-axis linear accelerations (via accelerometers) and 3-axis angular rates (via gyroscopes)"
      },
      {
        "id": "C",
        "text": "Detecting lane lines at 100 meters"
      },
      {
        "id": "D",
        "text": "Controlling brake caliper hydraulic pressure"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Measuring high-frequency 3-axis linear accelerations (via accelerometers) and 3-axis angular rates (via gyroscopes)).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q16",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "Why cannot an autonomous vehicle rely purely on dead-reckoning integration of IMU and wheel encoder data for long-term localization?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "IMUs only work when the vehicle is stationary"
      },
      {
        "id": "B",
        "text": "Small sensor biases, noise, and wheel slip accumulate over time, causing unbounded position drift"
      },
      {
        "id": "C",
        "text": "Wheel encoders operate only at speeds above 100 km/h"
      },
      {
        "id": "D",
        "text": "IMUs require constant internet connectivity"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Small sensor biases, noise, and wheel slip accumulate over time, causing unbounded position drift).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q17",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Coursera Graded] How does Real-Time Kinematic (RTK) GNSS improve standard GPS positioning accuracy for autonomous vehicles?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "By using carrier-phase measurements and real-time differential corrections from a nearby known base station to achieve centimeter-level accuracy"
      },
      {
        "id": "B",
        "text": "By increasing satellite orbital altitude"
      },
      {
        "id": "C",
        "text": "By turning off atmospheric error models"
      },
      {
        "id": "D",
        "text": "By relying solely on cellular Wi-Fi triangulation"
      }
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Correct answer: A (By using carrier-phase measurements and real-time differential corrections from a nearby known base station to achieve centimeter-level accuracy).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q18",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "Why does GNSS/GPS localization degrade severely in dense urban canyons, tunnels, and under overpasses?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Satellite clocks stop ticking near tall buildings"
      },
      {
        "id": "B",
        "text": "Signal blockage (loss of satellite line-of-sight) and multipath reflections off glass/concrete buildings corrupt pseudorange measurements"
      },
      {
        "id": "C",
        "text": "Vehicle batteries discharge faster in tunnels"
      },
      {
        "id": "D",
        "text": "LiDAR lasers jam GPS frequencies"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Signal blockage (loss of satellite line-of-sight) and multipath reflections off glass/concrete buildings corrupt pseudorange measurements).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q19",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Coursera Graded] In a Kalman Filter (KF) state estimation loop, what are the two alternating computational steps?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Convolution and Pooling"
      },
      {
        "id": "B",
        "text": "Prediction (Time Update using the motion model) and Correction (Measurement Update using sensor observations)"
      },
      {
        "id": "C",
        "text": "Training and Backpropagation"
      },
      {
        "id": "D",
        "text": "Encryption and Decryption"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Prediction (Time Update using the motion model) and Correction (Measurement Update using sensor observations)).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q20",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "Why is an Extended Kalman Filter (EKF) or Unscented Kalman Filter (UKF) used instead of a standard linear Kalman Filter for 2D/3D vehicle pose estimation?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Because vehicle kinematics (involving sin θ and cos θ) and range-bearing sensor measurement models are nonlinear"
      },
      {
        "id": "B",
        "text": "Because linear Kalman Filters cannot process floating-point numbers"
      },
      {
        "id": "C",
        "text": "Because EKF does not require a motion model"
      },
      {
        "id": "D",
        "text": "Because UKF eliminates all sensor noise completely"
      }
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Correct answer: A (Because vehicle kinematics (involving sin θ and cos θ) and range-bearing sensor measurement models are nonlinear).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q21",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "How does an Extended Kalman Filter (EKF) linearize nonlinear motion and measurement equations around the current state estimate?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Using a first-order Taylor series expansion via Jacobian matrices"
      },
      {
        "id": "B",
        "text": "By discarding all angular variables"
      },
      {
        "id": "C",
        "text": "By sampling 10,000 random particles"
      },
      {
        "id": "D",
        "text": "By averaging all past states equally"
      }
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Correct answer: A (Using a first-order Taylor series expansion via Jacobian matrices).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q22",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Coursera Graded] Which probabilistic localization algorithm represents the vehicle's belief distribution using a set of weighted random samples (particles) and excels at multi-modal global localization?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Linear Quadratic Regulator (LQR)"
      },
      {
        "id": "B",
        "text": "Monte Carlo Localization (MCL / Particle Filter)"
      },
      {
        "id": "C",
        "text": "A* Search"
      },
      {
        "id": "D",
        "text": "PID Controller"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Monte Carlo Localization (MCL / Particle Filter)).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q23",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What does \"SLAM\" stand for in autonomous robotics and self-driving cars?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Sequential Lane Allocation Management"
      },
      {
        "id": "B",
        "text": "Simultaneous Localization and Mapping"
      },
      {
        "id": "C",
        "text": "Sensor Latency Adjustment Module"
      },
      {
        "id": "D",
        "text": "Safety Limit Actuation Mechanism"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Simultaneous Localization and Mapping).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q24",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "In LiDAR-based localization and mapping, what is the purpose of the Iterative Closest Point (ICP) algorithm?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Detecting red traffic lights in RGB images"
      },
      {
        "id": "B",
        "text": "Aligning two 3D point clouds by iteratively minimizing the point-to-point or point-to-plane distance between correspondences to estimate relative rigid transformation"
      },
      {
        "id": "C",
        "text": "Computing optimal steering torque on icy roads"
      },
      {
        "id": "D",
        "text": "Compressing video streams for cloud storage"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Aligning two 3D point clouds by iteratively minimizing the point-to-point or point-to-plane distance between correspondences to estimate relative rigid transformation).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q25",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Coursera Graded] Why do Level 4 autonomous vehicles rely on High-Definition (HD) Maps in addition to real-time onboard sensors?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "HD maps replace the need for collision avoidance sensors"
      },
      {
        "id": "B",
        "text": "HD maps provide centimeter-accurate priors of lane geometry, traffic rules, crosswalks, and landmarks beyond sensor occlusion range, reducing real-time perception burden"
      },
      {
        "id": "C",
        "text": "HD maps show live fuel prices at nearby stations"
      },
      {
        "id": "D",
        "text": "HD maps are required to operate windshield wipers"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (HD maps provide centimeter-accurate priors of lane geometry, traffic rules, crosswalks, and landmarks beyond sensor occlusion range, reducing real-time perception burden).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q26",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "Which semantic layers are typically stored inside an autonomous driving HD Map (such as OpenDRIVE or Lanelet2)?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Only satellite elevation contours"
      },
      {
        "id": "B",
        "text": "Geometric point-cloud/landmark layer, semantic road network layer (lane boundaries, connectivity, traffic signs/lights, speed limits), and dynamic real-time traffic layer"
      },
      {
        "id": "C",
        "text": "Only restaurant reviews and hotel ratings"
      },
      {
        "id": "D",
        "text": "Only vehicle engine diagnostic codes"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Geometric point-cloud/landmark layer, semantic road network layer (lane boundaries, connectivity, traffic signs/lights, speed limits), and dynamic real-time traffic layer).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q27",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Coursera Graded] In the Kinematic Bicycle Model used for vehicle motion modeling, how are the four wheels of a car simplified?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "All four wheels are collapsed into a single wheel at the center of gravity"
      },
      {
        "id": "B",
        "text": "The two front wheels are lumped into a single steerable front wheel and the two rear wheels into a single fixed rear wheel in a 2D plane"
      },
      {
        "id": "C",
        "text": "Only the left-side wheels are modeled"
      },
      {
        "id": "D",
        "text": "The wheels are modeled as frictionless spheres"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (The two front wheels are lumped into a single steerable front wheel and the two rear wheels into a single fixed rear wheel in a 2D plane).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q28",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What key physical assumption underlies the Kinematic Bicycle Model, limiting its accuracy at high speeds or aggressive cornering?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Infinite engine horsepower"
      },
      {
        "id": "B",
        "text": "Zero tire slip angle (wheels roll purely in the direction they point without lateral tire deformation or sliding)"
      },
      {
        "id": "C",
        "text": "Constant vehicle speed"
      },
      {
        "id": "D",
        "text": "Flat Earth gravity approximation"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Zero tire slip angle (wheels roll purely in the direction they point without lateral tire deformation or sliding)).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q29",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Coursera Graded] When a vehicle travels at high speed or on low-friction surfaces (wet/icy roads), why is a Dynamic Vehicle Model required instead of a Kinematic Model?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Dynamic models ignore vehicle mass"
      },
      {
        "id": "B",
        "text": "Dynamic models account for tire lateral/longitudinal forces, slip angles, cornering stiffness, mass, and yaw moment of inertia"
      },
      {
        "id": "C",
        "text": "Kinematic models cannot compute x and y coordinates"
      },
      {
        "id": "D",
        "text": "Dynamic models run faster without any parameters"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Dynamic models account for tire lateral/longitudinal forces, slip angles, cornering stiffness, mass, and yaw moment of inertia).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q30",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is the \"Instantaneous Center of Rotation (ICR)\" during low-speed Ackermann steering?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "The center of the steering wheel inside the cabin"
      },
      {
        "id": "B",
        "text": "The single geometric point around which all wheels of the vehicle rotate instantaneously without lateral scrubbing"
      },
      {
        "id": "C",
        "text": "The GPS satellite directly overhead"
      },
      {
        "id": "D",
        "text": "The vehicle's front bumper midpoint"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (The single geometric point around which all wheels of the vehicle rotate instantaneously without lateral scrubbing).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q31",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "Why does Ackermann steering geometry turn the inner front wheel at a sharper angle than the outer front wheel during a turn?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "To improve aerodynamic downforce"
      },
      {
        "id": "B",
        "text": "Because the inner wheel traces a smaller turning radius than the outer wheel around the Instantaneous Center of Rotation, preventing tire scrub"
      },
      {
        "id": "C",
        "text": "To increase brake pad wear evenly"
      },
      {
        "id": "D",
        "text": "To align headlights with the horizon"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Because the inner wheel traces a smaller turning radius than the outer wheel around the Instantaneous Center of Rotation, preventing tire scrub).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q32",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Coursera Graded] In longitudinal vehicle dynamics, what are the three primary resistive forces opposing forward vehicle motion on a sloped road?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Coriolis force, magnetic drag, and buoyancy"
      },
      {
        "id": "B",
        "text": "Aerodynamic drag, rolling resistance, and gravitational grade resistance (m·g·sin α)"
      },
      {
        "id": "C",
        "text": "Centripetal force, static lift, and torque ripple"
      },
      {
        "id": "D",
        "text": "Thermal radiation, acoustic drag, and suspension preload"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Aerodynamic drag, rolling resistance, and gravitational grade resistance (m·g·sin α)).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q33",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "How does aerodynamic drag force scale with vehicle velocity (v)?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Linearly proportional to v"
      },
      {
        "id": "B",
        "text": "Proportional to the square of velocity (v2)"
      },
      {
        "id": "C",
        "text": "Inversely proportional to v"
      },
      {
        "id": "D",
        "text": "Independent of velocity"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Proportional to the square of velocity (v2)).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q34",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Coursera Graded] What is the role of the \"Longitudinal Controller\" in a self-driving car?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Calculating the steering wheel angle to follow lane curvature"
      },
      {
        "id": "B",
        "text": "Regulating throttle and brake commands to track a desired reference velocity or safe headway distance"
      },
      {
        "id": "C",
        "text": "Detecting pedestrians in crosswalks"
      },
      {
        "id": "D",
        "text": "Generating the global road graph"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Regulating throttle and brake commands to track a desired reference velocity or safe headway distance).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q35",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "In a PID (Proportional-Integral-Derivative) longitudinal speed controller, what is the primary purpose of the Integral (I) term?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Predicting future road curvature"
      },
      {
        "id": "B",
        "text": "Eliminating steady-state velocity tracking error caused by persistent disturbances such as road slope or headwinds"
      },
      {
        "id": "C",
        "text": "Amplifying high-frequency sensor noise"
      },
      {
        "id": "D",
        "text": "Disabling anti-lock brakes"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Eliminating steady-state velocity tracking error caused by persistent disturbances such as road slope or headwinds).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q36",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Coursera Graded] Which geometric lateral path-tracking controller calculates the steering angle using a virtual target point at a fixed \"lookahead distance\" (ld) ahead of the rear axle along the reference path?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Bang-Bang Controller"
      },
      {
        "id": "B",
        "text": "Pure Pursuit Controller"
      },
      {
        "id": "C",
        "text": "Kalman Filter"
      },
      {
        "id": "D",
        "text": "Dijkstra's Algorithm"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Pure Pursuit Controller).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q37",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "In Pure Pursuit lateral control, what happens if the lookahead distance (ld) is chosen too small?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "The vehicle cuts corners wide and fails to follow sharp turns"
      },
      {
        "id": "B",
        "text": "The vehicle exhibits aggressive steering oscillations and instability around the reference path"
      },
      {
        "id": "C",
        "text": "The vehicle stops accelerating"
      },
      {
        "id": "D",
        "text": "The cross-track error increases permanently"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (The vehicle exhibits aggressive steering oscillations and instability around the reference path).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q38",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Coursera Graded] How does the Stanley Lateral Controller (developed for Stanford's DARPA Grand Challenge vehicle) compute steering angle compared to Pure Pursuit?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "It uses only GPS altitude error"
      },
      {
        "id": "B",
        "text": "It uses the front axle center as reference and combines heading error (ψe) with a nonlinear arctangent term of cross-track error (e) divided by speed (v)"
      },
      {
        "id": "C",
        "text": "It relies purely on open-loop dead reckoning"
      },
      {
        "id": "D",
        "text": "It controls only rear-wheel braking"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (It uses the front axle center as reference and combines heading error (ψe) with a nonlinear arctangent term of cross-track error (e) divided by speed (v)).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q39",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "Why is Model Predictive Control (MPC) widely favored over purely geometric controllers (like Pure Pursuit) for high-speed autonomous driving?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "MPC requires zero computational power"
      },
      {
        "id": "B",
        "text": "MPC optimizes control inputs over a finite receding horizon while explicitly handling vehicle dynamics, actuator saturation limits, and state/obstacle constraints"
      },
      {
        "id": "C",
        "text": "MPC does not require any state feedback"
      },
      {
        "id": "D",
        "text": "MPC works without a vehicle model"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (MPC optimizes control inputs over a finite receding horizon while explicitly handling vehicle dynamics, actuator saturation limits, and state/obstacle constraints).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q40",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is the \"Receding Horizon\" principle in Model Predictive Control (MPC)?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Computing an entire 10-hour trip trajectory once at startup and never updating it"
      },
      {
        "id": "B",
        "text": "Solving an optimization problem over N future steps at each time step, applying only the first control action, and repeating the optimization with updated state measurements"
      },
      {
        "id": "C",
        "text": "Reducing sensor range as vehicle speed increases"
      },
      {
        "id": "D",
        "text": "Looking backward through rear-view cameras only"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Solving an optimization problem over N future steps at each time step, applying only the first control action, and repeating the optimization with updated state measurements).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q41",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Coursera Graded] In the hierarchical motion planning architecture of an autonomous vehicle, what are the three standard planning tiers from highest to lowest abstraction?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Local Trajectory Planning → Behavioral Planning → Mission Planning"
      },
      {
        "id": "B",
        "text": "Mission (Global Route) Planning → Behavioral Planning → Local (Motion/Trajectory) Planning"
      },
      {
        "id": "C",
        "text": "Actuation Control → Behavioral Planning → Global Routing"
      },
      {
        "id": "D",
        "text": "Perception → Mission Planning → Sensor Calibration"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Mission (Global Route) Planning → Behavioral Planning → Local (Motion/Trajectory) Planning).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q42",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is the primary responsibility of the \"Mission Planner\" (Global Route Planner)?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Generating smooth jerk-minimized trajectories around a double-parked delivery van"
      },
      {
        "id": "B",
        "text": "Finding the optimal road-level path from the vehicle's current position to the destination on a topological road network graph using algorithms like Dijkstra or A*"
      },
      {
        "id": "C",
        "text": "Adjusting brake fluid pressure every 10 milliseconds"
      },
      {
        "id": "D",
        "text": "Classifying pedestrian bounding boxes"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Finding the optimal road-level path from the vehicle's current position to the destination on a topological road network graph using algorithms like Dijkstra or A*).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q43",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Coursera Graded] How does the A* (A-Star) graph search algorithm improve upon Dijkstra's algorithm for global route planning?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "A* ignores edge weights completely"
      },
      {
        "id": "B",
        "text": "A* adds an admissible heuristic cost-to-go estimate h(n) to the actual cost-from-start g(n), guiding search toward the goal while guaranteeing optimality"
      },
      {
        "id": "C",
        "text": "A* works only on unweighted trees"
      },
      {
        "id": "D",
        "text": "A* uses random walks instead of a priority queue"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (A* adds an admissible heuristic cost-to-go estimate h(n) to the actual cost-from-start g(n), guiding search toward the goal while guaranteeing optimality).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q44",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What condition must a heuristic function h(n) satisfy for the A* algorithm to guarantee finding the shortest optimal path?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "It must always overestimate the true remaining distance"
      },
      {
        "id": "B",
        "text": "It must be admissible (never overestimate the true cost to reach the goal, e.g., Euclidean distance)"
      },
      {
        "id": "C",
        "text": "It must equal zero for every node"
      },
      {
        "id": "D",
        "text": "It must be negative"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (It must be admissible (never overestimate the true cost to reach the goal, e.g., Euclidean distance)).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q45",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Coursera Graded] What is the role of the \"Behavioral Planner\" in an autonomous vehicle?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Deciding high-level driving maneuvers (e.g., lane keep, lane change left/right, yield at intersection, stop at crosswalk, overtake) based on traffic rules and surrounding agents"
      },
      {
        "id": "B",
        "text": "Computing wheel encoder pulse counts"
      },
      {
        "id": "C",
        "text": "Training convolutional neural networks offline"
      },
      {
        "id": "D",
        "text": "Cooling the onboard GPU cluster"
      }
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Correct answer: A (Deciding high-level driving maneuvers (e.g., lane keep, lane change left/right, yield at intersection, stop at crosswalk, overtake) based on traffic rules and surrounding agents).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q46",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "Which modeling formalism is classically used to structure discrete driving states and transitions (such as Cruising, Yielding, Stopping, Lane Changing) in a Behavioral Planner?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Finite State Machine (FSM) / Hierarchical State Machine"
      },
      {
        "id": "B",
        "text": "Fast Fourier Transform (FFT)"
      },
      {
        "id": "C",
        "text": "Principal Component Analysis (PCA)"
      },
      {
        "id": "D",
        "text": "Huffman Coding Tree"
      }
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Correct answer: A (Finite State Machine (FSM) / Hierarchical State Machine).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q47",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is a major limitation of hand-crafted Finite State Machines (FSMs) in complex urban driving environments?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "They cannot execute if-else rules"
      },
      {
        "id": "B",
        "text": "State explosion and brittle edge-case handling when dealing with uncertain, interactive multi-agent negotiations (e.g., unprotected left turns in dense traffic)"
      },
      {
        "id": "C",
        "text": "They require quantum computers to run"
      },
      {
        "id": "D",
        "text": "They cannot represent stop signs"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (State explosion and brittle edge-case handling when dealing with uncertain, interactive multi-agent negotiations (e.g., unprotected left turns in dense traffic)).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q48",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Coursera Graded] What is the \"Frenet Coordinate Frame\" (s, d) used for in local trajectory planning?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Measuring satellite orbital inclination"
      },
      {
        "id": "B",
        "text": "Representing vehicle position relative to a curved road reference centerline using longitudinal arc- length distance (s) and lateral perpendicular offset (d)"
      },
      {
        "id": "C",
        "text": "Converting RGB pixels into HSV color space"
      },
      {
        "id": "D",
        "text": "Measuring battery cell voltage balance"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Representing vehicle position relative to a curved road reference centerline using longitudinal arc- length distance (s) and lateral perpendicular offset (d)).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q49",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "Why is planning trajectories in the Frenet frame (s, d) advantageous over planning directly in global Cartesian coordinates (x, y) on curved highways?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Cartesian coordinates cannot represent curved lines"
      },
      {
        "id": "B",
        "text": "The Frenet frame decouples longitudinal progress along the road (s) from lateral lane positioning (d), making lane-keeping and lane-change polynomials straightforward regardless of road curvature"
      },
      {
        "id": "C",
        "text": "Frenet coordinates eliminate the need for collision checking"
      },
      {
        "id": "D",
        "text": "Frenet coordinates require no map data"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (The Frenet frame decouples longitudinal progress along the road (s) from lateral lane positioning (d), making lane-keeping and lane-change polynomials straightforward regardless of road curvature).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q50",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "Why do local trajectory planners commonly use quintic (5th-order) polynomials for lateral motion d(t) and quartic/quintic polynomials for longitudinal motion s(t)?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "To guarantee continuous position, velocity, and acceleration boundary conditions while minimizing jerk (rate of change of acceleration) for passenger comfort"
      },
      {
        "id": "B",
        "text": "Because lower-order polynomials are illegal in automotive software"
      },
      {
        "id": "C",
        "text": "To maximize lateral acceleration during turns"
      },
      {
        "id": "D",
        "text": "To eliminate the need for steering actuators"
      }
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Correct answer: A (To guarantee continuous position, velocity, and acceleration boundary conditions while minimizing jerk (rate of change of acceleration) for passenger comfort).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q51",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Coursera Graded] What is a \"Velocity Profile\" in local motion planning, and how is it constrained?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "The aerodynamic wind tunnel chart of the car"
      },
      {
        "id": "B",
        "text": "The assigned target speed along each point of a geometric path, bounded by road speed limits, maximum lateral acceleration comfort limits on curves (vmax = √(alat,max / κ)), and obstacle lead-vehicle headway"
      },
      {
        "id": "C",
        "text": "The CPU clock frequency profile"
      },
      {
        "id": "D",
        "text": "The tire tread depth profile"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (The assigned target speed along each point of a geometric path, bounded by road speed limits, maximum lateral acceleration comfort limits on curves (vmax = √(alat,max / κ)), and obstacle lead-vehicle headway).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q52",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What does \"Time-to-Collision (TTC)\" measure in forward collision warning and emergency braking systems?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "The time required to charge the vehicle battery"
      },
      {
        "id": "B",
        "text": "The estimated remaining time before the ego vehicle impacts a lead obstacle if both maintain their current relative velocities (TTC = Δx / Δv)"
      },
      {
        "id": "C",
        "text": "The time between two consecutive LiDAR laser pulses"
      },
      {
        "id": "D",
        "text": "The time taken to boot the autonomous driving computer"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (The estimated remaining time before the ego vehicle impacts a lead obstacle if both maintain their current relative velocities (TTC = Δx / Δv)).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q53",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "In computer vision object detection for self-driving cars, what does \"Intersection over Union (IoU)\" evaluate?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "The ratio of LiDAR points to camera pixels"
      },
      {
        "id": "B",
        "text": "The overlap ratio between a predicted bounding box and the ground-truth bounding box (Area of Overlap / Area of Union)"
      },
      {
        "id": "C",
        "text": "The ratio of electric vehicles to gasoline vehicles on a highway"
      },
      {
        "id": "D",
        "text": "The battery state-of-charge percentage"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (The overlap ratio between a predicted bounding box and the ground-truth bounding box (Area of Overlap / Area of Union)).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q54",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Coursera Graded] What is the purpose of Non-Maximum Suppression (NMS) in deep-learning object detectors (such as YOLO, Faster R-CNN, or PointPillars)?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Increasing the brightness of night-time images"
      },
      {
        "id": "B",
        "text": "Eliminating redundant, overlapping bounding box predictions for the same object by retaining only the highest-confidence box"
      },
      {
        "id": "C",
        "text": "Compressing 3D point clouds into 2D barcodes"
      },
      {
        "id": "D",
        "text": "Filtering out radar Doppler noise"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Eliminating redundant, overlapping bounding box predictions for the same object by retaining only the highest-confidence box).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q55",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is the difference between \"Semantic Segmentation\" and \"Instance Segmentation\" in road scene perception?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Semantic segmentation labels every pixel with a class (e.g., road, car, pedestrian) without separating individual objects, whereas instance segmentation distinguishes each individual object instance (Car 1, Car 2)"
      },
      {
        "id": "B",
        "text": "Semantic segmentation works only on LiDAR, while instance segmentation works only on radar"
      },
      {
        "id": "C",
        "text": "Instance segmentation ignores background road surfaces"
      },
      {
        "id": "D",
        "text": "There is no difference between the two tasks"
      }
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Correct answer: A (Semantic segmentation labels every pixel with a class (e.g., road, car, pedestrian) without separating individual objects, whereas instance segmentation distinguishes each individual object instance (Car 1, Car 2)).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q56",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "Why is \"Bird's-Eye View (BEV)\" representation widely used in modern multi-camera and LiDAR perception architectures?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "It requires drones flying above every car"
      },
      {
        "id": "B",
        "text": "It projects multi-sensor features onto a unified top-down metric ground plane where object scale is invariant to distance and trajectories/occupancy are directly aligned with planning"
      },
      {
        "id": "C",
        "text": "It eliminates the need for neural networks"
      },
      {
        "id": "D",
        "text": "It reduces camera frame rate to 1 fps"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (It projects multi-sensor features onto a unified top-down metric ground plane where object scale is invariant to distance and trajectories/occupancy are directly aligned with planning).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q57",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Coursera Graded] Which multi-object tracking algorithm combines a Kalman Filter motion predictor with the Hungarian Algorithm for optimal frame-to-frame data association?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "SORT (Simple Online and Realtime Tracking)"
      },
      {
        "id": "B",
        "text": "RANSAC"
      },
      {
        "id": "C",
        "text": "Canny Edge Detector"
      },
      {
        "id": "D",
        "text": "K-Means Clustering"
      }
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Correct answer: A (SORT (Simple Online and Realtime Tracking)).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q58",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "How does DeepSORT improve upon the basic SORT multi-object tracker during temporary visual occlusions?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "It stops tracking occluded objects permanently"
      },
      {
        "id": "B",
        "text": "It integrates deep appearance descriptor embeddings (Re-ID features) alongside motion Mahalanobis distance to re-identify objects after occlusion"
      },
      {
        "id": "C",
        "text": "It switches off the Kalman Filter"
      },
      {
        "id": "D",
        "text": "It relies solely on GPS coordinates of pedestrians"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (It integrates deep appearance descriptor embeddings (Re-ID features) alongside motion Mahalanobis distance to re-identify objects after occlusion).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q59",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"Occupancy Grid Mapping\" in autonomous vehicle perception?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Counting the number of passengers sitting inside the vehicle"
      },
      {
        "id": "B",
        "text": "Discretizing the surrounding environment into a 2D or 3D grid of cells, each storing the Bayesian probability of being occupied by an obstacle or free space"
      },
      {
        "id": "C",
        "text": "Mapping cellular network coverage towers"
      },
      {
        "id": "D",
        "text": "Scheduling parking lot reservations"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Discretizing the surrounding environment into a 2D or 3D grid of cells, each storing the Bayesian probability of being occupied by an obstacle or free space).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q60",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Coursera Graded] Which algorithm is widely used to robustly fit a ground-plane model to a noisy 3D LiDAR point cloud in order to segment the drivable road surface from above-ground obstacles?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "RANSAC (Random Sample Consensus)"
      },
      {
        "id": "B",
        "text": "Dijkstra's Shortest Path"
      },
      {
        "id": "C",
        "text": "Bubble Sort"
      },
      {
        "id": "D",
        "text": "Backpropagation Through Time"
      }
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Correct answer: A (RANSAC (Random Sample Consensus)).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q61",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What are the three levels of Sensor Fusion architectures?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Low-level (Early / Raw Data Fusion), Mid-level (Feature-level Fusion), and High-level (Late / Object- track Fusion)"
      },
      {
        "id": "B",
        "text": "Primary, Secondary, and Tertiary Battery Fusion"
      },
      {
        "id": "C",
        "text": "Linear, Quadratic, and Cubic Fusion"
      },
      {
        "id": "D",
        "text": "Analog, Digital, and Quantum Fusion"
      }
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Correct answer: A (Low-level (Early / Raw Data Fusion), Mid-level (Feature-level Fusion), and High-level (Late / Object- track Fusion)).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q62",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is a key advantage of Late (Object-level) Sensor Fusion compared to Early (Raw Data- level) Sensor Fusion?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Late fusion preserves 100% of raw pixel and point textures"
      },
      {
        "id": "B",
        "text": "Late fusion is modular, computationally lightweight, and allows independent sensor pipelines to be added or upgraded without retraining a monolithic network"
      },
      {
        "id": "C",
        "text": "Late fusion requires zero temporal synchronization"
      },
      {
        "id": "D",
        "text": "Late fusion eliminates all false positives"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Late fusion is modular, computationally lightweight, and allows independent sensor pipelines to be added or upgraded without retraining a monolithic network).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q63",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "Why is strict \"Temporal Synchronization\" (e.g., via IEEE 1588 Precision Time Protocol / PTP or GPS PPS) critical when fusing Camera, LiDAR, and Radar data?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "To display the correct local time on the dashboard clock"
      },
      {
        "id": "B",
        "text": "Because at highway speeds (e.g., 30 m/s), even a 50 ms timestamp mismatch shifts a moving obstacle's spatial position by 1.5 meters between sensors"
      },
      {
        "id": "C",
        "text": "To prevent radio interference between Bluetooth and 5G"
      },
      {
        "id": "D",
        "text": "To synchronize windshield wiper speeds"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Because at highway speeds (e.g., 30 m/s), even a 50 ms timestamp mismatch shifts a moving obstacle's spatial position by 1.5 meters between sensors).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q64",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Coursera Graded] What does \"End-to-End Imitation Learning\" (such as NVIDIA's PilotNet) do in autonomous driving?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Uses hand-coded traffic rules without any neural networks"
      },
      {
        "id": "B",
        "text": "Trains a deep neural network to map raw front-facing camera images directly to steering and throttle/brake commands by mimicking human expert driving demonstrations"
      },
      {
        "id": "C",
        "text": "Uses HD maps exclusively without cameras"
      },
      {
        "id": "D",
        "text": "Trains vehicles solely through physical crashes"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Trains a deep neural network to map raw front-facing camera images directly to steering and throttle/brake commands by mimicking human expert driving demonstrations).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q65",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"Covariate Shift\" (compounding error) in Behavioral Cloning / Imitation Learning for self-driving cars?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Shifting gears from Drive to Reverse"
      },
      {
        "id": "B",
        "text": "When small prediction errors push the vehicle into off-center states not present in the human expert training distribution, causing the policy to make progressively worse mistakes"
      },
      {
        "id": "C",
        "text": "Changing camera lens focal length mid-drive"
      },
      {
        "id": "D",
        "text": "Calibrating tire pressure sensors"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (When small prediction errors push the vehicle into off-center states not present in the human expert training distribution, causing the policy to make progressively worse mistakes).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q66",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "How does the DAgger (Dataset Aggregation) algorithm mitigate covariate shift in imitation learning?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "By deleting all corner-case driving data"
      },
      {
        "id": "B",
        "text": "By iteratively executing the learned policy, querying an expert for corrective labels on the newly visited states, and aggregating them into the training dataset"
      },
      {
        "id": "C",
        "text": "By reducing the size of the neural network"
      },
      {
        "id": "D",
        "text": "By disabling steering feedback"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (By iteratively executing the learned policy, querying an expert for corrective labels on the newly visited states, and aggregating them into the training dataset).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q67",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Coursera Graded] Which international functional safety standard governs electrical and electronic (E/E) systems in road vehicles, defining Automotive Safety Integrity Levels (ASIL A through ASIL D)?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "ISO 9001"
      },
      {
        "id": "B",
        "text": "ISO 26262"
      },
      {
        "id": "C",
        "text": "ISO 14001"
      },
      {
        "id": "D",
        "text": "IEEE 802.11p"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (ISO 26262).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q68",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "Which Automotive Safety Integrity Level (ASIL) under ISO 26262 represents the highest stringency of safety requirements (applied to critical systems like steer-by-wire and brake-by- wire)?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "QM (Quality Management)"
      },
      {
        "id": "B",
        "text": "ASIL A"
      },
      {
        "id": "C",
        "text": "ASIL D"
      },
      {
        "id": "D",
        "text": "ASIL B"
      }
    ],
    "correctAnswers": [
      "C"
    ],
    "explanation": "Correct answer: C (ASIL D).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q69",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Coursera Graded] What does \"SOTIF\" (ISO 21448 — Safety of the Intended Functionality) address that traditional ISO 26262 functional safety does not?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Mechanical rust on vehicle chassis frames"
      },
      {
        "id": "B",
        "text": "Hazards arising from functional insufficiencies, sensor performance limitations, and edge-case environmental scenarios even when there is no hardware or software component failure"
      },
      {
        "id": "C",
        "text": "Factory worker ergonomics"
      },
      {
        "id": "D",
        "text": "Cybersecurity encryption key lengths"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Hazards arising from functional insufficiencies, sensor performance limitations, and edge-case environmental scenarios even when there is no hardware or software component failure).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q70",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "Which standard addresses Road Vehicles Cybersecurity Engineering across the vehicle lifecycle?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "ISO/SAE 21434"
      },
      {
        "id": "B",
        "text": "ISO 50001"
      },
      {
        "id": "C",
        "text": "SAE J1772"
      },
      {
        "id": "D",
        "text": "ICAO Annex 14"
      }
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Correct answer: A (ISO/SAE 21434).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q71",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is a \"Fail-Operational\" architecture in Level 4/5 autonomous vehicles?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "A system that immediately shuts down all power upon detecting a single fault"
      },
      {
        "id": "B",
        "text": "A redundant system design (dual compute, dual steering/braking actuators, dual power buses) that continues operating safely through a single hardware failure without immediate human intervention"
      },
      {
        "id": "C",
        "text": "A system that relies on a single fuse"
      },
      {
        "id": "D",
        "text": "A system that requires manual hand-cranking"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (A redundant system design (dual compute, dual steering/braking actuators, dual power buses) that continues operating safely through a single hardware failure without immediate human intervention).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q72",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is a \"Minimal Risk Condition (MRC)\" in autonomous vehicle safety operations?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Driving at maximum highway speed to exit traffic quickly"
      },
      {
        "id": "B",
        "text": "A stable, stopped state (such as pulling safely onto the road shoulder and activating hazard lights) to which a vehicle transitions when a trip cannot be completed safely"
      },
      {
        "id": "C",
        "text": "Disabling all sensors to save battery"
      },
      {
        "id": "D",
        "text": "Turning off headlights at night"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (A stable, stopped state (such as pulling safely onto the road shoulder and activating hazard lights) to which a vehicle transitions when a trip cannot be completed safely).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q73",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Coursera Graded] What is \"Drive-by-Wire\" (X-by-Wire) technology in an autonomous vehicle?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Towing a car with a steel cable"
      },
      {
        "id": "B",
        "text": "Replacing traditional mechanical and hydraulic linkages for steering, braking, and throttle with electronic sensors, controllers, and electromechanical actuators"
      },
      {
        "id": "C",
        "text": "Charging an electric car via overhead trolley wires"
      },
      {
        "id": "D",
        "text": "Connecting smartphone audio via an AUX cable"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Replacing traditional mechanical and hydraulic linkages for steering, braking, and throttle with electronic sensors, controllers, and electromechanical actuators).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q74",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "Which in-vehicle communication protocol is traditionally used for real-time deterministic messaging between ECUs (Engine, Braking, Steering), and what is its high-bandwidth successor in modern AVs?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "USB 1.0 and HDMI"
      },
      {
        "id": "B",
        "text": "CAN (Controller Area Network) / CAN-FD, supplemented by Automotive Ethernet (100BASE-T1 / 1000BASE-T1) for high-bandwidth sensor streams"
      },
      {
        "id": "C",
        "text": "Bluetooth Low Energy and NFC"
      },
      {
        "id": "D",
        "text": "RS-232 and VGA"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (CAN (Controller Area Network) / CAN-FD, supplemented by Automotive Ethernet (100BASE-T1 / 1000BASE-T1) for high-bandwidth sensor streams).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q75",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"ROS 2\" (Robot Operating System 2) used for in autonomous vehicle prototyping and middleware?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Replacing the vehicle's physical brake pads"
      },
      {
        "id": "B",
        "text": "Providing a distributed, real-time DDS-based publish/subscribe middleware framework for modular communication between sensing, perception, planning, and control nodes"
      },
      {
        "id": "C",
        "text": "Manufacturing LiDAR laser diodes"
      },
      {
        "id": "D",
        "text": "Issuing driver's licenses"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Providing a distributed, real-time DDS-based publish/subscribe middleware framework for modular communication between sensing, perception, planning, and control nodes).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q76",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What does \"V2X\" (Vehicle-to-Everything) communication encompass?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Only internal Bluetooth phone calls"
      },
      {
        "id": "B",
        "text": "Wireless exchange of safety and traffic data via V2V (Vehicle-to-Vehicle), V2I (Vehicle-to- Infrastructure), V2P (Vehicle-to-Pedestrian), and V2N (Vehicle-to-Network)"
      },
      {
        "id": "C",
        "text": "Engine piston-to-crankshaft lubrication"
      },
      {
        "id": "D",
        "text": "Tire-to-asphalt friction"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Wireless exchange of safety and traffic data via V2V (Vehicle-to-Vehicle), V2I (Vehicle-to- Infrastructure), V2P (Vehicle-to-Pedestrian), and V2N (Vehicle-to-Network)).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q77",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What are the two primary competing wireless technologies for direct short-range V2V and V2I safety messaging?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "AM Radio and Infrared"
      },
      {
        "id": "B",
        "text": "DSRC (Dedicated Short-Range Communications / IEEE 802.11p) and C-V2X (Cellular V2X / 5G NR- V2X)"
      },
      {
        "id": "C",
        "text": "Zigbee and LoRaWAN"
      },
      {
        "id": "D",
        "text": "Satellite TV and NFC"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (DSRC (Dedicated Short-Range Communications / IEEE 802.11p) and C-V2X (Cellular V2X / 5G NR- V2X)).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q78",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Coursera Graded] Why is high-fidelity simulation (such as CARLA, LGSVL, or NVIDIA DRIVE Sim) indispensable for validating self-driving cars?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Because real-world road testing is completely illegal worldwide"
      },
      {
        "id": "B",
        "text": "Proving statistical safety over billions of miles and safely testing dangerous rare edge cases (e.g., child darting out in fog) is infeasible and hazardous on public roads alone"
      },
      {
        "id": "C",
        "text": "Simulators eliminate the need for any physical prototype testing"
      },
      {
        "id": "D",
        "text": "Simulators automatically write government laws"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Proving statistical safety over billions of miles and safely testing dangerous rare edge cases (e.g., child darting out in fog) is infeasible and hazardous on public roads alone).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q79",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is the difference between \"Software-in-the-Loop (SIL)\" and \"Hardware-in-the-Loop (HIL)\" testing in AV development?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "SIL runs the autonomy software stack purely on virtual host computers, whereas HIL executes the compiled code on the actual target automotive ECU/compute hardware fed by real-time simulated sensor signals"
      },
      {
        "id": "B",
        "text": "SIL tests only tires, while HIL tests only windshields"
      },
      {
        "id": "C",
        "text": "HIL requires driving on a public highway"
      },
      {
        "id": "D",
        "text": "There is no difference between SIL and HIL"
      }
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Correct answer: A (SIL runs the autonomy software stack purely on virtual host computers, whereas HIL executes the compiled code on the actual target automotive ECU/compute hardware fed by real-time simulated sensor signals).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q80",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is the \"Sim-to-Real Gap\" in autonomous driving simulation?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "The physical distance between a simulator monitor and the user"
      },
      {
        "id": "B",
        "text": "Discrepancies between simulated sensor physics/environment rendering and messy real-world sensor noise, weather artifacts, and human driver unpredictability"
      },
      {
        "id": "C",
        "text": "The gap between front and rear bumpers"
      },
      {
        "id": "D",
        "text": "The latency of home Wi-Fi routers"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Discrepancies between simulated sensor physics/environment rendering and messy real-world sensor noise, weather artifacts, and human driver unpredictability).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q81",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "How does a \"Solid-State LiDAR\" (such as MEMS, Optical Phased Array, or Flash LiDAR) differ from a traditional mechanically spinning LiDAR?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Solid-state LiDAR uses sound waves instead of light"
      },
      {
        "id": "B",
        "text": "Solid-state LiDAR eliminates bulky macro-rotating mechanical mirrors/motors, offering higher reliability, vibration resistance, compact automotive integration, and lower mass-production cost"
      },
      {
        "id": "C",
        "text": "Solid-state LiDAR works only underwater"
      },
      {
        "id": "D",
        "text": "Solid-state LiDAR has zero field of view"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Solid-state LiDAR eliminates bulky macro-rotating mechanical mirrors/motors, offering higher reliability, vibration resistance, compact automotive integration, and lower mass-production cost).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q82",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What unique measurement capability does 4D Imaging Radar provide compared to conventional 3D automotive radar?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Color RGB texture of road signs"
      },
      {
        "id": "B",
        "text": "Vertical elevation angle resolution in addition to range, azimuth angle, and Doppler velocity, enabling detection of overhead bridges vs. stationary road debris"
      },
      {
        "id": "C",
        "text": "Chemical composition of exhaust fumes"
      },
      {
        "id": "D",
        "text": "Interior cabin temperature"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Vertical elevation angle resolution in addition to range, azimuth angle, and Doppler velocity, enabling detection of overhead bridges vs. stationary road debris).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q83",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is the function of \"Ultrasonic Sensors\" on an autonomous vehicle?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Detecting highway vehicles at 250 meters"
      },
      {
        "id": "B",
        "text": "Short-range proximity detection (typically 0.1 m to 5 m) for low-speed automated parking, curb detection, and blind-spot obstacle alerts"
      },
      {
        "id": "C",
        "text": "Reading speed limit signs"
      },
      {
        "id": "D",
        "text": "Communicating with GPS satellites"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Short-range proximity detection (typically 0.1 m to 5 m) for low-speed automated parking, curb detection, and blind-spot obstacle alerts).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q84",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Coursera Graded] In multi-agent motion prediction, why is predicting the future trajectory of a pedestrian or cyclist more challenging than predicting a highway vehicle?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Pedestrians move faster than highway cars"
      },
      {
        "id": "B",
        "text": "Pedestrians and cyclists have low inertia, can change direction or stop instantaneously without following strict lane geometry, and exhibit multi-modal intent"
      },
      {
        "id": "C",
        "text": "LiDAR cannot detect human bodies"
      },
      {
        "id": "D",
        "text": "Pedestrians always follow HD map centerlines"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Pedestrians and cyclists have low inertia, can change direction or stop instantaneously without following strict lane geometry, and exhibit multi-modal intent).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q85",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"Multi-Modal Trajectory Prediction\" in modern autonomous driving?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Predicting a single deterministic straight line for every nearby vehicle"
      },
      {
        "id": "B",
        "text": "Predicting multiple plausible future trajectory hypotheses with associated probabilities (e.g., a car at an intersection either going straight or turning left)"
      },
      {
        "id": "C",
        "text": "Using multiple screens inside the passenger cabin"
      },
      {
        "id": "D",
        "text": "Combining train and airplane timetables"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Predicting multiple plausible future trajectory hypotheses with associated probabilities (e.g., a car at an intersection either going straight or turning left)).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q86",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is the \"Freezing Robot Problem\" in interactive crowd or dense traffic navigation?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "The onboard computer overheating in winter"
      },
      {
        "id": "B",
        "text": "When an overly conservative planner treats all surrounding agents as non-reactive obstacles, causing the planner to find zero collision-free paths and freeze indefinitely in dense traffic"
      },
      {
        "id": "C",
        "text": "Battery electrolyte freezing below 0°C"
      },
      {
        "id": "D",
        "text": "A software crash in the infotainment screen"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (When an overly conservative planner treats all surrounding agents as non-reactive obstacles, causing the planner to find zero collision-free paths and freeze indefinitely in dense traffic).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q87",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "How do game-theoretic or interaction-aware planners solve the Freezing Robot Problem?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "By ignoring all pedestrians and driving through crowds"
      },
      {
        "id": "B",
        "text": "By modeling mutual interaction and negotiation—recognizing that human drivers and pedestrians will also yield or adjust their paths in response to the autonomous vehicle's gradual, predictable motion"
      },
      {
        "id": "C",
        "text": "By honking the horn continuously"
      },
      {
        "id": "D",
        "text": "By disabling emergency braking"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (By modeling mutual interaction and negotiation—recognizing that human drivers and pedestrians will also yield or adjust their paths in response to the autonomous vehicle's gradual, predictable motion).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q88",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Coursera Graded] Which classic graph-based local path planning algorithm accounts for a vehicle's non-holonomic minimum turning radius constraint by searching over continuous (x, y, θ) poses using discretized steering primitives?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Standard 4-connected grid Dijkstra"
      },
      {
        "id": "B",
        "text": "Hybrid A* (Hybrid A-Star)"
      },
      {
        "id": "C",
        "text": "Breadth-First Search on a binary tree"
      },
      {
        "id": "D",
        "text": "Linear Regression"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Hybrid A* (Hybrid A-Star)).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q89",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What does \"Non-Holonomic Constraint\" mean for a conventional four-wheeled car?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "The car cannot move forward"
      },
      {
        "id": "B",
        "text": "The car cannot move instantaneously sideways (perpendicular to its wheels) and must follow curved paths constrained by its minimum turning radius"
      },
      {
        "id": "C",
        "text": "The car has infinite acceleration"
      },
      {
        "id": "D",
        "text": "The car can rotate 360 degrees in place like a tank"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (The car cannot move instantaneously sideways (perpendicular to its wheels) and must follow curved paths constrained by its minimum turning radius).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q90",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What are \"Reeds-Shepp Curves\" and \"Dubins Paths\" used for in autonomous parking and local planning?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Filtering LiDAR point cloud noise"
      },
      {
        "id": "B",
        "text": "Computing shortest geometric curvature-constrained paths between two (x, y, θ) poses using sequences of maximum-curvature arcs and straight line segments (forward-only for Dubins; forward and reverse for Reeds-Shepp)"
      },
      {
        "id": "C",
        "text": "Estimating battery state of health"
      },
      {
        "id": "D",
        "text": "Compressing camera images"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Computing shortest geometric curvature-constrained paths between two (x, y, θ) poses using sequences of maximum-curvature arcs and straight line segments (forward-only for Dubins; forward and reverse for Reeds-Shepp)).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q91",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Coursera Graded] In collision checking for local trajectory planning, why is the ego vehicle often approximated by a set of overlapping circles (\"Circle Decomposition\")?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Because cars are manufactured in circular shapes"
      },
      {
        "id": "B",
        "text": "Checking distance between circle centers and obstacle boundaries is computationally fast and rotation- invariant compared to exact oriented polygon intersection tests"
      },
      {
        "id": "C",
        "text": "To reduce tire rolling resistance"
      },
      {
        "id": "D",
        "text": "To improve GPS signal reception"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Checking distance between circle centers and obstacle boundaries is computationally fast and rotation- invariant compared to exact oriented polygon intersection tests).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q92",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"Lateral Jerk\" and why do trajectory planners explicitly penalize it in their cost function?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Sudden tire puncture; penalized to save rubber"
      },
      {
        "id": "B",
        "text": "The rate of change of lateral acceleration (dalat/dt); high jerk causes abrupt steering snaps that induce passenger discomfort and motion sickness"
      },
      {
        "id": "C",
        "text": "Engine piston vibration; penalized to reduce oil consumption"
      },
      {
        "id": "D",
        "text": "Radar signal reflection; penalized to prevent false alarms"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (The rate of change of lateral acceleration (dalat/dt); high jerk causes abrupt steering snaps that induce passenger discomfort and motion sickness).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q93",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is a \"Shadow Mode\" deployment in autonomous vehicle fleet validation?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Driving exclusively at night without headlights"
      },
      {
        "id": "B",
        "text": "Running a new autonomous driving software version passively in the background on human-driven vehicles to log its decisions and compare them against actual human actions without controlling the vehicle"
      },
      {
        "id": "C",
        "text": "Turning off the dashboard display"
      },
      {
        "id": "D",
        "text": "Following directly behind semi-trucks to save fuel"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Running a new autonomous driving software version passively in the background on human-driven vehicles to log its decisions and compare them against actual human actions without controlling the vehicle).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q94",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What does \"MPI\" (Miles Per Intervention / Disengagement) measure in autonomous vehicle road testing?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Fuel efficiency in miles per gallon"
      },
      {
        "id": "B",
        "text": "The average distance traveled autonomously before a human safety driver must intervene or take manual control"
      },
      {
        "id": "C",
        "text": "Maximum internet download speed"
      },
      {
        "id": "D",
        "text": "Tire lifespan in miles"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (The average distance traveled autonomously before a human safety driver must intervene or take manual control).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q95",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What is \"Teleoperation\" (Remote Assistance) in commercial robotaxi operations?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Streaming movies to backseat passengers"
      },
      {
        "id": "B",
        "text": "Allowing a remote human operator in a command center to provide high-level path waypoints or guidance when an autonomous vehicle encounters an ambiguous road blockage outside its normal rules"
      },
      {
        "id": "C",
        "text": "Repairing flat tires remotely via Wi-Fi"
      },
      {
        "id": "D",
        "text": "Replacing onboard cameras with satellite imagery"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Allowing a remote human operator in a command center to provide high-level path waypoints or guidance when an autonomous vehicle encounters an ambiguous road blockage outside its normal rules).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q96",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "Why is high-latency video streaming dangerous if teleoperation attempts direct real-time remote steering at highway speeds?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Video compression changes road sign colors"
      },
      {
        "id": "B",
        "text": "Network round-trip latency (e.g., 100–300 ms) introduces phase lag into the control loop, causing severe steering instability and delayed obstacle reaction"
      },
      {
        "id": "C",
        "text": "Remote operators cannot see daytime scenes"
      },
      {
        "id": "D",
        "text": "Cellular networks block steering commands"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Network round-trip latency (e.g., 100–300 ms) introduces phase lag into the control loop, causing severe steering instability and delayed obstacle reaction).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q97",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "Which cybersecurity vulnerability occurs when an attacker transmits fake satellite signals to deceive an autonomous vehicle's GNSS receiver about its true location?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "SQL Injection"
      },
      {
        "id": "B",
        "text": "GPS / GNSS Spoofing"
      },
      {
        "id": "C",
        "text": "Cross-Site Scripting"
      },
      {
        "id": "D",
        "text": "Buffer Overflow"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (GPS / GNSS Spoofing).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q98",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "What are \"Adversarial Patches\" in the context of autonomous vehicle perception security?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Software security updates released by automakers"
      },
      {
        "id": "B",
        "text": "Specially crafted visual patterns or stickers placed on physical objects (like stop signs) designed to fool deep neural network classifiers into misclassifying the sign"
      },
      {
        "id": "C",
        "text": "Rubber patches used to repair punctured tires"
      },
      {
        "id": "D",
        "text": "Reflective tape on highway guardrails"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Specially crafted visual patterns or stickers placed on physical objects (like stop signs) designed to fool deep neural network classifiers into misclassifying the sign).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q99",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Coursera Graded] In ethical and regulatory frameworks for autonomous driving (such as the German Ethics Commission guidelines), which principle governs unavoidable collision scenarios?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Vehicles should prioritize protecting property over human life"
      },
      {
        "id": "B",
        "text": "Protection of human life has top priority over property/animal damage, and algorithms must strictly prohibit discrimination based on personal characteristics such as age, gender, or social status"
      },
      {
        "id": "C",
        "text": "Autonomous cars should always swerve onto crowded sidewalks"
      },
      {
        "id": "D",
        "text": "Decisions should be randomized by a lottery"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Protection of human life has top priority over property/animal damage, and algorithms must strictly prohibit discrimination based on personal characteristics such as age, gender, or social status).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q100",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "core-syllabus",
    "topicName": "Section A: Core Syllabus & Graded Assessment MCQs",
    "partName": "Section A: Core Syllabus & Platform Graded MCQs (100 MCQs)",
    "question": "[Coursera Graded] Which three interconnected pillars determine whether a self-driving vehicle is safe to deploy commercially on public roads?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Paint color, leather seats, and sound system"
      },
      {
        "id": "B",
        "text": "Functional Safety (ISO 26262), Safety of the Intended Functionality (SOTIF / ISO 21448), and Automotive Cybersecurity (ISO/SAE 21434)"
      },
      {
        "id": "C",
        "text": "Marketing budget, dealership count, and tire brand"
      },
      {
        "id": "D",
        "text": "Top speed, cabin legroom, and trunk volume"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Functional Safety (ISO 26262), Safety of the Intended Functionality (SOTIF / ISO 21448), and Automotive Cybersecurity (ISO/SAE 21434)).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q101",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages (Passages 1–10)",
    "partName": "Section B: 10 Unseen Case-Study Passages (50 MCQs)",
    "sectionName": "Passage 1: SAE J3016 Levels of Automation & Operational Design Domain (ODD)",
    "passage": "Passage 1: SAE J3016 Levels of Automation & Operational Design Domain (ODD)\n\nThe SAE J3016 standard classifies driving automation into six levels, ranging from Level 0 (No Automation) to Level 5 (Full Automation), based on how the Dynamic Driving Task (DDT) and DDT fallback responsibilities are divided between the human user and the automated driving system. At Level 2 (Partial Automation), the system executes both steering and acceleration/deceleration simultaneously, yet the human driver must continuously supervise the environment and perform Object and Event Detection and Response (OEDR). By contrast, at Level 3 (Conditional Automation), the system handles full OEDR within a defined Operational Design Domain (ODD)—such as divided highways under 60 km/h in clear weather— allowing the driver to engage in secondary tasks until the system issues a takeover request. Level 4 (High Automation) eliminates the human fallback requirement entirely within its ODD; if a weather boundary or sensor fault occurs and the passenger does not respond, the vehicle autonomously executes a maneuver to achieve a Minimal Risk Condition (MRC).",
    "question": "What is the primary criterion used by SAE J3016 to distinguish between automation levels 0 through 5?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "The top speed and engine horsepower of the vehicle"
      },
      {
        "id": "B",
        "text": "How the Dynamic Driving Task (DDT) and DDT fallback responsibilities are allocated between the human driver and the automated system"
      },
      {
        "id": "C",
        "text": "Whether the vehicle is powered by gasoline or electricity"
      },
      {
        "id": "D",
        "text": "The number of cameras mounted on the roof"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (How the Dynamic Driving Task (DDT) and DDT fallback responsibilities are allocated between the human driver and the automated system).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q102",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages (Passages 1–10)",
    "partName": "Section B: 10 Unseen Case-Study Passages (50 MCQs)",
    "sectionName": "Passage 1: SAE J3016 Levels of Automation & Operational Design Domain (ODD)",
    "passage": "Passage 1: SAE J3016 Levels of Automation & Operational Design Domain (ODD)\n\nThe SAE J3016 standard classifies driving automation into six levels, ranging from Level 0 (No Automation) to Level 5 (Full Automation), based on how the Dynamic Driving Task (DDT) and DDT fallback responsibilities are divided between the human user and the automated driving system. At Level 2 (Partial Automation), the system executes both steering and acceleration/deceleration simultaneously, yet the human driver must continuously supervise the environment and perform Object and Event Detection and Response (OEDR). By contrast, at Level 3 (Conditional Automation), the system handles full OEDR within a defined Operational Design Domain (ODD)—such as divided highways under 60 km/h in clear weather— allowing the driver to engage in secondary tasks until the system issues a takeover request. Level 4 (High Automation) eliminates the human fallback requirement entirely within its ODD; if a weather boundary or sensor fault occurs and the passenger does not respond, the vehicle autonomously executes a maneuver to achieve a Minimal Risk Condition (MRC).",
    "question": "Who is responsible for Object and Event Detection and Response (OEDR) in an SAE Level 2 vehicle?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "The automated driving system exclusively"
      },
      {
        "id": "B",
        "text": "The human driver, who must continuously supervise the roadway environment"
      },
      {
        "id": "C",
        "text": "A remote call center operator"
      },
      {
        "id": "D",
        "text": "The HD map server"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (The human driver, who must continuously supervise the roadway environment).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q103",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages (Passages 1–10)",
    "partName": "Section B: 10 Unseen Case-Study Passages (50 MCQs)",
    "sectionName": "Passage 1: SAE J3016 Levels of Automation & Operational Design Domain (ODD)",
    "passage": "Passage 1: SAE J3016 Levels of Automation & Operational Design Domain (ODD)\n\nThe SAE J3016 standard classifies driving automation into six levels, ranging from Level 0 (No Automation) to Level 5 (Full Automation), based on how the Dynamic Driving Task (DDT) and DDT fallback responsibilities are divided between the human user and the automated driving system. At Level 2 (Partial Automation), the system executes both steering and acceleration/deceleration simultaneously, yet the human driver must continuously supervise the environment and perform Object and Event Detection and Response (OEDR). By contrast, at Level 3 (Conditional Automation), the system handles full OEDR within a defined Operational Design Domain (ODD)—such as divided highways under 60 km/h in clear weather— allowing the driver to engage in secondary tasks until the system issues a takeover request. Level 4 (High Automation) eliminates the human fallback requirement entirely within its ODD; if a weather boundary or sensor fault occurs and the passenger does not respond, the vehicle autonomously executes a maneuver to achieve a Minimal Risk Condition (MRC).",
    "question": "Under what condition can a human driver safely take their eyes off the road in an SAE Level 3 system?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "At any time, on any unpaved rural road, during a blizzard"
      },
      {
        "id": "B",
        "text": "While the system is operating within its certified Operational Design Domain (ODD), provided the driver remains receptive to a system takeover request"
      },
      {
        "id": "C",
        "text": "Only when the vehicle is parked in a garage"
      },
      {
        "id": "D",
        "text": "SAE Level 3 never permits eyes-off driving"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (While the system is operating within its certified Operational Design Domain (ODD), provided the driver remains receptive to a system takeover request).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q104",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages (Passages 1–10)",
    "partName": "Section B: 10 Unseen Case-Study Passages (50 MCQs)",
    "sectionName": "Passage 1: SAE J3016 Levels of Automation & Operational Design Domain (ODD)",
    "passage": "Passage 1: SAE J3016 Levels of Automation & Operational Design Domain (ODD)\n\nThe SAE J3016 standard classifies driving automation into six levels, ranging from Level 0 (No Automation) to Level 5 (Full Automation), based on how the Dynamic Driving Task (DDT) and DDT fallback responsibilities are divided between the human user and the automated driving system. At Level 2 (Partial Automation), the system executes both steering and acceleration/deceleration simultaneously, yet the human driver must continuously supervise the environment and perform Object and Event Detection and Response (OEDR). By contrast, at Level 3 (Conditional Automation), the system handles full OEDR within a defined Operational Design Domain (ODD)—such as divided highways under 60 km/h in clear weather— allowing the driver to engage in secondary tasks until the system issues a takeover request. Level 4 (High Automation) eliminates the human fallback requirement entirely within its ODD; if a weather boundary or sensor fault occurs and the passenger does not respond, the vehicle autonomously executes a maneuver to achieve a Minimal Risk Condition (MRC).",
    "question": "How does an SAE Level 4 vehicle respond if it approaches the boundary of its ODD (e.g., sudden heavy fog) and the passenger fails to take control?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "It immediately shuts off the engine in the middle of the fast lane"
      },
      {
        "id": "B",
        "text": "It autonomously transitions the vehicle to a safe Minimal Risk Condition (MRC) without requiring human intervention"
      },
      {
        "id": "C",
        "text": "It accelerates to exit the fog zone as quickly as possible"
      },
      {
        "id": "D",
        "text": "It disables all braking systems"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (It autonomously transitions the vehicle to a safe Minimal Risk Condition (MRC) without requiring human intervention).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q105",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages (Passages 1–10)",
    "partName": "Section B: 10 Unseen Case-Study Passages (50 MCQs)",
    "sectionName": "Passage 1: SAE J3016 Levels of Automation & Operational Design Domain (ODD)",
    "passage": "Passage 1: SAE J3016 Levels of Automation & Operational Design Domain (ODD)\n\nThe SAE J3016 standard classifies driving automation into six levels, ranging from Level 0 (No Automation) to Level 5 (Full Automation), based on how the Dynamic Driving Task (DDT) and DDT fallback responsibilities are divided between the human user and the automated driving system. At Level 2 (Partial Automation), the system executes both steering and acceleration/deceleration simultaneously, yet the human driver must continuously supervise the environment and perform Object and Event Detection and Response (OEDR). By contrast, at Level 3 (Conditional Automation), the system handles full OEDR within a defined Operational Design Domain (ODD)—such as divided highways under 60 km/h in clear weather— allowing the driver to engage in secondary tasks until the system issues a takeover request. Level 4 (High Automation) eliminates the human fallback requirement entirely within its ODD; if a weather boundary or sensor fault occurs and the passenger does not respond, the vehicle autonomously executes a maneuver to achieve a Minimal Risk Condition (MRC).",
    "question": "Which example in the passage illustrates a specific Operational Design Domain (ODD) constraint?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Divided highways under 60 km/h in clear weather"
      },
      {
        "id": "B",
        "text": "Unlimited global driving on all terrains in all weather conditions"
      },
      {
        "id": "C",
        "text": "Interior cabin air conditioning set to 22°C"
      },
      {
        "id": "D",
        "text": "Seatbelt buckle tension limits"
      }
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Correct answer: A (Divided highways under 60 km/h in clear weather).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q106",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages (Passages 1–10)",
    "partName": "Section B: 10 Unseen Case-Study Passages (50 MCQs)",
    "sectionName": "Passage 2: Multi-Modal Sensor Suite & Complementary Sensor Fusion",
    "passage": "Passage 2: Multi-Modal Sensor Suite & Complementary Sensor Fusion\n\nNo single automotive sensor can satisfy the perception requirements of safe autonomous driving across all distances, lighting, and weather conditions. High-resolution RGB cameras capture rich color and texture information indispensable for reading traffic signs, lane markings, and traffic signal states, yet they lack direct metric depth and degrade in glare or darkness. Spinning and solid-state LiDAR units emit near- infrared laser pulses to generate precise 3D point clouds accurate to a few centimeters, enabling exact bounding-box geometry, though dense fog, heavy snow, and exhaust plumes scatter laser light. Millimeter- wave 77 GHz Radar penetrates rain, fog, and dust effortlessly while measuring instantaneous radial velocity via the Doppler effect, albeit at much lower angular resolution than LiDAR or cameras. Consequently, self-driving stacks fuse all three modalities using temporally synchronized extrinsic calibrations so that each sensor's strengths compensate for another's weaknesses.",
    "question": "Which perception task relies uniquely on the color and texture capabilities of RGB cameras?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Measuring direct Doppler radial velocity"
      },
      {
        "id": "B",
        "text": "Interpreting traffic signal colors, painted lane lines, and text on road signs"
      },
      {
        "id": "C",
        "text": "Penetrating dense winter fog at 200 meters"
      },
      {
        "id": "D",
        "text": "Generating 3D time-of-flight laser point clouds"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Interpreting traffic signal colors, painted lane lines, and text on road signs).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q107",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages (Passages 1–10)",
    "partName": "Section B: 10 Unseen Case-Study Passages (50 MCQs)",
    "sectionName": "Passage 2: Multi-Modal Sensor Suite & Complementary Sensor Fusion",
    "passage": "Passage 2: Multi-Modal Sensor Suite & Complementary Sensor Fusion\n\nNo single automotive sensor can satisfy the perception requirements of safe autonomous driving across all distances, lighting, and weather conditions. High-resolution RGB cameras capture rich color and texture information indispensable for reading traffic signs, lane markings, and traffic signal states, yet they lack direct metric depth and degrade in glare or darkness. Spinning and solid-state LiDAR units emit near- infrared laser pulses to generate precise 3D point clouds accurate to a few centimeters, enabling exact bounding-box geometry, though dense fog, heavy snow, and exhaust plumes scatter laser light. Millimeter- wave 77 GHz Radar penetrates rain, fog, and dust effortlessly while measuring instantaneous radial velocity via the Doppler effect, albeit at much lower angular resolution than LiDAR or cameras. Consequently, self-driving stacks fuse all three modalities using temporally synchronized extrinsic calibrations so that each sensor's strengths compensate for another's weaknesses.",
    "question": "What physical phenomenon degrades LiDAR performance during dense fog or heavy snowfall?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Magnetic interference from the Earth's poles"
      },
      {
        "id": "B",
        "text": "Scattering and attenuation of near-infrared laser pulses by airborne water droplets and snowflakes"
      },
      {
        "id": "C",
        "text": "Overheating of the camera image sensor"
      },
      {
        "id": "D",
        "text": "Loss of GPS satellite clock synchronization"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Scattering and attenuation of near-infrared laser pulses by airborne water droplets and snowflakes).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q108",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages (Passages 1–10)",
    "partName": "Section B: 10 Unseen Case-Study Passages (50 MCQs)",
    "sectionName": "Passage 2: Multi-Modal Sensor Suite & Complementary Sensor Fusion",
    "passage": "Passage 2: Multi-Modal Sensor Suite & Complementary Sensor Fusion\n\nNo single automotive sensor can satisfy the perception requirements of safe autonomous driving across all distances, lighting, and weather conditions. High-resolution RGB cameras capture rich color and texture information indispensable for reading traffic signs, lane markings, and traffic signal states, yet they lack direct metric depth and degrade in glare or darkness. Spinning and solid-state LiDAR units emit near- infrared laser pulses to generate precise 3D point clouds accurate to a few centimeters, enabling exact bounding-box geometry, though dense fog, heavy snow, and exhaust plumes scatter laser light. Millimeter- wave 77 GHz Radar penetrates rain, fog, and dust effortlessly while measuring instantaneous radial velocity via the Doppler effect, albeit at much lower angular resolution than LiDAR or cameras. Consequently, self-driving stacks fuse all three modalities using temporally synchronized extrinsic calibrations so that each sensor's strengths compensate for another's weaknesses.",
    "question": "What two key advantages does 77 GHz automotive radar contribute to the sensor suite?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "4K color resolution and low power consumption"
      },
      {
        "id": "B",
        "text": "All-weather penetration (rain, fog, dust) and direct radial velocity measurement via the Doppler effect"
      },
      {
        "id": "C",
        "text": "Zero angular beamwidth and optical character recognition"
      },
      {
        "id": "D",
        "text": "Centimeter-accurate text reading and thermal imaging"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (All-weather penetration (rain, fog, dust) and direct radial velocity measurement via the Doppler effect).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q109",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages (Passages 1–10)",
    "partName": "Section B: 10 Unseen Case-Study Passages (50 MCQs)",
    "sectionName": "Passage 2: Multi-Modal Sensor Suite & Complementary Sensor Fusion",
    "passage": "Passage 2: Multi-Modal Sensor Suite & Complementary Sensor Fusion\n\nNo single automotive sensor can satisfy the perception requirements of safe autonomous driving across all distances, lighting, and weather conditions. High-resolution RGB cameras capture rich color and texture information indispensable for reading traffic signs, lane markings, and traffic signal states, yet they lack direct metric depth and degrade in glare or darkness. Spinning and solid-state LiDAR units emit near- infrared laser pulses to generate precise 3D point clouds accurate to a few centimeters, enabling exact bounding-box geometry, though dense fog, heavy snow, and exhaust plumes scatter laser light. Millimeter- wave 77 GHz Radar penetrates rain, fog, and dust effortlessly while measuring instantaneous radial velocity via the Doppler effect, albeit at much lower angular resolution than LiDAR or cameras. Consequently, self-driving stacks fuse all three modalities using temporally synchronized extrinsic calibrations so that each sensor's strengths compensate for another's weaknesses.",
    "question": "What prerequisite is required to project 3D LiDAR points accurately onto 2D camera image pixels during sensor fusion?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Replacing the radar with ultrasonic sensors"
      },
      {
        "id": "B",
        "text": "Accurate extrinsic calibration (6-DoF spatial alignment) and strict temporal timestamp synchronization across sensors"
      },
      {
        "id": "C",
        "text": "Driving the vehicle at a constant speed of 10 km/h"
      },
      {
        "id": "D",
        "text": "Turning off the vehicle headlights"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Accurate extrinsic calibration (6-DoF spatial alignment) and strict temporal timestamp synchronization across sensors).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q110",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages (Passages 1–10)",
    "partName": "Section B: 10 Unseen Case-Study Passages (50 MCQs)",
    "sectionName": "Passage 2: Multi-Modal Sensor Suite & Complementary Sensor Fusion",
    "passage": "Passage 2: Multi-Modal Sensor Suite & Complementary Sensor Fusion\n\nNo single automotive sensor can satisfy the perception requirements of safe autonomous driving across all distances, lighting, and weather conditions. High-resolution RGB cameras capture rich color and texture information indispensable for reading traffic signs, lane markings, and traffic signal states, yet they lack direct metric depth and degrade in glare or darkness. Spinning and solid-state LiDAR units emit near- infrared laser pulses to generate precise 3D point clouds accurate to a few centimeters, enabling exact bounding-box geometry, though dense fog, heavy snow, and exhaust plumes scatter laser light. Millimeter- wave 77 GHz Radar penetrates rain, fog, and dust effortlessly while measuring instantaneous radial velocity via the Doppler effect, albeit at much lower angular resolution than LiDAR or cameras. Consequently, self-driving stacks fuse all three modalities using temporally synchronized extrinsic calibrations so that each sensor's strengths compensate for another's weaknesses.",
    "question": "Why do autonomous vehicles avoid relying exclusively on a single sensor modality?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Because international law bans single-sensor vehicles"
      },
      {
        "id": "B",
        "text": "Because every individual sensor has physical failure modes in specific lighting, weather, or geometric conditions that complementary fusion overcomes"
      },
      {
        "id": "C",
        "text": "Because single sensors cannot connect to a CAN bus"
      },
      {
        "id": "D",
        "text": "Because multi-sensor setups consume less electricity"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Because every individual sensor has physical failure modes in specific lighting, weather, or geometric conditions that complementary fusion overcomes).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q111",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages (Passages 1–10)",
    "partName": "Section B: 10 Unseen Case-Study Passages (50 MCQs)",
    "sectionName": "Passage 3: State Estimation, Extended Kalman Filters, and Urban Localization",
    "passage": "Passage 3: State Estimation, Extended Kalman Filters, and Urban Localization\n\nTo navigate safely within a lane, an autonomous vehicle must know its 6-DoF pose (position and orientation) within a few centimeters at all times. While Real-Time Kinematic (RTK) GNSS provides centimeter-level global coordinates under open skies, urban skyscrapers induce severe multipath reflections and signal blockages. Meanwhile, Inertial Measurement Units (IMUs) and wheel odometers provide high-rate relative motion updates at 100–200 Hz, but integrating noisy acceleration and angular rate measurements leads to unbounded drift within seconds. To overcome both limitations, state estimation modules employ an Extended Kalman Filter (EKF) or Error-State Kalman Filter (ESKF) to fuse high- frequency IMU kinematics during the prediction step with intermittent GNSS, LiDAR HD-map matching, and visual odometry observations during the measurement update step.",
    "question": "What happens to RTK-GNSS positioning accuracy when an autonomous vehicle enters a dense downtown area with tall skyscrapers?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Accuracy improves to sub-millimeter precision"
      },
      {
        "id": "B",
        "text": "Accuracy degrades due to satellite signal blockage and multipath reflections off buildings"
      },
      {
        "id": "C",
        "text": "GNSS switches automatically to sonar"
      },
      {
        "id": "D",
        "text": "The receiver consumes zero power"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Accuracy degrades due to satellite signal blockage and multipath reflections off buildings).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q112",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages (Passages 1–10)",
    "partName": "Section B: 10 Unseen Case-Study Passages (50 MCQs)",
    "sectionName": "Passage 3: State Estimation, Extended Kalman Filters, and Urban Localization",
    "passage": "Passage 3: State Estimation, Extended Kalman Filters, and Urban Localization\n\nTo navigate safely within a lane, an autonomous vehicle must know its 6-DoF pose (position and orientation) within a few centimeters at all times. While Real-Time Kinematic (RTK) GNSS provides centimeter-level global coordinates under open skies, urban skyscrapers induce severe multipath reflections and signal blockages. Meanwhile, Inertial Measurement Units (IMUs) and wheel odometers provide high-rate relative motion updates at 100–200 Hz, but integrating noisy acceleration and angular rate measurements leads to unbounded drift within seconds. To overcome both limitations, state estimation modules employ an Extended Kalman Filter (EKF) or Error-State Kalman Filter (ESKF) to fuse high- frequency IMU kinematics during the prediction step with intermittent GNSS, LiDAR HD-map matching, and visual odometry observations during the measurement update step.",
    "question": "Why are IMUs and wheel encoders valuable in state estimation despite suffering from long- term drift?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "They provide high-frequency (100–200 Hz), self-contained relative motion updates unaffected by external weather or satellite outages"
      },
      {
        "id": "B",
        "text": "They measure absolute latitude and longitude directly"
      },
      {
        "id": "C",
        "text": "They never experience sensor bias or wheel slip"
      },
      {
        "id": "D",
        "text": "They detect surrounding vehicles"
      }
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Correct answer: A (They provide high-frequency (100–200 Hz), self-contained relative motion updates unaffected by external weather or satellite outages).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q113",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages (Passages 1–10)",
    "partName": "Section B: 10 Unseen Case-Study Passages (50 MCQs)",
    "sectionName": "Passage 3: State Estimation, Extended Kalman Filters, and Urban Localization",
    "passage": "Passage 3: State Estimation, Extended Kalman Filters, and Urban Localization\n\nTo navigate safely within a lane, an autonomous vehicle must know its 6-DoF pose (position and orientation) within a few centimeters at all times. While Real-Time Kinematic (RTK) GNSS provides centimeter-level global coordinates under open skies, urban skyscrapers induce severe multipath reflections and signal blockages. Meanwhile, Inertial Measurement Units (IMUs) and wheel odometers provide high-rate relative motion updates at 100–200 Hz, but integrating noisy acceleration and angular rate measurements leads to unbounded drift within seconds. To overcome both limitations, state estimation modules employ an Extended Kalman Filter (EKF) or Error-State Kalman Filter (ESKF) to fuse high- frequency IMU kinematics during the prediction step with intermittent GNSS, LiDAR HD-map matching, and visual odometry observations during the measurement update step.",
    "question": "In an Extended Kalman Filter (EKF) localization pipeline, which sensor typically drives the high-rate Prediction (Time Update) step?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "The rear-view parking camera"
      },
      {
        "id": "B",
        "text": "The Inertial Measurement Unit (IMU)"
      },
      {
        "id": "C",
        "text": "The cloud weather server"
      },
      {
        "id": "D",
        "text": "The tire pressure monitor"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (The Inertial Measurement Unit (IMU)).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q114",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages (Passages 1–10)",
    "partName": "Section B: 10 Unseen Case-Study Passages (50 MCQs)",
    "sectionName": "Passage 3: State Estimation, Extended Kalman Filters, and Urban Localization",
    "passage": "Passage 3: State Estimation, Extended Kalman Filters, and Urban Localization\n\nTo navigate safely within a lane, an autonomous vehicle must know its 6-DoF pose (position and orientation) within a few centimeters at all times. While Real-Time Kinematic (RTK) GNSS provides centimeter-level global coordinates under open skies, urban skyscrapers induce severe multipath reflections and signal blockages. Meanwhile, Inertial Measurement Units (IMUs) and wheel odometers provide high-rate relative motion updates at 100–200 Hz, but integrating noisy acceleration and angular rate measurements leads to unbounded drift within seconds. To overcome both limitations, state estimation modules employ an Extended Kalman Filter (EKF) or Error-State Kalman Filter (ESKF) to fuse high- frequency IMU kinematics during the prediction step with intermittent GNSS, LiDAR HD-map matching, and visual odometry observations during the measurement update step.",
    "question": "Which observations are fused during the EKF Measurement Update step to correct IMU drift in urban canyons?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Cabin air temperature and fuel level"
      },
      {
        "id": "B",
        "text": "Intermittent GNSS fixes, LiDAR HD-map scan matching, and visual odometry"
      },
      {
        "id": "C",
        "text": "Steering wheel leather temperature"
      },
      {
        "id": "D",
        "text": "Windshield wiper frequency"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Intermittent GNSS fixes, LiDAR HD-map scan matching, and visual odometry).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q115",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages (Passages 1–10)",
    "partName": "Section B: 10 Unseen Case-Study Passages (50 MCQs)",
    "sectionName": "Passage 3: State Estimation, Extended Kalman Filters, and Urban Localization",
    "passage": "Passage 3: State Estimation, Extended Kalman Filters, and Urban Localization\n\nTo navigate safely within a lane, an autonomous vehicle must know its 6-DoF pose (position and orientation) within a few centimeters at all times. While Real-Time Kinematic (RTK) GNSS provides centimeter-level global coordinates under open skies, urban skyscrapers induce severe multipath reflections and signal blockages. Meanwhile, Inertial Measurement Units (IMUs) and wheel odometers provide high-rate relative motion updates at 100–200 Hz, but integrating noisy acceleration and angular rate measurements leads to unbounded drift within seconds. To overcome both limitations, state estimation modules employ an Extended Kalman Filter (EKF) or Error-State Kalman Filter (ESKF) to fuse high- frequency IMU kinematics during the prediction step with intermittent GNSS, LiDAR HD-map matching, and visual odometry observations during the measurement update step.",
    "question": "What level of lateral positioning precision is generally required for safe autonomous lane- level navigation?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Within 10 to 15 meters"
      },
      {
        "id": "B",
        "text": "Within a few centimeters"
      },
      {
        "id": "C",
        "text": "Within 500 meters"
      },
      {
        "id": "D",
        "text": "Within 1 kilometer"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Within a few centimeters).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q116",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages (Passages 1–10)",
    "partName": "Section B: 10 Unseen Case-Study Passages (50 MCQs)",
    "sectionName": "Passage 4: Vehicle Modeling — Kinematic vs. Dynamic Bicycle Models",
    "passage": "Passage 4: Vehicle Modeling — Kinematic vs. Dynamic Bicycle Models\n\nControl engineers rely on mathematical vehicle models to predict how steering, throttle, and braking inputs alter a vehicle's trajectory. The Kinematic Bicycle Model simplifies a four-wheeled car into a two-wheeled planar vehicle by lumping the front wheels into one steerable wheel and the rear wheels into one fixed wheel. Because it relies solely on geometric relationships—such as wheelbase length L and steering angle δ—assuming zero tire slip angle, it is computationally simple and effective at low speeds (such as automated parking and urban maneuvering under 30 km/h). However, during high-speed highway lane changes or cornering on wet asphalt, lateral tire forces deform the tire contact patch, generating significant slip angles. Under these dynamic regimes, controllers must employ a Dynamic Bicycle Model incorporating vehicle mass, yaw moment of inertia, and front/rear tire cornering stiffness to prevent understeer or oversteer spinouts.",
    "question": "Which physical parameters are required by the Kinematic Bicycle Model?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Tire rubber chemical compound and brake pad temperature"
      },
      {
        "id": "B",
        "text": "Geometric parameters such as wheelbase length (L) and front steering angle (δ)"
      },
      {
        "id": "C",
        "text": "Aerodynamic lift coefficient and engine cylinder displacement"
      },
      {
        "id": "D",
        "text": "Battery cell internal resistance"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Geometric parameters such as wheelbase length (L) and front steering angle (δ)).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q117",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages (Passages 1–10)",
    "partName": "Section B: 10 Unseen Case-Study Passages (50 MCQs)",
    "sectionName": "Passage 4: Vehicle Modeling — Kinematic vs. Dynamic Bicycle Models",
    "passage": "Passage 4: Vehicle Modeling — Kinematic vs. Dynamic Bicycle Models\n\nControl engineers rely on mathematical vehicle models to predict how steering, throttle, and braking inputs alter a vehicle's trajectory. The Kinematic Bicycle Model simplifies a four-wheeled car into a two-wheeled planar vehicle by lumping the front wheels into one steerable wheel and the rear wheels into one fixed wheel. Because it relies solely on geometric relationships—such as wheelbase length L and steering angle δ—assuming zero tire slip angle, it is computationally simple and effective at low speeds (such as automated parking and urban maneuvering under 30 km/h). However, during high-speed highway lane changes or cornering on wet asphalt, lateral tire forces deform the tire contact patch, generating significant slip angles. Under these dynamic regimes, controllers must employ a Dynamic Bicycle Model incorporating vehicle mass, yaw moment of inertia, and front/rear tire cornering stiffness to prevent understeer or oversteer spinouts.",
    "question": "In which driving regime is the Kinematic Bicycle Model most accurate and practical?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "High-speed racing on wet tracks"
      },
      {
        "id": "B",
        "text": "Low-speed urban driving and automated parking maneuvers (typically below 30 km/h) where tire slip angles are negligible"
      },
      {
        "id": "C",
        "text": "Emergency evasive swerving on black ice"
      },
      {
        "id": "D",
        "text": "Off-road desert dune jumping"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Low-speed urban driving and automated parking maneuvers (typically below 30 km/h) where tire slip angles are negligible).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q118",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages (Passages 1–10)",
    "partName": "Section B: 10 Unseen Case-Study Passages (50 MCQs)",
    "sectionName": "Passage 4: Vehicle Modeling — Kinematic vs. Dynamic Bicycle Models",
    "passage": "Passage 4: Vehicle Modeling — Kinematic vs. Dynamic Bicycle Models\n\nControl engineers rely on mathematical vehicle models to predict how steering, throttle, and braking inputs alter a vehicle's trajectory. The Kinematic Bicycle Model simplifies a four-wheeled car into a two-wheeled planar vehicle by lumping the front wheels into one steerable wheel and the rear wheels into one fixed wheel. Because it relies solely on geometric relationships—such as wheelbase length L and steering angle δ—assuming zero tire slip angle, it is computationally simple and effective at low speeds (such as automated parking and urban maneuvering under 30 km/h). However, during high-speed highway lane changes or cornering on wet asphalt, lateral tire forces deform the tire contact patch, generating significant slip angles. Under these dynamic regimes, controllers must employ a Dynamic Bicycle Model incorporating vehicle mass, yaw moment of inertia, and front/rear tire cornering stiffness to prevent understeer or oversteer spinouts.",
    "question": "What physical phenomenon invalidates the Kinematic Bicycle Model during high-speed cornering?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "The wheelbase shrinks by 50%"
      },
      {
        "id": "B",
        "text": "Lateral tire forces deform the tire contact patch, creating non-zero tire slip angles and lateral sliding"
      },
      {
        "id": "C",
        "text": "The rear wheels begin steering automatically"
      },
      {
        "id": "D",
        "text": "Gravity ceases to act on the vehicle"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Lateral tire forces deform the tire contact patch, creating non-zero tire slip angles and lateral sliding).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q119",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages (Passages 1–10)",
    "partName": "Section B: 10 Unseen Case-Study Passages (50 MCQs)",
    "sectionName": "Passage 4: Vehicle Modeling — Kinematic vs. Dynamic Bicycle Models",
    "passage": "Passage 4: Vehicle Modeling — Kinematic vs. Dynamic Bicycle Models\n\nControl engineers rely on mathematical vehicle models to predict how steering, throttle, and braking inputs alter a vehicle's trajectory. The Kinematic Bicycle Model simplifies a four-wheeled car into a two-wheeled planar vehicle by lumping the front wheels into one steerable wheel and the rear wheels into one fixed wheel. Because it relies solely on geometric relationships—such as wheelbase length L and steering angle δ—assuming zero tire slip angle, it is computationally simple and effective at low speeds (such as automated parking and urban maneuvering under 30 km/h). However, during high-speed highway lane changes or cornering on wet asphalt, lateral tire forces deform the tire contact patch, generating significant slip angles. Under these dynamic regimes, controllers must employ a Dynamic Bicycle Model incorporating vehicle mass, yaw moment of inertia, and front/rear tire cornering stiffness to prevent understeer or oversteer spinouts.",
    "question": "Which additional parameters are incorporated into a Dynamic Bicycle Model?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Passenger seat fabric color and infotainment screen size"
      },
      {
        "id": "B",
        "text": "Vehicle mass, yaw moment of inertia, and front/rear tire cornering stiffness"
      },
      {
        "id": "C",
        "text": "GPS satellite ephemeris tables"
      },
      {
        "id": "D",
        "text": "CAN bus message IDs"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Vehicle mass, yaw moment of inertia, and front/rear tire cornering stiffness).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q120",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages (Passages 1–10)",
    "partName": "Section B: 10 Unseen Case-Study Passages (50 MCQs)",
    "sectionName": "Passage 4: Vehicle Modeling — Kinematic vs. Dynamic Bicycle Models",
    "passage": "Passage 4: Vehicle Modeling — Kinematic vs. Dynamic Bicycle Models\n\nControl engineers rely on mathematical vehicle models to predict how steering, throttle, and braking inputs alter a vehicle's trajectory. The Kinematic Bicycle Model simplifies a four-wheeled car into a two-wheeled planar vehicle by lumping the front wheels into one steerable wheel and the rear wheels into one fixed wheel. Because it relies solely on geometric relationships—such as wheelbase length L and steering angle δ—assuming zero tire slip angle, it is computationally simple and effective at low speeds (such as automated parking and urban maneuvering under 30 km/h). However, during high-speed highway lane changes or cornering on wet asphalt, lateral tire forces deform the tire contact patch, generating significant slip angles. Under these dynamic regimes, controllers must employ a Dynamic Bicycle Model incorporating vehicle mass, yaw moment of inertia, and front/rear tire cornering stiffness to prevent understeer or oversteer spinouts.",
    "question": "What dangerous handling behaviors can occur at high speed if a controller ignores tire dynamics and slip angles?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Excessive cabin cooling"
      },
      {
        "id": "B",
        "text": "Vehicle instability such as severe understeer or oversteer spinouts"
      },
      {
        "id": "C",
        "text": "Headlight bulb burnout"
      },
      {
        "id": "D",
        "text": "Premature windshield wiper activation"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Vehicle instability such as severe understeer or oversteer spinouts).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q121",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages (Passages 1–10)",
    "partName": "Section B: 10 Unseen Case-Study Passages (50 MCQs)",
    "sectionName": "Passage 5: Lateral Control — Pure Pursuit, Stanley, and Model Predictive Control",
    "passage": "Passage 5: Lateral Control — Pure Pursuit, Stanley, and Model Predictive Control\n\nOnce a local trajectory planner outputs a smooth reference path, the lateral controller computes the front wheel steering angle required to track it accurately. Pure Pursuit, a classic geometric controller, fits a circular arc from the vehicle's rear axle to a target waypoint located at a lookahead distance ld ahead on the path. While simple to tune, Pure Pursuit can cut corners on tight curves if ld is too large or oscillate if ld is too small. The Stanley controller improves tracking by referencing the front axle and explicitly combining heading error with a speed-normalized cross-track error term. For high-speed highway and evasive driving, Model Predictive Control (MPC) represents the industry benchmark: at every control cycle, MPC solves a constrained optimization problem over a receding horizon, accounting for vehicle dynamics, actuator steering rate limits, and road boundaries simultaneously.",
    "question": "What geometric shape does the Pure Pursuit controller fit between the vehicle's rear axle and the lookahead target point?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "A parabolic spline"
      },
      {
        "id": "B",
        "text": "A circular arc"
      },
      {
        "id": "C",
        "text": "A straight tangent line"
      },
      {
        "id": "D",
        "text": "A hyperbolic spiral"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (A circular arc).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q122",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages (Passages 1–10)",
    "partName": "Section B: 10 Unseen Case-Study Passages (50 MCQs)",
    "sectionName": "Passage 5: Lateral Control — Pure Pursuit, Stanley, and Model Predictive Control",
    "passage": "Passage 5: Lateral Control — Pure Pursuit, Stanley, and Model Predictive Control\n\nOnce a local trajectory planner outputs a smooth reference path, the lateral controller computes the front wheel steering angle required to track it accurately. Pure Pursuit, a classic geometric controller, fits a circular arc from the vehicle's rear axle to a target waypoint located at a lookahead distance ld ahead on the path. While simple to tune, Pure Pursuit can cut corners on tight curves if ld is too large or oscillate if ld is too small. The Stanley controller improves tracking by referencing the front axle and explicitly combining heading error with a speed-normalized cross-track error term. For high-speed highway and evasive driving, Model Predictive Control (MPC) represents the industry benchmark: at every control cycle, MPC solves a constrained optimization problem over a receding horizon, accounting for vehicle dynamics, actuator steering rate limits, and road boundaries simultaneously.",
    "question": "What trade-off arises when tuning the lookahead distance (ld) in Pure Pursuit?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Large ld increases battery drain; small ld disables brakes"
      },
      {
        "id": "B",
        "text": "Large ld causes corner-cutting on sharp turns, whereas small ld induces steering oscillations and instability"
      },
      {
        "id": "C",
        "text": "Large ld disables GPS; small ld disables LiDAR"
      },
      {
        "id": "D",
        "text": "There is no trade-off; any value works identically"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Large ld causes corner-cutting on sharp turns, whereas small ld induces steering oscillations and instability).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q123",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages (Passages 1–10)",
    "partName": "Section B: 10 Unseen Case-Study Passages (50 MCQs)",
    "sectionName": "Passage 5: Lateral Control — Pure Pursuit, Stanley, and Model Predictive Control",
    "passage": "Passage 5: Lateral Control — Pure Pursuit, Stanley, and Model Predictive Control\n\nOnce a local trajectory planner outputs a smooth reference path, the lateral controller computes the front wheel steering angle required to track it accurately. Pure Pursuit, a classic geometric controller, fits a circular arc from the vehicle's rear axle to a target waypoint located at a lookahead distance ld ahead on the path. While simple to tune, Pure Pursuit can cut corners on tight curves if ld is too large or oscillate if ld is too small. The Stanley controller improves tracking by referencing the front axle and explicitly combining heading error with a speed-normalized cross-track error term. For high-speed highway and evasive driving, Model Predictive Control (MPC) represents the industry benchmark: at every control cycle, MPC solves a constrained optimization problem over a receding horizon, accounting for vehicle dynamics, actuator steering rate limits, and road boundaries simultaneously.",
    "question": "Which two error terms does the Stanley lateral controller combine to determine the steering angle?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Battery voltage error and tire pressure error"
      },
      {
        "id": "B",
        "text": "Heading error (angle between vehicle heading and path tangent) and speed-normalized cross-track error measured at the front axle"
      },
      {
        "id": "C",
        "text": "Altitude error and cabin temperature error"
      },
      {
        "id": "D",
        "text": "Radar Doppler error and camera exposure error"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Heading error (angle between vehicle heading and path tangent) and speed-normalized cross-track error measured at the front axle).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q124",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages (Passages 1–10)",
    "partName": "Section B: 10 Unseen Case-Study Passages (50 MCQs)",
    "sectionName": "Passage 5: Lateral Control — Pure Pursuit, Stanley, and Model Predictive Control",
    "passage": "Passage 5: Lateral Control — Pure Pursuit, Stanley, and Model Predictive Control\n\nOnce a local trajectory planner outputs a smooth reference path, the lateral controller computes the front wheel steering angle required to track it accurately. Pure Pursuit, a classic geometric controller, fits a circular arc from the vehicle's rear axle to a target waypoint located at a lookahead distance ld ahead on the path. While simple to tune, Pure Pursuit can cut corners on tight curves if ld is too large or oscillate if ld is too small. The Stanley controller improves tracking by referencing the front axle and explicitly combining heading error with a speed-normalized cross-track error term. For high-speed highway and evasive driving, Model Predictive Control (MPC) represents the industry benchmark: at every control cycle, MPC solves a constrained optimization problem over a receding horizon, accounting for vehicle dynamics, actuator steering rate limits, and road boundaries simultaneously.",
    "question": "Why is Model Predictive Control (MPC) preferred over geometric controllers for high-speed autonomous driving?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "MPC requires no mathematical model of the car"
      },
      {
        "id": "B",
        "text": "MPC explicitly incorporates vehicle dynamics, physical actuator rate/angle saturation limits, and road/obstacle constraints over a receding horizon"
      },
      {
        "id": "C",
        "text": "MPC uses only open-loop lookup tables"
      },
      {
        "id": "D",
        "text": "MPC eliminates the need for steering motors"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (MPC explicitly incorporates vehicle dynamics, physical actuator rate/angle saturation limits, and road/obstacle constraints over a receding horizon).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q125",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages (Passages 1–10)",
    "partName": "Section B: 10 Unseen Case-Study Passages (50 MCQs)",
    "sectionName": "Passage 5: Lateral Control — Pure Pursuit, Stanley, and Model Predictive Control",
    "passage": "Passage 5: Lateral Control — Pure Pursuit, Stanley, and Model Predictive Control\n\nOnce a local trajectory planner outputs a smooth reference path, the lateral controller computes the front wheel steering angle required to track it accurately. Pure Pursuit, a classic geometric controller, fits a circular arc from the vehicle's rear axle to a target waypoint located at a lookahead distance ld ahead on the path. While simple to tune, Pure Pursuit can cut corners on tight curves if ld is too large or oscillate if ld is too small. The Stanley controller improves tracking by referencing the front axle and explicitly combining heading error with a speed-normalized cross-track error term. For high-speed highway and evasive driving, Model Predictive Control (MPC) represents the industry benchmark: at every control cycle, MPC solves a constrained optimization problem over a receding horizon, accounting for vehicle dynamics, actuator steering rate limits, and road boundaries simultaneously.",
    "question": "How frequently does an MPC controller re-solve its receding-horizon optimization problem?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Once per year during vehicle inspection"
      },
      {
        "id": "B",
        "text": "At every control cycle using updated vehicle state feedback, applying only the first optimal control command"
      },
      {
        "id": "C",
        "text": "Only when the vehicle comes to a complete stop"
      },
      {
        "id": "D",
        "text": "Once at the start of a journey"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (At every control cycle using updated vehicle state feedback, applying only the first optimal control command).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q126",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages (Passages 1–10)",
    "partName": "Section B: 10 Unseen Case-Study Passages (50 MCQs)",
    "sectionName": "Passage 6: Hierarchical Motion Planning & Frenet Frame Trajectory Generation",
    "passage": "Passage 6: Hierarchical Motion Planning & Frenet Frame Trajectory Generation\n\nAutonomous motion planning decomposes the complex task of navigating from origin to destination into three hierarchical layers. First, the Mission Planner computes a macroscopic route over the road network graph using A* search. Second, the Behavioral Planner evaluates surrounding traffic agents, traffic lights, and right-of-way rules to select a discrete maneuver such as lane keeping, overtaking, or yielding at an intersection. Third, the Local Trajectory Planner generates a continuous, collision-free, dynamically feasible trajectory. To simplify trajectory generation along winding roads, planners transform Cartesian coordinates (x, y) into the curvilinear Frenet frame (s, d), where s denotes longitudinal distance along the road centerline and d denotes lateral offset. By pairing quintic polynomials in d(t) with quartic or quintic polynomials in s(t), the planner produces smooth, jerk-minimized trajectories evaluated against a multi- objective cost function for safety, comfort, and progress.",
    "question": "Which planning layer decides whether the vehicle should yield at an intersection or execute a lane change?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Mission Planner"
      },
      {
        "id": "B",
        "text": "Behavioral Planner"
      },
      {
        "id": "C",
        "text": "Wheel Odometry Sensor"
      },
      {
        "id": "D",
        "text": "CAN Bus Transceiver"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Behavioral Planner).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q127",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages (Passages 1–10)",
    "partName": "Section B: 10 Unseen Case-Study Passages (50 MCQs)",
    "sectionName": "Passage 6: Hierarchical Motion Planning & Frenet Frame Trajectory Generation",
    "passage": "Passage 6: Hierarchical Motion Planning & Frenet Frame Trajectory Generation\n\nAutonomous motion planning decomposes the complex task of navigating from origin to destination into three hierarchical layers. First, the Mission Planner computes a macroscopic route over the road network graph using A* search. Second, the Behavioral Planner evaluates surrounding traffic agents, traffic lights, and right-of-way rules to select a discrete maneuver such as lane keeping, overtaking, or yielding at an intersection. Third, the Local Trajectory Planner generates a continuous, collision-free, dynamically feasible trajectory. To simplify trajectory generation along winding roads, planners transform Cartesian coordinates (x, y) into the curvilinear Frenet frame (s, d), where s denotes longitudinal distance along the road centerline and d denotes lateral offset. By pairing quintic polynomials in d(t) with quartic or quintic polynomials in s(t), the planner produces smooth, jerk-minimized trajectories evaluated against a multi- objective cost function for safety, comfort, and progress.",
    "question": "What do the coordinates \"s\" and \"d\" represent in the Frenet coordinate system?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Speed and deceleration"
      },
      {
        "id": "B",
        "text": "Longitudinal arc-length distance along the road centerline (s) and perpendicular lateral offset from the centerline (d)"
      },
      {
        "id": "C",
        "text": "Satellite count and Doppler shift"
      },
      {
        "id": "D",
        "text": "Steering torque and drivetrain gear"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Longitudinal arc-length distance along the road centerline (s) and perpendicular lateral offset from the centerline (d)).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q128",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages (Passages 1–10)",
    "partName": "Section B: 10 Unseen Case-Study Passages (50 MCQs)",
    "sectionName": "Passage 6: Hierarchical Motion Planning & Frenet Frame Trajectory Generation",
    "passage": "Passage 6: Hierarchical Motion Planning & Frenet Frame Trajectory Generation\n\nAutonomous motion planning decomposes the complex task of navigating from origin to destination into three hierarchical layers. First, the Mission Planner computes a macroscopic route over the road network graph using A* search. Second, the Behavioral Planner evaluates surrounding traffic agents, traffic lights, and right-of-way rules to select a discrete maneuver such as lane keeping, overtaking, or yielding at an intersection. Third, the Local Trajectory Planner generates a continuous, collision-free, dynamically feasible trajectory. To simplify trajectory generation along winding roads, planners transform Cartesian coordinates (x, y) into the curvilinear Frenet frame (s, d), where s denotes longitudinal distance along the road centerline and d denotes lateral offset. By pairing quintic polynomials in d(t) with quartic or quintic polynomials in s(t), the planner produces smooth, jerk-minimized trajectories evaluated against a multi- objective cost function for safety, comfort, and progress.",
    "question": "Why do local planners generate trajectories using quintic (5th-order) polynomials?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Because 5th-order polynomials require zero coefficients"
      },
      {
        "id": "B",
        "text": "They satisfy six boundary conditions (initial and final position, velocity, and acceleration) while minimizing jerk for smooth passenger comfort"
      },
      {
        "id": "C",
        "text": "They guarantee maximum lateral acceleration"
      },
      {
        "id": "D",
        "text": "They eliminate the need for HD maps"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (They satisfy six boundary conditions (initial and final position, velocity, and acceleration) while minimizing jerk for smooth passenger comfort).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q129",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages (Passages 1–10)",
    "partName": "Section B: 10 Unseen Case-Study Passages (50 MCQs)",
    "sectionName": "Passage 6: Hierarchical Motion Planning & Frenet Frame Trajectory Generation",
    "passage": "Passage 6: Hierarchical Motion Planning & Frenet Frame Trajectory Generation\n\nAutonomous motion planning decomposes the complex task of navigating from origin to destination into three hierarchical layers. First, the Mission Planner computes a macroscopic route over the road network graph using A* search. Second, the Behavioral Planner evaluates surrounding traffic agents, traffic lights, and right-of-way rules to select a discrete maneuver such as lane keeping, overtaking, or yielding at an intersection. Third, the Local Trajectory Planner generates a continuous, collision-free, dynamically feasible trajectory. To simplify trajectory generation along winding roads, planners transform Cartesian coordinates (x, y) into the curvilinear Frenet frame (s, d), where s denotes longitudinal distance along the road centerline and d denotes lateral offset. By pairing quintic polynomials in d(t) with quartic or quintic polynomials in s(t), the planner produces smooth, jerk-minimized trajectories evaluated against a multi- objective cost function for safety, comfort, and progress.",
    "question": "What criteria are balanced in a local trajectory planner's cost function when selecting the best candidate trajectory?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Cabin music volume and seat heating"
      },
      {
        "id": "B",
        "text": "Collision safety margin, passenger comfort (low jerk/acceleration), centerline adherence, and forward progress"
      },
      {
        "id": "C",
        "text": "Paint glossiness and tire brand"
      },
      {
        "id": "D",
        "text": "Cellular data roaming charges"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Collision safety margin, passenger comfort (low jerk/acceleration), centerline adherence, and forward progress).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q130",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages (Passages 1–10)",
    "partName": "Section B: 10 Unseen Case-Study Passages (50 MCQs)",
    "sectionName": "Passage 6: Hierarchical Motion Planning & Frenet Frame Trajectory Generation",
    "passage": "Passage 6: Hierarchical Motion Planning & Frenet Frame Trajectory Generation\n\nAutonomous motion planning decomposes the complex task of navigating from origin to destination into three hierarchical layers. First, the Mission Planner computes a macroscopic route over the road network graph using A* search. Second, the Behavioral Planner evaluates surrounding traffic agents, traffic lights, and right-of-way rules to select a discrete maneuver such as lane keeping, overtaking, or yielding at an intersection. Third, the Local Trajectory Planner generates a continuous, collision-free, dynamically feasible trajectory. To simplify trajectory generation along winding roads, planners transform Cartesian coordinates (x, y) into the curvilinear Frenet frame (s, d), where s denotes longitudinal distance along the road centerline and d denotes lateral offset. By pairing quintic polynomials in d(t) with quartic or quintic polynomials in s(t), the planner produces smooth, jerk-minimized trajectories evaluated against a multi- objective cost function for safety, comfort, and progress.",
    "question": "Which algorithm is cited in the passage for macroscopic route calculation in the Mission Planner?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "RANSAC"
      },
      {
        "id": "B",
        "text": "A* (A-Star) graph search"
      },
      {
        "id": "C",
        "text": "Non-Maximum Suppression"
      },
      {
        "id": "D",
        "text": "K-Means Clustering"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (A* (A-Star) graph search).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q131",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages (Passages 1–10)",
    "partName": "Section B: 10 Unseen Case-Study Passages (50 MCQs)",
    "sectionName": "Passage 7: Deep Learning Perception, 3D Object Detection, and Multi-Object Tracking",
    "passage": "Passage 7: Deep Learning Perception, 3D Object Detection, and Multi-Object Tracking\n\nModern autonomous perception relies on deep neural networks to convert raw camera pixels and unstructured 3D LiDAR point clouds into actionable object representations. For LiDAR point clouds, architectures such as PointPillars and VoxelNet discretize 3D space into vertical pillars or 3D voxels, extracting spatial features to regress oriented 3D bounding boxes (x, y, z, width, length, height, yaw) and semantic classes (vehicle, pedestrian, cyclist). Because single-frame detections suffer from occasional false negatives or frame-to-frame jitter, a Multi-Object Tracking (MOT) pipeline links detections across time. Algorithms like DeepSORT combine a Kalman Filter motion model with deep visual appearance embeddings and Hungarian bipartite matching to maintain persistent object IDs and estimate velocity vectors even when a pedestrian is temporarily occluded behind a parked truck.",
    "question": "How do LiDAR object detection networks like PointPillars and VoxelNet process unstructured 3D point clouds?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "By converting point clouds into audio waveforms"
      },
      {
        "id": "B",
        "text": "By organizing 3D points into structured vertical columns (pillars) or 3D grid cells (voxels) for neural network feature extraction"
      },
      {
        "id": "C",
        "text": "By discarding all elevation (z) coordinates"
      },
      {
        "id": "D",
        "text": "By manually labeling every point in real time"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (By organizing 3D points into structured vertical columns (pillars) or 3D grid cells (voxels) for neural network feature extraction).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q132",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages (Passages 1–10)",
    "partName": "Section B: 10 Unseen Case-Study Passages (50 MCQs)",
    "sectionName": "Passage 7: Deep Learning Perception, 3D Object Detection, and Multi-Object Tracking",
    "passage": "Passage 7: Deep Learning Perception, 3D Object Detection, and Multi-Object Tracking\n\nModern autonomous perception relies on deep neural networks to convert raw camera pixels and unstructured 3D LiDAR point clouds into actionable object representations. For LiDAR point clouds, architectures such as PointPillars and VoxelNet discretize 3D space into vertical pillars or 3D voxels, extracting spatial features to regress oriented 3D bounding boxes (x, y, z, width, length, height, yaw) and semantic classes (vehicle, pedestrian, cyclist). Because single-frame detections suffer from occasional false negatives or frame-to-frame jitter, a Multi-Object Tracking (MOT) pipeline links detections across time. Algorithms like DeepSORT combine a Kalman Filter motion model with deep visual appearance embeddings and Hungarian bipartite matching to maintain persistent object IDs and estimate velocity vectors even when a pedestrian is temporarily occluded behind a parked truck.",
    "question": "What seven geometric parameters define an oriented 3D bounding box output by a 3D object detector?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Latitude, longitude, altitude, speed, fuel, temperature, and voltage"
      },
      {
        "id": "B",
        "text": "Center position (x, y, z), dimensions (width, length, height), and heading orientation (yaw)"
      },
      {
        "id": "C",
        "text": "Red, green, blue, hue, saturation, value, and alpha"
      },
      {
        "id": "D",
        "text": "Roll, pitch, yaw, throttle, brake, gear, and clutch"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Center position (x, y, z), dimensions (width, length, height), and heading orientation (yaw)).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q133",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages (Passages 1–10)",
    "partName": "Section B: 10 Unseen Case-Study Passages (50 MCQs)",
    "sectionName": "Passage 7: Deep Learning Perception, 3D Object Detection, and Multi-Object Tracking",
    "passage": "Passage 7: Deep Learning Perception, 3D Object Detection, and Multi-Object Tracking\n\nModern autonomous perception relies on deep neural networks to convert raw camera pixels and unstructured 3D LiDAR point clouds into actionable object representations. For LiDAR point clouds, architectures such as PointPillars and VoxelNet discretize 3D space into vertical pillars or 3D voxels, extracting spatial features to regress oriented 3D bounding boxes (x, y, z, width, length, height, yaw) and semantic classes (vehicle, pedestrian, cyclist). Because single-frame detections suffer from occasional false negatives or frame-to-frame jitter, a Multi-Object Tracking (MOT) pipeline links detections across time. Algorithms like DeepSORT combine a Kalman Filter motion model with deep visual appearance embeddings and Hungarian bipartite matching to maintain persistent object IDs and estimate velocity vectors even when a pedestrian is temporarily occluded behind a parked truck.",
    "question": "Why is Multi-Object Tracking (MOT) essential downstream of single-frame object detection?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "To reduce camera lens distortion"
      },
      {
        "id": "B",
        "text": "To associate detections over time, suppress single-frame jitter/false negatives, maintain consistent object IDs across occlusions, and estimate object velocities"
      },
      {
        "id": "C",
        "text": "To calculate tire tread wear"
      },
      {
        "id": "D",
        "text": "To compress HD maps"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (To associate detections over time, suppress single-frame jitter/false negatives, maintain consistent object IDs across occlusions, and estimate object velocities).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q134",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages (Passages 1–10)",
    "partName": "Section B: 10 Unseen Case-Study Passages (50 MCQs)",
    "sectionName": "Passage 7: Deep Learning Perception, 3D Object Detection, and Multi-Object Tracking",
    "passage": "Passage 7: Deep Learning Perception, 3D Object Detection, and Multi-Object Tracking\n\nModern autonomous perception relies on deep neural networks to convert raw camera pixels and unstructured 3D LiDAR point clouds into actionable object representations. For LiDAR point clouds, architectures such as PointPillars and VoxelNet discretize 3D space into vertical pillars or 3D voxels, extracting spatial features to regress oriented 3D bounding boxes (x, y, z, width, length, height, yaw) and semantic classes (vehicle, pedestrian, cyclist). Because single-frame detections suffer from occasional false negatives or frame-to-frame jitter, a Multi-Object Tracking (MOT) pipeline links detections across time. Algorithms like DeepSORT combine a Kalman Filter motion model with deep visual appearance embeddings and Hungarian bipartite matching to maintain persistent object IDs and estimate velocity vectors even when a pedestrian is temporarily occluded behind a parked truck.",
    "question": "Which optimization algorithm is used in SORT and DeepSORT to solve frame-to-frame assignment between predicted tracks and new detections?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "The Hungarian Algorithm (Munkres bipartite matching)"
      },
      {
        "id": "B",
        "text": "The Fast Fourier Transform"
      },
      {
        "id": "C",
        "text": "Gradient Descent"
      },
      {
        "id": "D",
        "text": "Sieve of Eratosthenes"
      }
    ],
    "correctAnswers": [
      "A"
    ],
    "explanation": "Correct answer: A (The Hungarian Algorithm (Munkres bipartite matching)).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q135",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages (Passages 1–10)",
    "partName": "Section B: 10 Unseen Case-Study Passages (50 MCQs)",
    "sectionName": "Passage 7: Deep Learning Perception, 3D Object Detection, and Multi-Object Tracking",
    "passage": "Passage 7: Deep Learning Perception, 3D Object Detection, and Multi-Object Tracking\n\nModern autonomous perception relies on deep neural networks to convert raw camera pixels and unstructured 3D LiDAR point clouds into actionable object representations. For LiDAR point clouds, architectures such as PointPillars and VoxelNet discretize 3D space into vertical pillars or 3D voxels, extracting spatial features to regress oriented 3D bounding boxes (x, y, z, width, length, height, yaw) and semantic classes (vehicle, pedestrian, cyclist). Because single-frame detections suffer from occasional false negatives or frame-to-frame jitter, a Multi-Object Tracking (MOT) pipeline links detections across time. Algorithms like DeepSORT combine a Kalman Filter motion model with deep visual appearance embeddings and Hungarian bipartite matching to maintain persistent object IDs and estimate velocity vectors even when a pedestrian is temporarily occluded behind a parked truck.",
    "question": "How does DeepSORT maintain a pedestrian's identity after they walk behind a parked truck and reappear?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "By reading the pedestrian's smartphone MAC address"
      },
      {
        "id": "B",
        "text": "By matching deep visual appearance embeddings (Re-ID features) alongside Kalman Filter motion predictions"
      },
      {
        "id": "C",
        "text": "By stopping the vehicle until the pedestrian waves"
      },
      {
        "id": "D",
        "text": "By assuming all pedestrians move at 50 km/h"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (By matching deep visual appearance embeddings (Re-ID features) alongside Kalman Filter motion predictions).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q136",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages (Passages 1–10)",
    "partName": "Section B: 10 Unseen Case-Study Passages (50 MCQs)",
    "sectionName": "Passage 8: Functional Safety (ISO 26262), SOTIF (ISO 21448), and Redundant",
    "passage": "Passage 8: Functional Safety (ISO 26262), SOTIF (ISO 21448), and Redundant\n\nArchitectures Deploying driverless vehicles on public roads demands rigorous safety engineering across complementary standards. ISO 26262 governs Functional Safety, mitigating hazards caused by random hardware faults or systematic software bugs in electrical and electronic systems, assigning the strictest Automotive Safety Integrity Level (ASIL D) to critical actuation and compute paths. However, an autonomous vehicle can suffer a catastrophic collision even when every sensor and processor operates strictly within hardware specifications—for example, when low-angle sun glare blinds a camera or wet road reflections mimic lane markings. ISO 21448, known as Safety of the Intended Functionality (SOTIF), addresses these performance limitations and foreseeable misuse scenarios by systematically identifying unknown hazardous edge cases through simulation and field testing. To survive single-point hardware failures without a human backup driver, Level 4 vehicles implement fail-operational redundancy across power supplies, compute units, and drive-by-wire steering and braking actuators.",
    "question": "What types of hazards are specifically addressed by ISO 26262 (Functional Safety)?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Sun glare blinding a camera lens"
      },
      {
        "id": "B",
        "text": "Hazards caused by random hardware component failures and systematic software faults in automotive E/E systems"
      },
      {
        "id": "C",
        "text": "Traffic congestion during rush hour"
      },
      {
        "id": "D",
        "text": "High toll road fees"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Hazards caused by random hardware component failures and systematic software faults in automotive E/E systems).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q137",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages (Passages 1–10)",
    "partName": "Section B: 10 Unseen Case-Study Passages (50 MCQs)",
    "sectionName": "Passage 8: Functional Safety (ISO 26262), SOTIF (ISO 21448), and Redundant",
    "passage": "Passage 8: Functional Safety (ISO 26262), SOTIF (ISO 21448), and Redundant\n\nArchitectures Deploying driverless vehicles on public roads demands rigorous safety engineering across complementary standards. ISO 26262 governs Functional Safety, mitigating hazards caused by random hardware faults or systematic software bugs in electrical and electronic systems, assigning the strictest Automotive Safety Integrity Level (ASIL D) to critical actuation and compute paths. However, an autonomous vehicle can suffer a catastrophic collision even when every sensor and processor operates strictly within hardware specifications—for example, when low-angle sun glare blinds a camera or wet road reflections mimic lane markings. ISO 21448, known as Safety of the Intended Functionality (SOTIF), addresses these performance limitations and foreseeable misuse scenarios by systematically identifying unknown hazardous edge cases through simulation and field testing. To survive single-point hardware failures without a human backup driver, Level 4 vehicles implement fail-operational redundancy across power supplies, compute units, and drive-by-wire steering and braking actuators.",
    "question": "Which scenario illustrates a SOTIF (ISO 21448) hazard rather than an ISO 26262 hardware fault?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "A short circuit in the power steering motor controller"
      },
      {
        "id": "B",
        "text": "Low-angle sun glare blinding a fully functional camera or wet asphalt reflections fooling a lane detector"
      },
      {
        "id": "C",
        "text": "A severed CAN bus wire"
      },
      {
        "id": "D",
        "text": "A corrupted RAM memory bit"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Low-angle sun glare blinding a fully functional camera or wet asphalt reflections fooling a lane detector).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q138",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages (Passages 1–10)",
    "partName": "Section B: 10 Unseen Case-Study Passages (50 MCQs)",
    "sectionName": "Passage 8: Functional Safety (ISO 26262), SOTIF (ISO 21448), and Redundant",
    "passage": "Passage 8: Functional Safety (ISO 26262), SOTIF (ISO 21448), and Redundant\n\nArchitectures Deploying driverless vehicles on public roads demands rigorous safety engineering across complementary standards. ISO 26262 governs Functional Safety, mitigating hazards caused by random hardware faults or systematic software bugs in electrical and electronic systems, assigning the strictest Automotive Safety Integrity Level (ASIL D) to critical actuation and compute paths. However, an autonomous vehicle can suffer a catastrophic collision even when every sensor and processor operates strictly within hardware specifications—for example, when low-angle sun glare blinds a camera or wet road reflections mimic lane markings. ISO 21448, known as Safety of the Intended Functionality (SOTIF), addresses these performance limitations and foreseeable misuse scenarios by systematically identifying unknown hazardous edge cases through simulation and field testing. To survive single-point hardware failures without a human backup driver, Level 4 vehicles implement fail-operational redundancy across power supplies, compute units, and drive-by-wire steering and braking actuators.",
    "question": "Why do SAE Level 4 autonomous vehicles require \"Fail-Operational\" rather than merely \"Fail- Safe\" architectures?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Because fail-operational systems are cheaper to manufacture"
      },
      {
        "id": "B",
        "text": "Because without a human fallback driver, the vehicle cannot simply turn off; it must retain full steering, braking, and compute capability through a fault to reach a Minimal Risk Condition"
      },
      {
        "id": "C",
        "text": "Because fail-safe systems are banned in electric vehicles"
      },
      {
        "id": "D",
        "text": "Because fail-operational systems eliminate the need for software testing"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Because without a human fallback driver, the vehicle cannot simply turn off; it must retain full steering, braking, and compute capability through a fault to reach a Minimal Risk Condition).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q139",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages (Passages 1–10)",
    "partName": "Section B: 10 Unseen Case-Study Passages (50 MCQs)",
    "sectionName": "Passage 8: Functional Safety (ISO 26262), SOTIF (ISO 21448), and Redundant",
    "passage": "Passage 8: Functional Safety (ISO 26262), SOTIF (ISO 21448), and Redundant\n\nArchitectures Deploying driverless vehicles on public roads demands rigorous safety engineering across complementary standards. ISO 26262 governs Functional Safety, mitigating hazards caused by random hardware faults or systematic software bugs in electrical and electronic systems, assigning the strictest Automotive Safety Integrity Level (ASIL D) to critical actuation and compute paths. However, an autonomous vehicle can suffer a catastrophic collision even when every sensor and processor operates strictly within hardware specifications—for example, when low-angle sun glare blinds a camera or wet road reflections mimic lane markings. ISO 21448, known as Safety of the Intended Functionality (SOTIF), addresses these performance limitations and foreseeable misuse scenarios by systematically identifying unknown hazardous edge cases through simulation and field testing. To survive single-point hardware failures without a human backup driver, Level 4 vehicles implement fail-operational redundancy across power supplies, compute units, and drive-by-wire steering and braking actuators.",
    "question": "Which subsystems must feature dual redundancy in a fail-operational Level 4 platform according to the passage?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Cup holders and vanity mirrors"
      },
      {
        "id": "B",
        "text": "Power supplies, compute units, and drive-by-wire steering and braking actuators"
      },
      {
        "id": "C",
        "text": "Sunroof motors and windshield fluid nozzles"
      },
      {
        "id": "D",
        "text": "Trunk latches and floor mats"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Power supplies, compute units, and drive-by-wire steering and braking actuators).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q140",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages (Passages 1–10)",
    "partName": "Section B: 10 Unseen Case-Study Passages (50 MCQs)",
    "sectionName": "Passage 8: Functional Safety (ISO 26262), SOTIF (ISO 21448), and Redundant",
    "passage": "Passage 8: Functional Safety (ISO 26262), SOTIF (ISO 21448), and Redundant\n\nArchitectures Deploying driverless vehicles on public roads demands rigorous safety engineering across complementary standards. ISO 26262 governs Functional Safety, mitigating hazards caused by random hardware faults or systematic software bugs in electrical and electronic systems, assigning the strictest Automotive Safety Integrity Level (ASIL D) to critical actuation and compute paths. However, an autonomous vehicle can suffer a catastrophic collision even when every sensor and processor operates strictly within hardware specifications—for example, when low-angle sun glare blinds a camera or wet road reflections mimic lane markings. ISO 21448, known as Safety of the Intended Functionality (SOTIF), addresses these performance limitations and foreseeable misuse scenarios by systematically identifying unknown hazardous edge cases through simulation and field testing. To survive single-point hardware failures without a human backup driver, Level 4 vehicles implement fail-operational redundancy across power supplies, compute units, and drive-by-wire steering and braking actuators.",
    "question": "How does SOTIF reduce the region of \"unknown hazardous scenarios\" during vehicle development?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "By restricting vehicles to indoor warehouses"
      },
      {
        "id": "B",
        "text": "Through systematic scenario-based testing in high-fidelity simulation, closed-track edge-case evaluation, and real-world fleet data analysis"
      },
      {
        "id": "C",
        "text": "By disabling emergency collision avoidance"
      },
      {
        "id": "D",
        "text": "By ignoring rare weather conditions"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Through systematic scenario-based testing in high-fidelity simulation, closed-track edge-case evaluation, and real-world fleet data analysis).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q141",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages (Passages 1–10)",
    "partName": "Section B: 10 Unseen Case-Study Passages (50 MCQs)",
    "sectionName": "Passage 9: Simulation, Hardware-in-the-Loop (HIL), and Shadow Mode Validation",
    "passage": "Passage 9: Simulation, Hardware-in-the-Loop (HIL), and Shadow Mode Validation\n\nStatistical analyses demonstrate that demonstrating an autonomous vehicle's safety superiority over human drivers solely through physical road driving would require hundreds of millions to billions of miles— taking decades to accumulate. Consequently, developers rely on a multi-stage verification pyramid combining Software-in-the-Loop (SIL) simulation, Hardware-in-the-Loop (HIL) testing, closed-course proving grounds, and Shadow Mode fleet deployment. In simulation engines like CARLA, engineers parameterize thousands of adversarial edge cases—such as sudden pedestrian cut-ins, sensor dropouts, and slippery road friction—to stress-test planning and perception stacks safely. HIL benches further validate real-time timing constraints on target automotive SoCs. Finally, in Shadow Mode, candidate autonomy software runs passively alongside human drivers in production vehicles, logging counterfactual decisions whenever the AI's planned trajectory diverges from human behavior.",
    "question": "Why is physical road testing alone insufficient to validate the statistical safety of an autonomous vehicle?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Because physical cars cannot drive on highways"
      },
      {
        "id": "B",
        "text": "Accumulating hundreds of millions to billions of miles to encounter rare, safety-critical edge cases would take decades and pose unacceptable public risk"
      },
      {
        "id": "C",
        "text": "Because sensors only work in simulation"
      },
      {
        "id": "D",
        "text": "Because human drivers never make mistakes"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Accumulating hundreds of millions to billions of miles to encounter rare, safety-critical edge cases would take decades and pose unacceptable public risk).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q142",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages (Passages 1–10)",
    "partName": "Section B: 10 Unseen Case-Study Passages (50 MCQs)",
    "sectionName": "Passage 9: Simulation, Hardware-in-the-Loop (HIL), and Shadow Mode Validation",
    "passage": "Passage 9: Simulation, Hardware-in-the-Loop (HIL), and Shadow Mode Validation\n\nStatistical analyses demonstrate that demonstrating an autonomous vehicle's safety superiority over human drivers solely through physical road driving would require hundreds of millions to billions of miles— taking decades to accumulate. Consequently, developers rely on a multi-stage verification pyramid combining Software-in-the-Loop (SIL) simulation, Hardware-in-the-Loop (HIL) testing, closed-course proving grounds, and Shadow Mode fleet deployment. In simulation engines like CARLA, engineers parameterize thousands of adversarial edge cases—such as sudden pedestrian cut-ins, sensor dropouts, and slippery road friction—to stress-test planning and perception stacks safely. HIL benches further validate real-time timing constraints on target automotive SoCs. Finally, in Shadow Mode, candidate autonomy software runs passively alongside human drivers in production vehicles, logging counterfactual decisions whenever the AI's planned trajectory diverges from human behavior.",
    "question": "What is the key benefit of Hardware-in-the-Loop (HIL) testing over pure Software-in-the-Loop (SIL) testing?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "HIL eliminates the need for any simulation software"
      },
      {
        "id": "B",
        "text": "HIL verifies real-time execution latency, hardware interfaces, and thermal/electrical behavior on the actual target automotive compute hardware"
      },
      {
        "id": "C",
        "text": "HIL tests passenger seat comfort"
      },
      {
        "id": "D",
        "text": "HIL is performed exclusively by customers"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (HIL verifies real-time execution latency, hardware interfaces, and thermal/electrical behavior on the actual target automotive compute hardware).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q143",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages (Passages 1–10)",
    "partName": "Section B: 10 Unseen Case-Study Passages (50 MCQs)",
    "sectionName": "Passage 9: Simulation, Hardware-in-the-Loop (HIL), and Shadow Mode Validation",
    "passage": "Passage 9: Simulation, Hardware-in-the-Loop (HIL), and Shadow Mode Validation\n\nStatistical analyses demonstrate that demonstrating an autonomous vehicle's safety superiority over human drivers solely through physical road driving would require hundreds of millions to billions of miles— taking decades to accumulate. Consequently, developers rely on a multi-stage verification pyramid combining Software-in-the-Loop (SIL) simulation, Hardware-in-the-Loop (HIL) testing, closed-course proving grounds, and Shadow Mode fleet deployment. In simulation engines like CARLA, engineers parameterize thousands of adversarial edge cases—such as sudden pedestrian cut-ins, sensor dropouts, and slippery road friction—to stress-test planning and perception stacks safely. HIL benches further validate real-time timing constraints on target automotive SoCs. Finally, in Shadow Mode, candidate autonomy software runs passively alongside human drivers in production vehicles, logging counterfactual decisions whenever the AI's planned trajectory diverges from human behavior.",
    "question": "How are rare, high-risk traffic scenarios evaluated safely in simulators like CARLA?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "By crashing real prototype vehicles into barriers"
      },
      {
        "id": "B",
        "text": "By generating parameterized adversarial edge cases (such as pedestrian cut-ins, sensor faults, and low-friction roads) virtually at scale"
      },
      {
        "id": "C",
        "text": "By slowing simulated time to 1 frame per hour"
      },
      {
        "id": "D",
        "text": "By removing all traffic rules from the simulator"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (By generating parameterized adversarial edge cases (such as pedestrian cut-ins, sensor faults, and low-friction roads) virtually at scale).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q144",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages (Passages 1–10)",
    "partName": "Section B: 10 Unseen Case-Study Passages (50 MCQs)",
    "sectionName": "Passage 9: Simulation, Hardware-in-the-Loop (HIL), and Shadow Mode Validation",
    "passage": "Passage 9: Simulation, Hardware-in-the-Loop (HIL), and Shadow Mode Validation\n\nStatistical analyses demonstrate that demonstrating an autonomous vehicle's safety superiority over human drivers solely through physical road driving would require hundreds of millions to billions of miles— taking decades to accumulate. Consequently, developers rely on a multi-stage verification pyramid combining Software-in-the-Loop (SIL) simulation, Hardware-in-the-Loop (HIL) testing, closed-course proving grounds, and Shadow Mode fleet deployment. In simulation engines like CARLA, engineers parameterize thousands of adversarial edge cases—such as sudden pedestrian cut-ins, sensor dropouts, and slippery road friction—to stress-test planning and perception stacks safely. HIL benches further validate real-time timing constraints on target automotive SoCs. Finally, in Shadow Mode, candidate autonomy software runs passively alongside human drivers in production vehicles, logging counterfactual decisions whenever the AI's planned trajectory diverges from human behavior.",
    "question": "How does \"Shadow Mode\" operate in a fleet of human-driven vehicles?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "The AI takes full control of the steering wheel while the human sleeps"
      },
      {
        "id": "B",
        "text": "The candidate autonomy software runs passively without actuating the vehicle, logging its planned decisions for comparison against the human driver's actual actions"
      },
      {
        "id": "C",
        "text": "The vehicle drives only in shaded tunnels"
      },
      {
        "id": "D",
        "text": "All external cameras are covered with black tape"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (The candidate autonomy software runs passively without actuating the vehicle, logging its planned decisions for comparison against the human driver's actual actions).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q145",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages (Passages 1–10)",
    "partName": "Section B: 10 Unseen Case-Study Passages (50 MCQs)",
    "sectionName": "Passage 9: Simulation, Hardware-in-the-Loop (HIL), and Shadow Mode Validation",
    "passage": "Passage 9: Simulation, Hardware-in-the-Loop (HIL), and Shadow Mode Validation\n\nStatistical analyses demonstrate that demonstrating an autonomous vehicle's safety superiority over human drivers solely through physical road driving would require hundreds of millions to billions of miles— taking decades to accumulate. Consequently, developers rely on a multi-stage verification pyramid combining Software-in-the-Loop (SIL) simulation, Hardware-in-the-Loop (HIL) testing, closed-course proving grounds, and Shadow Mode fleet deployment. In simulation engines like CARLA, engineers parameterize thousands of adversarial edge cases—such as sudden pedestrian cut-ins, sensor dropouts, and slippery road friction—to stress-test planning and perception stacks safely. HIL benches further validate real-time timing constraints on target automotive SoCs. Finally, in Shadow Mode, candidate autonomy software runs passively alongside human drivers in production vehicles, logging counterfactual decisions whenever the AI's planned trajectory diverges from human behavior.",
    "question": "What triggers a high-value data upload to engineering servers during Shadow Mode testing?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Every time the vehicle stops at a red light normally"
      },
      {
        "id": "B",
        "text": "Counterfactual divergences where the passive AI software's planned trajectory or braking decision differs significantly from the human driver's action"
      },
      {
        "id": "C",
        "text": "Whenever the radio station is changed"
      },
      {
        "id": "D",
        "text": "Every time the fuel tank is refilled"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Counterfactual divergences where the passive AI software's planned trajectory or braking decision differs significantly from the human driver's action).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q146",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages (Passages 1–10)",
    "partName": "Section B: 10 Unseen Case-Study Passages (50 MCQs)",
    "sectionName": "Passage 10: V2X Connectivity, Cybersecurity, and Cooperative Autonomous Driving",
    "passage": "Passage 10: V2X Connectivity, Cybersecurity, and Cooperative Autonomous Driving\n\nWhile onboard sensors enable an autonomous vehicle to perceive its immediate line-of-sight surroundings, Vehicle-to-Everything (V2X) wireless communication extends situational awareness beyond physical occlusions. Using Cellular V2X (C-V2X) or DSRC protocols, vehicles broadcast Basic Safety Messages (BSMs) containing position, speed, heading, and braking status ten times per second, warning approaching traffic of sudden hard braking around blind corners (V2V) and receiving upcoming traffic signal phase and timing (SPaT) schedules from smart intersections (V2I). However, expanded connectivity and sensor reliance introduce critical cybersecurity attack surfaces, including GNSS spoofing, CAN bus message injection, and physical adversarial patches on road signs. Under ISO/SAE 21434, automakers secure autonomous platforms using hardware security modules (HSMs), cryptographic message authentication, intrusion detection systems, and multi-sensor cross-verification.",
    "question": "How does V2X communication overcome a fundamental limitation of onboard LiDAR and cameras?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "By increasing camera pixel resolution"
      },
      {
        "id": "B",
        "text": "By sharing real-time kinematic and traffic signal data beyond physical line-of-sight occlusions such as blind corners and large trucks"
      },
      {
        "id": "C",
        "text": "By replacing vehicle tires with magnetic levitation"
      },
      {
        "id": "D",
        "text": "By eliminating the need for steering wheels"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (By sharing real-time kinematic and traffic signal data beyond physical line-of-sight occlusions such as blind corners and large trucks).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q147",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages (Passages 1–10)",
    "partName": "Section B: 10 Unseen Case-Study Passages (50 MCQs)",
    "sectionName": "Passage 10: V2X Connectivity, Cybersecurity, and Cooperative Autonomous Driving",
    "passage": "Passage 10: V2X Connectivity, Cybersecurity, and Cooperative Autonomous Driving\n\nWhile onboard sensors enable an autonomous vehicle to perceive its immediate line-of-sight surroundings, Vehicle-to-Everything (V2X) wireless communication extends situational awareness beyond physical occlusions. Using Cellular V2X (C-V2X) or DSRC protocols, vehicles broadcast Basic Safety Messages (BSMs) containing position, speed, heading, and braking status ten times per second, warning approaching traffic of sudden hard braking around blind corners (V2V) and receiving upcoming traffic signal phase and timing (SPaT) schedules from smart intersections (V2I). However, expanded connectivity and sensor reliance introduce critical cybersecurity attack surfaces, including GNSS spoofing, CAN bus message injection, and physical adversarial patches on road signs. Under ISO/SAE 21434, automakers secure autonomous platforms using hardware security modules (HSMs), cryptographic message authentication, intrusion detection systems, and multi-sensor cross-verification.",
    "question": "What information is transmitted in a V2V Basic Safety Message (BSM), and at what typical frequency?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Passenger credit card numbers, once per hour"
      },
      {
        "id": "B",
        "text": "Vehicle position, speed, heading, and braking status, broadcast at 10 Hz (ten times per second)"
      },
      {
        "id": "C",
        "text": "Engine oil viscosity, once per day"
      },
      {
        "id": "D",
        "text": "HD map textures, once per minute"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Vehicle position, speed, heading, and braking status, broadcast at 10 Hz (ten times per second)).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q148",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages (Passages 1–10)",
    "partName": "Section B: 10 Unseen Case-Study Passages (50 MCQs)",
    "sectionName": "Passage 10: V2X Connectivity, Cybersecurity, and Cooperative Autonomous Driving",
    "passage": "Passage 10: V2X Connectivity, Cybersecurity, and Cooperative Autonomous Driving\n\nWhile onboard sensors enable an autonomous vehicle to perceive its immediate line-of-sight surroundings, Vehicle-to-Everything (V2X) wireless communication extends situational awareness beyond physical occlusions. Using Cellular V2X (C-V2X) or DSRC protocols, vehicles broadcast Basic Safety Messages (BSMs) containing position, speed, heading, and braking status ten times per second, warning approaching traffic of sudden hard braking around blind corners (V2V) and receiving upcoming traffic signal phase and timing (SPaT) schedules from smart intersections (V2I). However, expanded connectivity and sensor reliance introduce critical cybersecurity attack surfaces, including GNSS spoofing, CAN bus message injection, and physical adversarial patches on road signs. Under ISO/SAE 21434, automakers secure autonomous platforms using hardware security modules (HSMs), cryptographic message authentication, intrusion detection systems, and multi-sensor cross-verification.",
    "question": "What does \"SPaT\" stand for in Vehicle-to-Infrastructure (V2I) intersection communication?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Speed Prediction and Tracking"
      },
      {
        "id": "B",
        "text": "Signal Phase and Timing (providing exact countdowns to green/yellow/red traffic light transitions)"
      },
      {
        "id": "C",
        "text": "Sensor Power and Telemetry"
      },
      {
        "id": "D",
        "text": "Steering Position and Torque"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Signal Phase and Timing (providing exact countdowns to green/yellow/red traffic light transitions)).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q149",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages (Passages 1–10)",
    "partName": "Section B: 10 Unseen Case-Study Passages (50 MCQs)",
    "sectionName": "Passage 10: V2X Connectivity, Cybersecurity, and Cooperative Autonomous Driving",
    "passage": "Passage 10: V2X Connectivity, Cybersecurity, and Cooperative Autonomous Driving\n\nWhile onboard sensors enable an autonomous vehicle to perceive its immediate line-of-sight surroundings, Vehicle-to-Everything (V2X) wireless communication extends situational awareness beyond physical occlusions. Using Cellular V2X (C-V2X) or DSRC protocols, vehicles broadcast Basic Safety Messages (BSMs) containing position, speed, heading, and braking status ten times per second, warning approaching traffic of sudden hard braking around blind corners (V2V) and receiving upcoming traffic signal phase and timing (SPaT) schedules from smart intersections (V2I). However, expanded connectivity and sensor reliance introduce critical cybersecurity attack surfaces, including GNSS spoofing, CAN bus message injection, and physical adversarial patches on road signs. Under ISO/SAE 21434, automakers secure autonomous platforms using hardware security modules (HSMs), cryptographic message authentication, intrusion detection systems, and multi-sensor cross-verification.",
    "question": "Which cybersecurity attacks targeting autonomous vehicles are highlighted in the passage?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Windshield wiper theft and tire deflation"
      },
      {
        "id": "B",
        "text": "GNSS spoofing, CAN bus message injection, and physical adversarial patches on traffic signs"
      },
      {
        "id": "C",
        "text": "Overcharging at public toll booths"
      },
      {
        "id": "D",
        "text": "Paint scratching in parking lots"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (GNSS spoofing, CAN bus message injection, and physical adversarial patches on traffic signs).",
    "difficulty": "medium",
    "status": "approved"
  },
  {
    "id": "aeo381-q150",
    "subjectCode": "AEO-381",
    "subjectName": "Self-Driving Car Technology",
    "semester": 3,
    "category": "open-elective",
    "topic": "unseen-passages",
    "topicName": "Section B: Unseen Case-Study Passages (Passages 1–10)",
    "partName": "Section B: 10 Unseen Case-Study Passages (50 MCQs)",
    "sectionName": "Passage 10: V2X Connectivity, Cybersecurity, and Cooperative Autonomous Driving",
    "passage": "Passage 10: V2X Connectivity, Cybersecurity, and Cooperative Autonomous Driving\n\nWhile onboard sensors enable an autonomous vehicle to perceive its immediate line-of-sight surroundings, Vehicle-to-Everything (V2X) wireless communication extends situational awareness beyond physical occlusions. Using Cellular V2X (C-V2X) or DSRC protocols, vehicles broadcast Basic Safety Messages (BSMs) containing position, speed, heading, and braking status ten times per second, warning approaching traffic of sudden hard braking around blind corners (V2V) and receiving upcoming traffic signal phase and timing (SPaT) schedules from smart intersections (V2I). However, expanded connectivity and sensor reliance introduce critical cybersecurity attack surfaces, including GNSS spoofing, CAN bus message injection, and physical adversarial patches on road signs. Under ISO/SAE 21434, automakers secure autonomous platforms using hardware security modules (HSMs), cryptographic message authentication, intrusion detection systems, and multi-sensor cross-verification.",
    "question": "Which defense mechanisms mandated under ISO/SAE 21434 protect autonomous vehicles against cyber intrusions and sensor spoofing?",
    "type": "single",
    "options": [
      {
        "id": "A",
        "text": "Removing all wireless antennas and disconnecting the battery"
      },
      {
        "id": "B",
        "text": "Hardware Security Modules (HSMs), cryptographic message authentication, intrusion detection systems, and cross-checking data across independent sensors"
      },
      {
        "id": "C",
        "text": "Painting the vehicle matte black"
      },
      {
        "id": "D",
        "text": "Using plain-text unencrypted Wi-Fi"
      }
    ],
    "correctAnswers": [
      "B"
    ],
    "explanation": "Correct answer: B (Hardware Security Modules (HSMs), cryptographic message authentication, intrusion detection systems, and cross-checking data across independent sensors).",
    "difficulty": "medium",
    "status": "approved"
  }
]
