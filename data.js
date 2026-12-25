/* EDIT THIS FILE TO UPDATE THE SITE.
 type: mcq, msq or nat. answer: option positions starting at 0, or a number for nat.
 notice example: {org:'',noticeNo:'',status:'OPEN',eligibility:'B.Tech',startDate:'',lastDate:'',officialUrl:'https://',lastChecked:''} */
window.MB_DATA={
email:'vedantdwivedi9632@gmail.com', // your support email, for error reports
mockMinutes:35,
notices:[],
psuBanks:{}, // e.g. {"BHEL":[{type:'mcq',text:'',options:['',''],answer:[0],explanation:''}]}
questions:[
{"branch": "ME", "subject": "Strength of Materials", "topic": "Axial loading", "marks": 1, "type": "nat", "text": "A bar (L = 1 m, A = 100 mm², E = 200 GPa) carries 10 kN axially. Elongation in mm?", "answer": 0.5, "solution": "δ = PL/AE = 0.5 mm."},
{"branch": "ME", "subject": "Strength of Materials", "topic": "Torsion", "marks": 1, "type": "mcq", "text": "A solid shaft’s diameter is doubled at the same torque. Maximum shear stress becomes:", "options": ["1/2", "1/4", "1/8", "1/16"], "answer": [2], "solution": "τ = 16T/(πd³)."},
{"branch": "ME", "subject": "Strength of Materials", "topic": "Bending", "marks": 1, "type": "mcq", "text": "Maximum bending moment in a simply supported beam of span L with central load P:", "options": ["PL/8", "PL/4", "PL/2", "PL"], "answer": [1], "solution": "Each reaction is P/2, so M = (P/2)(L/2)."},
{"branch": "ME", "subject": "Strength of Materials", "topic": "Principal stress", "marks": 2, "type": "nat", "text": "σx = 80 MPa, σy = 20 MPa, τxy = 40 MPa. Maximum principal stress in MPa?", "answer": 100, "solution": "Centre 50, radius √(30² + 40²) = 50."},
{"branch": "ME", "subject": "Theory of Machines and Vibrations", "topic": "Mechanisms", "marks": 1, "type": "nat", "text": "Degrees of freedom of a planar four-bar linkage?", "answer": 1, "solution": "3(4−1) − 2×4 = 1."},
{"branch": "ME", "subject": "Theory of Machines and Vibrations", "topic": "Gears", "marks": 1, "type": "nat", "text": "A spur gear has module 4 mm and 30 teeth. Pitch circle diameter in mm?", "answer": 120, "solution": "d = mz."},
{"branch": "ME", "subject": "Theory of Machines and Vibrations", "topic": "Vibrations", "marks": 1, "type": "nat", "text": "k = 400 N/m and m = 4 kg. Undamped natural frequency in rad/s?", "answer": 10, "solution": "ω = √(k/m)."},
{"branch": "ME", "subject": "Theory of Machines and Vibrations", "topic": "Damping", "marks": 1, "type": "mcq", "text": "A system with damping ratio equal to 1 is:", "options": ["Underdamped", "Critically damped", "Overdamped", "Undamped"], "answer": [1], "solution": "ζ = 1 is critical damping."},
{"branch": "ME", "subject": "Thermodynamics", "topic": "Cycles", "marks": 1, "type": "nat", "text": "Carnot efficiency (%) between 600 K and 300 K?", "answer": 50, "solution": "1 − 300/600."},
{"branch": "ME", "subject": "Thermodynamics", "topic": "Properties", "marks": 1, "type": "msq", "text": "Which are path functions?", "options": ["Heat", "Internal energy", "Work", "Entropy"], "answer": [0, 2], "solution": "Heat and work depend on the process."},
{"branch": "ME", "subject": "Thermodynamics", "topic": "Ideal gas", "marks": 1, "type": "mcq", "text": "Change in internal energy of an ideal gas in isothermal expansion:", "options": ["Positive", "Negative", "Zero", "Depends on pressure"], "answer": [2], "solution": "U depends only on temperature."},
{"branch": "ME", "subject": "Fluid Mechanics and Heat Transfer", "topic": "Hydrostatics", "marks": 1, "type": "nat", "text": "Gauge pressure in kPa at 10 m depth in water (ρ = 1000 kg/m³, g = 9.81 m/s²)?", "answer": 98.1, "solution": "p = ρgh."},
{"branch": "ME", "subject": "Fluid Mechanics and Heat Transfer", "topic": "Pipe flow", "marks": 2, "type": "nat", "text": "Ratio of maximum to average velocity in fully developed laminar pipe flow?", "answer": 2, "solution": "The profile is parabolic."},
{"branch": "ME", "subject": "Fluid Mechanics and Heat Transfer", "topic": "Conduction", "marks": 1, "type": "nat", "text": "Wall: k = 2 W/m·K, thickness 0.2 m, temperature difference 50 K. Heat flux in W/m²?", "answer": 500, "solution": "q = kΔT/L."},
{"branch": "ME", "subject": "Manufacturing", "topic": "Welding", "marks": 1, "type": "msq", "text": "Which are solid-state welding processes?", "options": ["Friction welding", "TIG welding", "Explosive welding", "Shielded metal arc welding"], "answer": [0, 2], "solution": "Neither relies on bulk melting."},
{"branch": "ME", "subject": "Manufacturing", "topic": "Tool life", "marks": 2, "type": "mcq", "text": "In VT^n = C with n = 0.5, doubling cutting speed makes tool life:", "options": ["Half", "One quarter", "Double", "One eighth"], "answer": [1], "solution": "T ∝ V^(−1/n) = V^(−2)."},
{"branch": "ME", "subject": "Engineering Mathematics", "topic": "Linear algebra", "marks": 1, "type": "nat", "text": "Largest eigenvalue of [[2, 1], [1, 2]]?", "answer": 3, "solution": "(2−λ)² = 1."},
{"branch": "ME", "subject": "Engineering Mathematics", "topic": "Probability", "marks": 1, "type": "mcq", "text": "Probability of exactly two heads in three fair tosses?", "options": ["1/4", "3/8", "1/2", "5/8"], "answer": [1], "solution": "3/8."},
{"branch": "ME", "subject": "Engineering Mathematics", "topic": "Calculus", "marks": 1, "type": "nat", "text": "Integral of 3x² from 0 to 1?", "answer": 1, "solution": "x³ from 0 to 1."},
{"branch": "ME", "subject": "General Aptitude", "topic": "Percentage", "marks": 1, "type": "nat", "text": "What is 20% of 250?", "answer": 50, "solution": "0.2 × 250."},
{"branch": "ME", "subject": "General Aptitude", "topic": "Series", "marks": 1, "type": "nat", "text": "Next term: 2, 6, 12, 20, ?", "answer": 30, "solution": "Differences are 4, 6, 8, 10."}
]};
