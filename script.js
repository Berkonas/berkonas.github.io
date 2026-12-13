const coursesData = [
  {
    category: "Robotics, Dynamics, and Control",
    courses: [
      {
        name: "Linear Control Theory (ME 5236)",
        instructor: "Eric J. Barth (Fall 2026)",
        school: "Vanderbilt University (Mechanical Engineering)",
        description:
          "Classical and modern control of linear systems: transfer functions, root locus, Bode and Nyquist design, then state space with pole placement, observers, LQR, and integral control.",
      },
      {
        name: "Robot Devices, Kinematics, Dynamics, and Control (EN.530.646)",
        instructor: "Jin Seob Kim (Fall 2025 offering)",
        school: "Johns Hopkins University (Mechanical Engineering, WSE)",
        description:
          "Graduate intro to robotic mechanics with kinematics/dynamics tools for arms and mobile robots, plus trajectory generation and control basics.",
      },
      {
        name: "Locomotion Mechanics: Fundamentals (EN.530.668)",
        instructor: "Chen Li (Fall 2025 offering)",
        school: "Johns Hopkins University (Mechanical Engineering, WSE)",
        description:
          "Mechanics of locomotion for animals and machines, emphasizing bio-inspired robots and how forces, body dynamics, and environment interactions shape movement.",
      },
      {
        name: "Learning, Estimation and Control (EN.580.691)",
        instructor: "Reza Shadmehr (recent offerings)",
        school: "Johns Hopkins University (Biomedical Engineering, WSE)",
        description:
          "Probabilistic foundations of learning theory covering estimation, Kalman filters, Bayesian learning, classification, reinforcement learning, and active learning with an iterative focus.",
      },
    ],
  },
  {
    category: "Haptics and Human-Robot Interaction",
    courses: [
      {
        name: "Haptic Interface Design for Human-Robot Interaction (EN.530.691)",
        instructor: "Jeremy Brown (recent offerings)",
        school: "Johns Hopkins University (Mechanical Engineering, WSE)",
        description:
          "Haptic interface design and analysis for VR/AR and teleoperation, including touch perception, mechatronic design, modeling, and human-in-the-loop control.",
      },
      {
        name: "Human-Robot Interaction (EN.601.691)",
        instructor: "Chien-Ming Huang (listed as \"Huang\" in CS scheduling)",
        school: "Johns Hopkins University (Computer Science, WSE)",
        description:
          "Research methods and core topics in HRI, focused on designing and evaluating interactive robot systems through readings, assignments, and a substantial project.",
      },
    ],
  },
  {
    category: "Machine Learning and Data",
    courses: [
      {
        name: "Applied Machine Learning for Mechanical Engineers (EN.535.742)",
        instructor: "Mohammad Hossein Rafiei (recent offerings)",
        school: "Johns Hopkins University (Engineering for Professionals)",
        description:
          "Applied ML workflow for engineering problems, typically covering supervised learning foundations and practical modeling approaches used in mechanical engineering contexts.",
      },
      {
        name: "Biomedical Data Analytics (BENG 520)",
        instructor: "Varies by semester",
        school: "George Mason University (Bioengineering)",
        description:
          "Practical methods for biomedical data analysis (classification, regression, clustering, dimensionality reduction) with hands-on work interpreting real biological/biomedical datasets.",
      },
      {
        name: "Probabilistic Machine Learning (ECE 657)",
        instructor: "Varies by semester",
        school: "George Mason University (Electrical and Computer Engineering)",
        description:
          "Probabilistic models for ML, starting from Bayesian decision theory and moving through graphical models, HMMs, MCMC, particle filters, and related inference tools.",
      },
    ],
  },
  {
    category: "Biomechanics, Neuro, and Rehabilitation",
    courses: [
      {
        name: "Biomechanics of Human Movement (ME 5890)",
        instructor: "Karl Zelik (Fall 2026)",
        school: "Vanderbilt University (Mechanical Engineering)",
        description:
          "Problem-based course on how we measure and model movement: kinematics, force, EMG, muscle-tendon dynamics, metabolic and mechanical energy, and bone and muscle mechanics, taught through two open-ended team projects.",
      },
      {
        name: "Biomechanics of Human Movement (EN.535.667)",
        instructor: "Mohsen Bayat (Fall 2025 offering)",
        school: "Johns Hopkins University (Engineering for Professionals)",
        description:
          "Human movement biomechanics with emphasis on understanding and modeling motion, forces, and the mechanical principles behind gait and motor tasks.",
      },
      {
        name: "Neural and Rehabilitation Engineering (EN.580.656)",
        instructor: "Nitish Thakor (recent offerings)",
        school: "Johns Hopkins University (Biomedical Engineering, WSE)",
        description:
          "Engineering solutions for neural and physical disabilities, spanning prosthetics, biosignals, sensing, and sensory feedback for rehab technologies.",
      },
    ],
  },
  {
    category: "Sustainability, Policy, and Ethics",
    courses: [
      {
        name: "Sustainability Science and Policy (EN.570.667)",
        instructor: "Not consistently listed publicly (varies by term)",
        school: "Johns Hopkins University (Environmental Health & Engineering)",
        description:
          "Survey of sustainability challenges with a policy lens, linking scientific foundations to decisions in energy, environment, and governance.",
      },
      {
        name: "AI: Ethics, Policy, and Society (ME 576)",
        instructor: "Varies by semester",
        school: "George Mason University (Mechanical Engineering)",
        description:
          "Ethical and governance questions around AI, including privacy, surveillance, misinformation, fairness and bias, accountability, trust, and real-world policy tradeoffs.",
      },
      {
        name: "Intellectual Property, Regulatory Concepts and Product Development (BENG 575)",
        instructor: "Varies by semester",
        school: "George Mason University (Bioengineering)",
        description:
          "Patents and the IP process, FDA and regulatory pathways, plus product development from concept to quality systems and go-to-market planning.",
      },
    ],
  },
  {
    category: "Design, Devices, and Translation",
    courses: [
      {
        name: "RS: Senior Advanced Design Project II (BENG 493)",
        instructor: "Varies by semester",
        school: "George Mason University (Bioengineering)",
        description:
          "Capstone build-and-test course: refine a prototype, improve hardware and software, run experiments, validate performance, and deliver presentations and reports.",
      },
      {
        name: "Medical Image Processing (BENG 437)",
        instructor: "Varies by semester",
        school: "George Mason University (Bioengineering)",
        description:
          "Core image processing techniques tailored to medical imaging problems including enhancement, restoration, and foundational workflows.",
      },
      {
        name: "Neural Engineering (BENG 526)",
        instructor: "Varies by semester",
        school: "George Mason University (Bioengineering)",
        description:
          "Neuroengineering fundamentals with emphasis on neural measurement and analysis and engineering approaches to interfacing with neural systems.",
      },
      {
        name: "Cell and Tissue Engineering (BENG 521)",
        instructor: "Varies by semester",
        school: "George Mason University (Bioengineering)",
        description:
          "Principles of tissue engineering including biomaterials, cell behavior, scaffold design, and strategies for building functional tissue constructs.",
      },
      {
        name: "Translational Bioengineering (BENG 551)",
        instructor: "Varies by semester",
        school: "George Mason University (Bioengineering)",
        description:
          "Translating bioengineering innovations toward real impact, including the practical constraints of development, validation, and adoption.",
      },
      {
        name: "Biomanufacturing (BENG 615)",
        instructor: "Varies by semester",
        school: "George Mason University (Bioengineering)",
        description:
          "Biopharma manufacturing pipeline including upstream and downstream processes, formulation, fill-finish, and quality systems for safety and potency.",
      },
    ],
  },
  {
    category: "Research and Professional Practice",
    courses: [
      {
        name: "Seminar in Computational Sensing and Robotics (EN.500.745)",
        instructor: "Louis Whitcomb and Peter Kazanzides (listed on ME course schedules)",
        school: "Johns Hopkins University (WSE)",
        description:
          "Research seminar series with talks across robotics, sensing, and systems designed to build research literacy and exposure to active work in the field.",
      },
      {
        name: "MSE Graduate Research (EN.530.823)",
        instructor: "Your research advisor (by arrangement)",
        school: "Johns Hopkins University (Mechanical Engineering, WSE)",
        description:
          "Credit-bearing research work under faculty supervision, often used to deepen a focused project and complete required research training modules.",
      },
      {
        name: "Responsible Conduct of Research (Online) (AS.360.624)",
        instructor: "Online module (no SIS registration required)",
        school: "Johns Hopkins University",
        description:
          "Online RCR training that posts to your transcript after completion and focuses on research integrity basics.",
      },
      {
        name: "Responsible Conduct of Research (AS.360.625)",
        instructor: "Varies by offering",
        school: "Johns Hopkins University",
        description:
          "Discussion-based RCR mini-course covering research ethics, conflicts of interest, data management, authorship, and human or animal subjects.",
      },
      {
        name: "Research Laboratory Safety (EN.500.601)",
        instructor: "Varies by offering",
        school: "Johns Hopkins University (General Engineering, WSE)",
        description:
          "Lab safety using the RAMP framework across physical, chemical, radiation, and biological hazards and safer experiment design.",
      },
      {
        name: "Graduate Academic Ethics (EN.500.603)",
        instructor: "Online module (embedded in WSE orientation)",
        school: "Johns Hopkins University (WSE)",
        description:
          "Required academic ethics training module and quiz added to SIS for graduate students.",
      },
      {
        name: "Collaborative Bioengineering Basic Science Research (BENG 601)",
        instructor: "Varies by semester",
        school: "George Mason University (Bioengineering)",
        description:
          "Research exposure course connecting new graduate students to interdisciplinary bioengineering research themes, labs, and faculty across institutions.",
      },
      {
        name: "Graduate Practicum (BENG 797)",
        instructor: "Practicum supervisor + advisor approval",
        school: "George Mason University (Bioengineering)",
        description:
          "Experiential learning on real-world bioengineering problems, often with industry partners or Mason labs, requiring advisor approval.",
      },
    ],
  },
];

const PROJECTS = [
  {
    id: "remote-msk-monitoring",
    category: ["Machine Learning", "Biomechanics", "Wearables", "Research"],
    title: "Machine Learning for Remote Musculoskeletal Monitoring",
    subtitle: "The Tibia Project",
    blurb:
      "Ph.D. research combining wearable sensing, machine learning, and computational biomechanics to monitor the musculoskeletal system outside the clinic.",
    cover: "assets/projects/tibia/cover.png",
    media: [
      { type: "image", src: "assets/projects/tibia/cover.png", alt: "Line drawing of a tibia with a wearable sensor on the shank, next to acceleration and angular velocity traces with a gap of missing data and an estimated tibial load trace with an uncertainty band" },
    ],
    metaLine: "Vanderbilt University | CREATE Lab | August 2026 to present | Advisor: Dr. Karl Zelik",
    overviewParagraph:
      "My research brings together machine learning, wearable sensing, and computational biomechanics to make remote musculoskeletal monitoring and rehabilitation more reliable. I develop and evaluate data-driven algorithms for the problems that real-world wearable data brings: incomplete measurements, signal variability, and differences between individuals.",
    highlights: [
      "Multimodal processing of wearable sensor data recorded outside the lab",
      "Predictive modeling and time-series analysis that hold up when measurements are missing or noisy",
      "Personalized estimation methods that account for individual differences",
      "Statistical evaluation of how reliable each estimate is",
    ],
    why:
      "More reliable wearable health technology makes rehabilitation more accessible, more personalized, and better informed by data, outside traditional clinical settings.",
    tech: ["Machine learning", "Wearable sensors", "Time-series analysis", "Computational biomechanics", "Statistics"],
    mediaNote: "Ongoing doctoral research. Results will be shared as they are published.",
  },
  {
    id: "body-armor-offloading",
    category: ["Biomechanics", "Wearables", "Research"],
    title: "Body Armor Offloading Wearable, Version 2.0",
    blurb:
      "Helping develop the next version of a lightweight wearable that moves body armor weight off the shoulders and back and onto the hips.",
    cover: "assets/projects/body-armor/cover.png",
    media: [
      { type: "image", src: "assets/projects/body-armor/cover.png", alt: "Line drawing of a torso wearing a plate carrier, with dashed arrows carrying the load down to a belt at the hips" },
    ],
    mediaNote: "Illustration only. Version 2.0 details are not public yet.",
    metaLine: "Vanderbilt University | CREATE Lab | 2026 to present",
    overviewParagraph:
      "The first version of this device, developed in Karl Zelik's lab and published in Applied Ergonomics, redirects some or all of the weight of body armor from the shoulders and back to the hips. It weighs about 2 lb, needs no motors or batteries, and keeps the wearer's full range of movement. In trials with U.S. military veterans, offloading up to 90% of the armor weight gave significant relief and better comfort during standing and walking, with no negative effect on posture or muscle activity. I am part of the team building version 2.0. That work is in progress, so its details are not public yet; the links below cover the first version.",
    why:
      "Back overuse injuries affect nearly 1 in 5 active-duty U.S. soldiers each year, and prolonged armor wear is linked to a fourfold increase in low back pain. Moving the load to the hips could help prevent these injuries and speed recovery in the field, while soldiers keep doing their jobs.",
    tech: ["Biomechanics", "Wearable design", "Human subjects testing", "Ergonomics"],
    links: [
      {
        label: "Vanderbilt news story",
        url: "https://engineering.vanderbilt.edu/2025/12/01/vanderbilt-engineers-debut-breakthrough-wearable-that-reduces-body-armor-burden/",
      },
      {
        label: "Read the paper (Applied Ergonomics)",
        url: "https://www.sciencedirect.com/science/article/pii/S0003687025001498",
      },
    ],
  },
  {
    id: "cornhole-biomech",
    category: ["Biomechanics", "Software", "Data", "Computer Vision"],
    title: "Cornhole Biomechanics Lab: Throw Analysis for Mac",
    blurb:
      "A Mac app that turns two phone videos of a cornhole throw into release physics, body mechanics, where the bag landed, and plain-language coaching cues.",
    cover: "assets/projects/cornhole-app/00-cover-thumbnail.jpg",
    media: [
      { type: "image", src: "assets/projects/cornhole-app/02-throw-why-it-missed.jpg", alt: "One throw: where the bag landed from both cameras, why it missed, and what to try next." },
      { type: "image", src: "assets/projects/cornhole-app/03-how-the-body-moved.jpg", alt: "How the body moved: side-camera swing angles and wrist speed, front-camera sideways movement." },
      { type: "image", src: "assets/projects/cornhole-app/05-replay-pose-two-cameras.jpg", alt: "Replay with the pose overlay and the measured bag flight from the side and front cameras." },
      { type: "image", src: "assets/projects/cornhole-app/04-board-where-it-ended.jpg", alt: "Where it ended: a to-scale top-down view of where the bag first hit the board and where it stopped." },
      { type: "image", src: "assets/projects/cornhole-app/01-athlete-summary.jpg", alt: "Athlete summary: points per round, coach focus, and a sortable throw-by-throw comparison." },
      { type: "image", src: "assets/projects/cornhole-app/06-launch-lab.jpg", alt: "Launch Lab: try a different release speed, angle, and height and see where the bag would land." },
      { type: "video", src: "assets/video/cornhole-demo.mp4", poster: "assets/optimized/projects/cornhole-app/00-cover-thumbnail-960.jpg", title: "Cornhole Biomechanics Lab demo" },
    ],
    mediaNote: "Real throws from course participants. Athletes are shown by code (Player 1 to 4).",
    metaLine: "ME 5890 Biomechanics of Human Movement | Vanderbilt University | Fall 2026 | Four-person team",
    what:
      "A native Mac app with a Python science engine, built with a four-person team for Biomechanics of Human Movement at Vanderbilt, answering a realistic brief from Vanderbilt Athletics. A coach films a throw with two phones, one from the side and one from behind the board, and the app does the rest. It tracks the athlete's body and the bag, measures the release, works out where the bag landed, and lays out each throw as why it missed, what to try, and how the body moved. An athlete summary compares every throw, and a Launch Lab lets a coach try a different release speed, angle, and height.",
    why:
      "A score alone doesn't tell an athlete what to change. The app links how the throw was made to what happened to the bag, from body to release to flight to outcome, and turns that link into short, specific cues a coach can use in practice. It is careful about what it claims: every metric carries its uncertainty and a quality grade, missing data stays missing, and cues are framed as things to try, based on how a miss differs from the athlete's own good throws, not as proven causes.",
    highlights: [
      "Automatic 2D pose tracking with Sports2D and RTMPose, confidence masking, and a zero-phase 6 Hz Butterworth filter",
      "Bag tracking gated by physics: a candidate path is accepted only if it falls with gravity, which also calibrates pixels to meters",
      "Two-camera takes synced from sound (to about ±17.5 ms), adding left-right landing and frontal-plane body measures to the side view",
      "A per-throw card that explains the miss from where the bag actually stopped, with side and front joint-angle and wrist-speed traces",
      "Replay with a pose overlay and the measured bag flight from both cameras, plus a to-scale top-down view of where the bag stopped",
      "Athlete summary with points per round and a sortable throw table, and a Launch Lab with a drag-free flight model and success map",
      "An evidence gate for coaching: at least 5 throws per group, an effect-size threshold, and a difference larger than measurement noise",
      "Real dataset of 4 athletes and 92 throws, each filmed from side and front; all analysis runs on the Mac, with 600+ automated tests",
    ],
    tech: ["Swift", "SwiftUI", "Swift Charts", "Apple Vision", "Python", "Sports2D", "RTMPose", "OpenCV", "NumPy / SciPy", "macOS 15+"],
    links: [
      { label: "View code on GitHub", url: "https://github.com/Berkonas/CornHoleBiomech" },
    ],
  },
  {
    id: "places",
    category: ["Software", "Human-Centered Design"],
    title: "Places: A Personal Dining and Discovery Journal for Mac",
    blurb:
      "A native Mac app for saving restaurants and cafés, keeping a visit history, and ranking favorites through quick head-to-head comparisons.",
    cover: "assets/projects/places-app/cover.jpg",
    media: [
      { type: "image", src: "assets/projects/places-app/01-discover.jpg", alt: "Discover shows a shortlist with cuisine, neighborhood, price, and the reason each place was saved." },
      { type: "image", src: "assets/projects/places-app/02-visit-history.jpg", alt: "A place page with two dated visits, each with its own occasion and notes." },
      { type: "image", src: "assets/projects/places-app/03-compare-restaurants.jpg", alt: "A head-to-head prompt asks which restaurant you would rather go back to." },
      { type: "image", src: "assets/projects/places-app/04-saved-ranking.jpg", alt: "A finished ranking places a restaurant on the Been list with a score of 8.7." },
      { type: "image", src: "assets/projects/places-app/05-nashville-map.jpg", alt: "A Nashville map of saved places beside their ranked list." },
      { type: "video", src: "assets/video/places-demo.mp4", poster: "assets/optimized/projects/places-app/cover-960.jpg", title: "Places demo" },
    ],
    mediaNote: "Screenshots and demo use fictional places, rankings, and visits.",
    what:
      "Places keeps the whole story of a spot together, from the first recommendation to the latest visit. You save a place to Want to Try, organize it by city and category, and record the date, occasion, and notes each time you go. The Been list shows where you have been, and a few quick comparisons put your favorites in order.",
    why:
      "A recommendation is more useful when you remember who it was for and why you saved it. Places makes that context searchable and keeps it next to practical details like neighborhood, price, and location on a map. When it's time to choose, Discover narrows the shortlist and Pick for Me chooses from what is left.",
    highlights: [
      "City collections, saved places, and a one-to-many visit history stored in SwiftData",
      "Ranking by feeling plus a few comparisons within a category: a binary search finds each place's position and sets a 0 to 10 score",
      "Search by name, cuisine, neighborhood, notes, or tags, combined with category, price, and distance filters",
      "A map of saved places, Apple Maps search for new spots, and optional Google Places details",
      "Everything stays on the Mac with no account or analytics; places, visits, and rankings export to a versioned JSON backup",
    ],
    tech: ["Swift", "SwiftUI", "SwiftData", "MapKit", "Core Location", "Swift Package Manager", "macOS 15+"],
    links: [
      { label: "GitHub repository (private)", url: "https://github.com/Berkonas/Places" },
    ],
  },
  {
    id: "migraine-wave",
    category: ["Healthcare", "Software", "Data", "Human-Centered Design"],
    title: "MigraineWave: A Private Migraine Journal for Mac",
    blurb:
      "A private Mac journal for logging migraine episodes, tracking medication use, and reviewing patterns over time.",
    cover: "assets/projects/migrainewave/cover.jpg",
    media: [
      { type: "image", src: "assets/projects/migrainewave/01-today.jpg", alt: "The Today screen with a 0 to 10 pain dial, preset buttons, and recent entries." },
      { type: "image", src: "assets/projects/migrainewave/02-history.jpg", alt: "Searchable migraine history with dated entries, recorded symptoms, and severity scores." },
      { type: "image", src: "assets/projects/migrainewave/03-medications.jpg", alt: "Medication dose history, including a dose linked to a migraine and a timeline of doses." },
      { type: "image", src: "assets/projects/migrainewave/04-insights.jpg", alt: "An interactive severity chart and summary statistics for the selected date range." },
      { type: "image", src: "assets/projects/migrainewave/05-reports-and-export.jpg", alt: "Settings with the printable doctor report and CSV and JSON export." },
      { type: "video", src: "assets/video/migrainewave-demo.mp4", poster: "assets/optimized/projects/migrainewave/cover-960.jpg", title: "MigraineWave demo" },
    ],
    mediaNote: "Screenshots and demo use fictional records from the MigraineWave demo journal.",
    what:
      "MigraineWave is built around a workflow short enough to use during an episode. On the Today screen you set a pain level with the dial or a preset and save an entry in a few clicks. Optional details capture symptoms, possible triggers, duration, medication, and notes. History, Medications, and Insights each give one part of the journal its own place for review.",
    why:
      "It keeps timing, pain levels, and medication use in one place, so the details are easy to revisit or bring to a clinician visit. The charts summarize recorded episodes and can support a conversation about patterns; they don't diagnose. The journal works fully offline and stores records on the Mac, with no account, cloud sync, or analytics.",
    highlights: [
      "A 0 to 10 severity dial with quick presets, optional context, and a start time that can be entered after the fact",
      "Searchable, filterable, editable history, plus medication doses recorded on their own or linked to an episode",
      "Swift Charts views of severity, frequency, time of day, and possible triggers, with a calendar and adjustable date ranges",
      "CSV and JSON export and a printable PDF report for a clinician visit",
      "A separate portfolio demo mode with fictional records kept in memory, cleared on quit",
    ],
    tech: ["Swift", "SwiftUI", "SwiftData", "Swift Charts", "AppKit", "Swift Package Manager", "macOS 14+"],
    links: [
      { label: "GitHub repository (private)", url: "https://github.com/Berkonas/MigraineWave" },
    ],
  },
  {
    id: "clinibooth",
    category: ["Healthcare", "Startup", "Prototyping"],
    title: "Clinibooth Telemedicine Diagnostic Booth",
    blurb:
      "Designed and assembled a working telemedicine booth prototype to bring essential diagnostics to underserved communities.",
    cover: "assets/projects/clinibooth/cover.png",
    media: [
      { type: "image", src: "assets/projects/clinibooth/1.png" },
      { type: "image", src: "assets/projects/clinibooth/2.png" },
      { type: "image", src: "assets/projects/clinibooth/3.png" },
    ],
    what:
      "Clinibooth builds compact telemedicine booths that let patients access essential diagnostics in places like pharmacies and community centers. The prototype integrates multiple devices with a guided patient flow and remote clinician oversight.",
    why:
      "It makes primary-care access more scalable by reducing friction for patients while keeping clinicians in the loop.",
    highlights: [
      "Designed and iterated mechanical mounts and device holders for fast integration",
      "Improved ergonomics, security, and cable management for patient use",
      "Assembled and validated the booth in a fast-paced startup environment",
    ],
    tech: ["Onshape", "Fusion 360", "3D Printing (FDM)", "Prototyping", "Device Integration"],
    links: [
      { label: "Read report (PDF)", url: "assets/pdfs/clinibooth-report.pdf" },
      { label: "Visit Clinibooth", url: "https://www.clinibooth.com/en/solutions" },
    ],
  },
  {
    id: "harvard-fluidic-window",
    category: ["Research", "Energy", "Materials", "Thermal Testing"],
    title: "Dynamic Fluidic Window Systems for Energy-Efficient Indoor Climate Control",
    blurb:
      "Adaptive fluidic window concept to control sunlight intensity, direction, and color to reduce building energy use.",
    cover: "assets/projects/harvard-fluidic-window/cover.png",
    media: [
      { type: "image", src: "assets/projects/harvard-fluidic-window/IMG_3978.png" },
      { type: "image", src: "assets/projects/harvard-fluidic-window/IMG_3979.png" },
      { type: "image", src: "assets/projects/harvard-fluidic-window/IMG_3981.png" },
      { type: "image", src: "assets/projects/harvard-fluidic-window/IMG_3984.png" },
      { type: "image", src: "assets/projects/harvard-fluidic-window/IMG_4165.png" },
    ],
    metaLine: "Wyss Institute for Biologically Inspired Engineering | Harvard University",
    overviewParagraph:
      "Buildings consume enormous energy for heating, cooling, and lighting. We explored a fluidic window system that uses liquid control to tune sunlight intensity, direction, and color, aiming to reduce energy demand while improving indoor comfort.",
    irParagraph:
      "IR testing used a military-grade infrared camera. The left image shows an IR heat map of the device, while the right shows the camera and capture/analysis station. The setup provided qualitative thermal response insight across varying heat conditions.",
    highlights: [
      "Sunlight control across intensity, direction, and color",
      "Designed for shifting weather and thermal conditions",
      "Goal: reduce HVAC and lighting load at building scale",
    ],
    tech: ["Research", "Energy systems", "Materials", "Thermal testing"],
  },
  {
    id: "haptic-belt",
    category: ["Haptics", "Wearables"],
    title: "Multi-Directional Haptic Feedback Belt",
    blurb:
      "Built a wearable belt that encodes direction and distance using vibrotactile cues for indoor navigation.",
    cover: "assets/projects/haptic-belt/cover.png",
    media: [
      { type: "image", src: "assets/projects/haptic-belt/1.png" },
      { type: "image", src: "assets/projects/haptic-belt/2.png" },
      { type: "youtube", id: "5pgo9ENCGuw", title: "Haptic belt demo" },
    ],
    what:
      "A wearable belt that turns heading and range into intuitive vibration patterns so users can navigate without relying on vision or audio.",
    why:
      "It explores how simple haptic cues can improve mobility and independence in noisy or attention-limited settings.",
    highlights: [
      "Directional feedback using four waist-mounted ERM motors",
      "Real-time UWB ranging plus IMU yaw for heading-aligned cues",
      "Smoothed motor blending with distance-based intensity scaling",
    ],
    tech: ["ESP32", "UWB", "IMU", "Embedded firmware", "Haptics"],
    links: [
      { label: "Read report (PDF)", url: "assets/pdfs/haptic-belt-paper.pdf" },
    ],
  },
  {
    id: "hydrogel-desalination",
    category: ["Healthcare", "Sustainability", "Design"],
    title: "Utilizing Hydrogels for Energy-Efficient Desalination",
    subtitle: "BENG 493 Senior Advanced Design (Team 1)",
    blurb:
      "Solar-driven hydrogel desalination prototype designed for off-grid clean water production.",
    cover: "assets/projects/hydrogel/cover.png",
    media: [
      { type: "image", src: "assets/projects/hydrogel/1.jpeg" },
      { type: "image", src: "assets/projects/hydrogel/2.jpeg" },
      { type: "image", src: "assets/projects/hydrogel/3.jpeg" },
    ],
    metaLine:
      "Saltans - Team 1 | BENG 493 - Senior Advanced Design Project 1 | Dr. Shani Ross | 05/03/2024",
    reportLink: { label: "Read report (PDF)", url: "assets/pdfs/hydrogel-desalination-report.pdf" },
    overviewParagraph:
      "Clean water is critical, yet traditional desalination is expensive and energy-intensive. We built a solar-heated hydrogel filter (chitosan + PVA + PPy) that evaporates and condenses water into drinkable output with no electricity, targeting off-grid use.",
    builtBullets: [
      "Solar-powered desalination and purification prototype",
      "Hydrogel filter: chitosan + PVA + PPy with crosslinking",
      "Condensation-based collection into a reservoir",
      "Prototype materials: ABS/acrylic; long-term direction: 316 stainless steel",
    ],
    resultsBullets: [
      "Roughly 3-4 L/hr per m2 (scaled estimate)",
      "Salt and metal impurities (copper/lead/iron) reached 0 ppm on strips",
      "Hydrogel durability: at least ~3 months in 3.5% salinity with promising signs toward longer life",
      "Bench tests included long-term hydration, swell ratio, rheology, SEM, and evaporation testing",
    ],
  },
  {
    id: "haptics-cross-modal",
    category: ["Haptics", "Research", "Perception"],
    title: "Haptics: Cross-Modal Matching Projects",
    blurb:
      "Two related studies on how people align intensity across vision, vibration, and pressure cues.",
    cover: "assets/projects/haptics-cross-modal/cover.png",
    media: [
      { type: "image", src: "assets/projects/haptics-cross-modal/1.png" },
      { type: "image", src: "assets/projects/haptics-cross-modal/2.png" },
    ],
    what:
      "A paired set of experiments exploring how users map perceived intensity across different feedback channels in a controlled pinch interaction.",
    why:
      "The results inform how to design multisensory haptic systems without assuming all tactile channels behave the same.",
    highlights: [
      "Designed participant-friendly tasks with clean, analysis-ready data capture",
      "Measured consistency across cross-domain vs within-domain mappings",
      "Focused on interpretable metrics for perception-driven design decisions",
    ],
    tech: ["Experimental design", "Haptics", "Human-in-the-loop systems", "Data analysis"],
    subprojects: [
      {
        title: "Cross-Modal Matching (CMM) Pinch Task",
        goal:
          "Study how users match perceived intensity across vision, vibration, and pressure during a pinch task.",
        did:
          "Built a repeatable setup and refined procedures to keep trials consistent and comfortable for participants.",
        tools: ["Haptics", "Instrumentation", "User study design"],
      },
      {
        title: "Cross-Domain Surpasses Within-Domain Matching",
        goal:
          "Compare cross-domain (vision-vibration) and within-domain (pressure-vibration) matching consistency.",
        did:
          "Supported analysis and interpretation of error metrics and consistency trends to guide design implications.",
        tools: ["Perception research", "Quantitative analysis", "Scientific writing"],
      },
    ],
    links: [],
  },
  {
    id: "ur5-push-place",
    category: ["Robotics", "Controls"],
    title: "UR5(e) Push-and-Place Manipulation",
    blurb:
      "Programmed a UR5(e) to run a push-and-place task using both resolved-rate control and inverse kinematics.",
    cover: "assets/projects/ur5-push-place/cover.png",
    model: "assets/models/ur5.glb",
    media: [
      { type: "youtube", id: "_O1o6v7AymE", title: "UR5 push-and-place demo" },
    ],
    what:
      "A push-and-place routine in SE(3) implemented with two control strategies so their behavior can be compared under the same task constraints.",
    why:
      "It highlights the practical tradeoffs between resolved-rate control and waypoint-based IK in real manipulation tasks.",
    highlights: [
      "SE(3) keyframe planning for contact, lift, translate, and return",
      "Resolved-rate control using Jacobian-based twist error",
      "IK solution selection to avoid discontinuous joint flips",
      "Safety checks for singularities and table collisions",
    ],
    tech: ["MATLAB", "Robot kinematics", "Jacobian control", "Inverse kinematics"],
    links: [
      { label: "Read report (PDF)", url: "assets/pdfs/ur5-push-place-report.pdf" },
    ],
  },
  {
    id: "bike-hmm-bikeshare",
    category: ["Machine Learning", "Probabilistic ML", "Data"],
    title: "Uncovering Hidden Mobility Regimes in Capital Bikeshare Data",
    subtitle: "Hidden Markov Models + Bayesian Inference",
    blurb:
      "Used HMMs to uncover demand regimes and Bayesian regression to forecast ridership with uncertainty (2021-2024).",
    cover: "assets/projects/bike-hmm/cover.png",
    media: [
      { type: "image", src: "assets/projects/bike-hmm/1.png" },
      { type: "image", src: "assets/projects/bike-hmm/2.png" },
      { type: "image", src: "assets/projects/bike-hmm/3.png" },
      { type: "image", src: "assets/projects/bike-hmm/4.png" },
      { type: "image", src: "assets/projects/bike-hmm/5.png" },
    ],
    what:
      "Modeled Capital Bikeshare ridership as a switching system with hidden regimes, then built a Bayesian forecasting model to predict hourly demand with uncertainty.",
    why:
      "The approach yields interpretable demand states and uncertainty-aware forecasts that are more useful than single-point predictions.",
    highlights: [
      "Latent regime discovery with HMMs and interpretable state transitions",
      "Bayesian regression with posterior predictive intervals",
      "Model comparison using log-likelihood, AIC, and BIC",
      "Feature engineering with time, calendar, and weather data",
    ],
    tech: ["Python", "Hidden Markov Models", "Bayesian Inference (MCMC)", "AIC/BIC"],
    links: [
      { label: "Read report (PDF)", url: "assets/pdfs/bike-hmm-bikeshare.pdf" },
    ],
  },
];

const PROJECT_FILTERS = ["All", "Biomechanics", "Haptics", "Robotics", "Healthcare", "Software", "Data", "Machine Learning"];

const GALLERY_IMAGES = [
  { src: "assets/images/gallery/graduation-hackerman-hall.png", alt: "Graduation photo in front of Hackerman Hall" },
  { src: "assets/images/gallery/graduation-in-the-lab.png", alt: "In graduation robes, working at a laptop in the lab" },
  { src: "assets/images/gallery/vanderbilt-graduate-school.png", alt: "At the Vanderbilt Graduate School welcome sign" },
  { src: "assets/images/gallery/create-lab-outreach.png", alt: "CREATE lab outreach table with prostheses and an exosuit" },
  { src: "assets/images/gallery/haptics-lab-experiment.png", alt: "Running a haptics experiment at a lab workstation" },
  "assets/images/gallery/443B1D15-FF20-46BA-8F67-F5869B61B8DB.png",
  "assets/images/gallery/84425.png",
  "assets/images/gallery/G0061829.png",
  "assets/images/gallery/IMG_0108.png",
  "assets/images/gallery/IMG_1480.png",
  "assets/images/gallery/IMG_3062.png",
  "assets/images/gallery/IMG_3098.png",
  "assets/images/gallery/IMG_4376.png",
  "assets/images/gallery/IMG_4557.png",
  "assets/images/gallery/IMG_4558.png",
  "assets/images/gallery/IMG_5881.png",
  "assets/images/gallery/IMG_7080.png",
  "assets/images/gallery/IMG_7189.png",
  "assets/images/gallery/IMG_7561.png",
  "assets/images/gallery/IMG_7780.png",
  "assets/images/gallery/IMG_8022.png",
  "assets/images/gallery/IMG_9671.png",
];

function getOptimizedImagePath(src) {
  if (!src || typeof src !== "string") return src;
  if (!src.startsWith("assets/")) return src;
  if (!/\.(png|jpe?g)$/i.test(src)) return src;
  return src.replace(/^assets\//, "assets/optimized/").replace(/\.(png|jpe?g)$/i, ".jpg");
}

// Pixel size of each full-size photo in assets/optimized/. The resized copies
// (-480, -720, -960, -1440) were made by longest side, so a portrait photo's
// "-960" file is only 720 px wide. srcset needs true widths, or browsers think
// they have more pixels than they do and pick a file that is too small.
const IMAGE_DIMENSIONS = {
  "images/gallery/443B1D15-FF20-46BA-8F67-F5869B61B8DB": [1800, 1350],
  "images/gallery/84425": [1800, 1200],
  "images/gallery/G0061829": [1800, 1350],
  "images/gallery/IMG_0108": [1350, 1800],
  "images/gallery/IMG_1480": [1350, 1800],
  "images/gallery/IMG_3062": [1350, 1800],
  "images/gallery/IMG_3098": [1350, 1800],
  "images/gallery/IMG_4376": [1350, 1800],
  "images/gallery/IMG_4557": [1350, 1800],
  "images/gallery/IMG_4558": [1800, 1350],
  "images/gallery/IMG_5881": [1800, 1350],
  "images/gallery/IMG_7080": [1350, 1800],
  "images/gallery/IMG_7189": [1246, 1800],
  "images/gallery/IMG_7561": [1800, 1350],
  "images/gallery/IMG_7780": [1199, 1800],
  "images/gallery/IMG_8022": [1800, 1350],
  "images/gallery/IMG_9671": [1800, 1350],
  "images/gallery/create-lab-outreach": [1800, 1350],
  "images/gallery/graduation-hackerman-hall": [1350, 1800],
  "images/gallery/graduation-in-the-lab": [1350, 1800],
  "images/gallery/haptics-lab-experiment": [1800, 1800],
  "images/gallery/vanderbilt-graduate-school": [1350, 1800],
  "images/profile/IMG_0313": [1440, 1800],
  "projects/cornhole-app/00-cover-thumbnail": [1800, 1238],
  "projects/cornhole-app/01-athlete-summary": [1800, 1130],
  "projects/cornhole-app/02-throw-why-it-missed": [1800, 1130],
  "projects/cornhole-app/03-how-the-body-moved": [1800, 1130],
  "projects/cornhole-app/04-board-where-it-ended": [1800, 736],
  "projects/cornhole-app/05-replay-pose-two-cameras": [1800, 987],
  "projects/cornhole-app/06-launch-lab": [1800, 1130],
  "projects/migrainewave/01-today": [1800, 1076],
  "projects/migrainewave/02-history": [1800, 1076],
  "projects/migrainewave/03-medications": [1800, 1076],
  "projects/migrainewave/04-insights": [1800, 1076],
  "projects/migrainewave/05-reports-and-export": [1800, 1076],
  "projects/migrainewave/cover": [1600, 1100],
  "projects/places-app/01-discover": [1800, 1160],
  "projects/places-app/02-visit-history": [1800, 1160],
  "projects/places-app/03-compare-restaurants": [1800, 1160],
  "projects/places-app/04-saved-ranking": [1800, 1160],
  "projects/places-app/05-nashville-map": [1800, 1160],
  "projects/places-app/cover": [1200, 900],
  "projects/body-armor/cover": [1800, 1350],
  "projects/tibia/cover": [1800, 1350],
  "projects/bike-hmm/1": [1800, 1203],
  "projects/bike-hmm/2": [1800, 1209],
  "projects/bike-hmm/3": [1800, 916],
  "projects/bike-hmm/4": [1800, 659],
  "projects/bike-hmm/5": [1800, 589],
  "projects/bike-hmm/cover": [1800, 1686],
  "projects/clinibooth/1": [1800, 1350],
  "projects/clinibooth/2": [1800, 1350],
  "projects/clinibooth/3": [1800, 1350],
  "projects/clinibooth/cover": [1800, 1350],
  "projects/haptic-belt/1": [1800, 1350],
  "projects/haptic-belt/2": [1800, 1013],
  "projects/haptic-belt/cover": [1800, 1350],
  "projects/haptics-cross-modal/1": [1800, 1350],
  "projects/haptics-cross-modal/2": [1800, 1350],
  "projects/haptics-cross-modal/cover": [1800, 1350],
  "projects/harvard-fluidic-window/IMG_3978": [1350, 1800],
  "projects/harvard-fluidic-window/IMG_3979": [1350, 1800],
  "projects/harvard-fluidic-window/IMG_3981": [1350, 1800],
  "projects/harvard-fluidic-window/IMG_3984": [1350, 1800],
  "projects/harvard-fluidic-window/IMG_4165": [1350, 1800],
  "projects/harvard-fluidic-window/cover": [1800, 1350],
  "projects/hydrogel/1": [1800, 1287],
  "projects/hydrogel/2": [1349, 1800],
  "projects/hydrogel/3": [1800, 900],
  "projects/hydrogel/cover": [1800, 1428],
  "projects/ur5-push-place/cover": [1800, 943],
};

const RESPONSIVE_STEPS = [480, 720, 960, 1440];

function getImageDimensions(src) {
  const key = (getOptimizedImagePath(src) || "").replace(/^assets\/optimized\//, "").replace(/\.jpg$/i, "");
  return IMAGE_DIMENSIONS[key] || null;
}

function getResponsiveImageCandidates(src) {
  const optimizedSrc = getOptimizedImagePath(src);
  if (optimizedSrc === src) {
    return [];
  }

  const [fullW, fullH] = getImageDimensions(src) || [1800, 1350];
  const longest = Math.max(fullW, fullH);
  return RESPONSIVE_STEPS.filter((step) => step < longest).map((step) => ({
    src: optimizedSrc.replace(/\.jpg$/i, `-${step}.jpg`),
    width: Math.round((fullW * step) / longest),
  }));
}

function setImageSourceWithFallback(img, src, options = {}) {
  const { onHardFailure, sizes } = options;
  const optimizedSrc = getOptimizedImagePath(src);
  let fallbackAttempted = false;
  img.decoding = "async";
  const candidates = getResponsiveImageCandidates(src);
  const dims = getImageDimensions(src);

  // Real proportions up front, so layout doesn't jump as photos arrive.
  if (dims) {
    img.setAttribute("width", dims[0]);
    img.setAttribute("height", dims[1]);
    img.dataset.autoDims = "1";
  } else if (img.dataset.autoDims) {
    img.removeAttribute("width");
    img.removeAttribute("height");
    delete img.dataset.autoDims;
  }
  delete img.dataset.fit;

  if (candidates.length) {
    const fullWidth = dims ? dims[0] : 1800;
    img.srcset = `${candidates.map((candidate) => `${candidate.src} ${candidate.width}w`).join(", ")}, ${optimizedSrc} ${fullWidth}w`;
  } else {
    img.removeAttribute("srcset");
  }

  if (sizes) {
    img.sizes = sizes;
  } else {
    img.removeAttribute("sizes");
  }

  img.onerror = () => {
    // Originals are not deployed, so fall back to the full-size optimized copy.
    if (!fallbackAttempted && candidates.length) {
      fallbackAttempted = true;
      img.removeAttribute("srcset");
      img.removeAttribute("sizes");
      img.src = optimizedSrc;
      return;
    }
    if (typeof onHardFailure === "function") {
      onHardFailure();
    }
  };
  img.src = candidates[2]?.src || candidates[0]?.src || optimizedSrc;
  watchImageSharpness(img);
}

// --- Sharp photos on every screen --------------------------------------------
// Safari loads the first srcset file that covers the screen. Chrome, Edge and
// Android round down to a smaller file when the screen sits between two sizes,
// and a sizes="" guess can't see cropping from object-fit: cover. Once a photo
// is laid out, work out how wide it is really drawn, choose the file that
// covers that at this screen's pixel density, and set `sizes` so that every
// browser lands on the same file.
const sharpnessWatcher =
  "ResizeObserver" in window ? new ResizeObserver((entries) => entries.forEach((entry) => fitImageToScreen(entry.target))) : null;

function watchImageSharpness(img) {
  if (sharpnessWatcher && !img.closest(".lightbox")) sharpnessWatcher.observe(img);
}

function readSrcset(img) {
  return (img.getAttribute("srcset") || "")
    .split(",")
    .map((part) => {
      const [url, descriptor] = part.trim().split(/\s+/);
      return { url: url && new URL(url, document.baseURI).href, width: parseInt(descriptor, 10) };
    })
    .filter((candidate) => candidate.url && candidate.width)
    .sort((a, b) => a.width - b.width);
}

function drawnWidth(img) {
  const style = getComputedStyle(img);
  const padX = parseFloat(style.paddingLeft) + parseFloat(style.paddingRight);
  const padY = parseFloat(style.paddingTop) + parseFloat(style.paddingBottom);
  const w = img.clientWidth - padX;
  const h = img.clientHeight - padY;
  if (w <= 0) return 0;
  const nw = Number(img.getAttribute("width")) || img.naturalWidth;
  const nh = Number(img.getAttribute("height")) || img.naturalHeight;
  if (!nw || !nh || h <= 0) return w;
  const widthAtHeight = (h * nw) / nh;
  if (style.objectFit === "cover") return Math.max(w, widthAtHeight);
  if (style.objectFit === "contain") return Math.min(w, widthAtHeight);
  return w;
}

function fitImageToScreen(img) {
  const candidates = readSrcset(img);
  const drawn = drawnWidth(img);
  if (candidates.length < 2 || !drawn) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 3);
  const needed = drawn * dpr;
  // Allow a file a few percent short rather than jumping to one twice the size.
  const pick = candidates.find((candidate) => candidate.width >= needed * 0.94) || candidates[candidates.length - 1];
  const current = candidates.find((candidate) => candidate.url === img.currentSrc);
  if (current && current.width >= pick.width) return; // already as sharp or sharper
  if (Number(img.dataset.fit) === pick.width) return;
  img.dataset.fit = pick.width;
  // At exactly this slot width the chosen file's density matches the screen,
  // which Safari, Chrome and Firefox all resolve to that same file.
  img.sizes = `${Math.max(1, Math.floor(pick.width / dpr))}px`;
}

const HOME_FILM = [
  "assets/images/gallery/IMG_0108.png",
  "assets/images/gallery/create-lab-outreach.png",
  "assets/images/gallery/G0061829.png",
  "assets/images/gallery/IMG_3098.png",
  "assets/images/gallery/IMG_7080.png",
  "assets/images/gallery/vanderbilt-graduate-school.png",
  "assets/images/gallery/IMG_8022.png",
  "assets/images/gallery/haptics-lab-experiment.png",
  "assets/images/gallery/IMG_9671.png",
  "assets/images/gallery/graduation-hackerman-hall.png",
];

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function splitCourseName(name) {
  const match = name.match(/^(.*?)\s*\(([^()]*\d[^()]*)\)\s*$/);
  return match ? { title: match[1], code: match[2] } : { title: name, code: "" };
}

function createCourseCard(course) {
  const card = document.createElement("div");
  card.className = "course-card";
  card.tabIndex = 0;
  card.setAttribute("role", "button");
  card.setAttribute("aria-pressed", "false");
  card.setAttribute("aria-label", `Flip card for ${course.name}`);

  const schoolTag = course.school.includes("Vanderbilt University")
    ? "VU"
    : course.school.includes("Johns Hopkins University")
      ? "JHU"
      : course.school.includes("George Mason University")
        ? "GMU"
        : "School";
  const { title, code } = splitCourseName(course.name);

  const inner = document.createElement("div");
  inner.className = "course-card-inner";

  const front = document.createElement("div");
  front.className = "course-card-face course-card-front";
  front.innerHTML = `
    <span class="course-code">${code || schoolTag}</span>
    <h3>${title}</h3>
    <p class="course-instructor">${course.instructor}</p>
    <div class="course-footer">
      <div class="course-tag">${schoolTag}</div>
      <div class="course-hint">Flip ↻</div>
    </div>
  `;

  const back = document.createElement("div");
  back.className = "course-card-face course-card-back";
  back.innerHTML = `
    <span class="course-code">${code || schoolTag}</span>
    <p class="course-school">${course.school}</p>
    <p class="course-desc">${course.description}</p>
    <div class="course-footer">
      <div class="course-hint">Flip back ↺</div>
    </div>
  `;

  inner.appendChild(front);
  inner.appendChild(back);
  card.appendChild(inner);

  function toggleFlip() {
    const isFlipped = card.classList.toggle("is-flipped");
    card.setAttribute("aria-pressed", String(isFlipped));
  }

  card.addEventListener("click", toggleFlip);
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggleFlip();
    }
  });

  return card;
}

function renderCourses() {
  const root = document.getElementById("courses-root");
  if (!root) return;

  coursesData.forEach((section, index) => {
    const wrapper = document.createElement("section");
    wrapper.className = "courses-category";
    wrapper.setAttribute("data-reveal", "");

    const title = document.createElement("h2");
    title.innerHTML = `<small>${String(index + 1).padStart(2, "0")} · ${section.courses.length} courses</small>`;
    title.appendChild(document.createTextNode(section.category));
    wrapper.appendChild(title);

    const grid = document.createElement("div");
    grid.className = "courses-grid";

    section.courses.forEach((course) => {
      grid.appendChild(createCourseCard(course));
    });

    wrapper.appendChild(grid);
    root.appendChild(wrapper);
  });
}

function createTag(label) {
  const span = document.createElement("span");
  span.className = "project-tag";
  span.textContent = label;
  return span;
}

function createLink(link) {
  const a = document.createElement("a");
  a.className = "link-button";
  if (link.label.toLowerCase().includes("read")) {
    a.classList.add("secondary");
  }
  a.href = link.url;
  a.textContent = link.label;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  return a;
}

function createSectionTitle(text) {
  const title = document.createElement("h4");
  title.className = "project-section-title";
  title.textContent = text;
  return title;
}

function createBulletSection(titleText, items) {
  const section = document.createElement("div");
  section.className = "project-section";
  const list = document.createElement("ul");
  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });
  section.appendChild(createSectionTitle(titleText));
  section.appendChild(list);
  return section;
}

function createParagraphSection(titleText, text) {
  const section = document.createElement("div");
  section.className = "project-section";
  const paragraph = document.createElement("p");
  paragraph.textContent = text;
  section.appendChild(createSectionTitle(titleText));
  section.appendChild(paragraph);
  return section;
}

// Everything a project says about itself, used inside the detail sheet.
function buildProjectDetail(project) {
  const body = document.createElement("div");
  body.className = "project-panel-inner";

  if (project.media && project.media.length) {
    const gallery = document.createElement("div");
    gallery.className = "project-gallery";
    const imageSources = project.media.filter((item) => item.type === "image").map((item) => item.src);
    project.media.forEach((item) => {
      const mediaItem = document.createElement("div");
      mediaItem.className = "project-gallery-item";
      if (item.type === "video") {
        const video = document.createElement("video");
        video.src = item.src;
        video.controls = true;
        video.playsInline = true;
        video.preload = "none";
        if (item.poster) video.poster = item.poster;
        if (item.title) video.setAttribute("aria-label", item.title);
        mediaItem.appendChild(video);
      } else if (item.type === "youtube") {
        const iframe = document.createElement("iframe");
        const videoId = item.id || "";
        iframe.src = videoId ? `https://www.youtube-nocookie.com/embed/${videoId}` : item.src;
        iframe.title = item.title || `${project.title} video`;
        iframe.loading = "lazy";
        iframe.allow =
          "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
        iframe.referrerPolicy = "strict-origin-when-cross-origin";
        iframe.allowFullscreen = true;
        mediaItem.appendChild(iframe);
      } else {
        const img = document.createElement("img");
        img.alt = item.alt || `${project.title} media`;
        img.loading = "lazy";
        setImageSourceWithFallback(img, item.src, {
          sizes: "(max-width: 720px) 92vw, 460px",
        });
        img.addEventListener("click", () =>
          openLightbox(imageSources, imageSources.indexOf(item.src), project.title),
        );
        mediaItem.appendChild(img);
      }
      gallery.appendChild(mediaItem);
    });
    body.appendChild(gallery);
    if (project.mediaNote) {
      const mediaNote = document.createElement("p");
      mediaNote.className = "project-meta-line";
      mediaNote.textContent = project.mediaNote;
      body.appendChild(mediaNote);
    }
  }

  if (project.overviewParagraph) {
    body.appendChild(createParagraphSection("Overview", project.overviewParagraph));
  }
  if (project.irParagraph) {
    body.appendChild(createParagraphSection("IR testing setup", project.irParagraph));
  }
  if (project.builtBullets) {
    body.appendChild(createBulletSection("What we built", project.builtBullets));
  }
  if (project.resultsBullets) {
    body.appendChild(createBulletSection("Key validation + results", project.resultsBullets));
  }

  if (project.what || project.why) {
    const textBlock = document.createElement("div");
    textBlock.className = "project-text";
    if (project.what) {
      const what = document.createElement("p");
      what.innerHTML = `<strong>What I built.</strong> ${project.what}`;
      textBlock.appendChild(what);
    }
    if (project.why) {
      const why = document.createElement("p");
      why.innerHTML = `<strong>Why it matters.</strong> ${project.why}`;
      textBlock.appendChild(why);
    }
    body.appendChild(textBlock);
  }

  if (project.subprojects && project.subprojects.length) {
    body.appendChild(createSectionTitle("Subprojects"));
    const subWrap = document.createElement("div");
    subWrap.className = "project-subprojects";
    project.subprojects.forEach((sub) => {
      const subCard = document.createElement("div");
      subCard.className = "project-subproject";
      const subHeading = document.createElement("h5");
      subHeading.textContent = sub.title;
      const subGoal = document.createElement("p");
      subGoal.innerHTML = `<strong>Goal:</strong> ${sub.goal}`;
      const subDid = document.createElement("p");
      subDid.innerHTML = `<strong>What I did:</strong> ${sub.did}`;
      const subTools = document.createElement("div");
      subTools.className = "project-tech";
      sub.tools.forEach((tool) => subTools.appendChild(createTag(tool)));
      subCard.append(subHeading, subGoal, subDid, subTools);
      subWrap.appendChild(subCard);
    });
    body.appendChild(subWrap);
  }

  if (project.highlights && project.highlights.length) {
    body.appendChild(createSectionTitle("Technical highlights"));
    const highlightsList = document.createElement("ul");
    highlightsList.className = "project-highlights";
    project.highlights.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      highlightsList.appendChild(li);
    });
    body.appendChild(highlightsList);
  }

  if (project.tech && project.tech.length) {
    body.appendChild(createSectionTitle("Tech"));
    const techRow = document.createElement("div");
    techRow.className = "project-tech";
    project.tech.forEach((tag) => techRow.appendChild(createTag(tag)));
    body.appendChild(techRow);
  }

  const links = [...(project.links || []), ...(project.reportLink ? [project.reportLink] : [])];
  if (links.length) {
    const linksRow = document.createElement("div");
    linksRow.className = "project-links";
    links.forEach((link) => linksRow.appendChild(createLink(link)));
    body.appendChild(linksRow);
  }

  return body;
}

function createWorkCard(project, index, options = {}) {
  const { href, interactiveModel = false } = options;
  const card = document.createElement(href ? "a" : "article");
  card.className = "work-card";
  card.style.setProperty("--i", index);
  if (href) {
    card.href = href;
  } else {
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-haspopup", "dialog");
    card.setAttribute("aria-label", `Open project: ${project.title}`);
  }

  const media = document.createElement("div");
  media.className = "work-media";

  if (project.model && interactiveModel) {
    // The cover stands in until someone asks for the 3D model (about 7 MB).
    media.classList.add("project-model", "is-contain");
    media.dataset.model = project.model;
    const img = document.createElement("img");
    img.alt = "";
    img.loading = "lazy";
    setImageSourceWithFallback(img, project.cover, { sizes: "(max-width: 760px) 92vw, 50vw" });
    media.appendChild(img);
    media.insertAdjacentHTML(
      "beforeend",
      `<button type="button" class="model-launch"><span class="model-cube" aria-hidden="true"></span>View in 3D <small>7 MB</small></button>`,
    );
  } else {
    if (/ur5-push-place|hydrogel|bike-hmm/.test(project.cover)) media.classList.add("is-contain");
    const img = document.createElement("img");
    img.alt = "";
    img.loading = "lazy";
    setImageSourceWithFallback(img, project.cover, {
      sizes: "(max-width: 760px) 92vw, 50vw",
    });
    media.appendChild(img);
  }

  const body = document.createElement("div");
  body.className = "work-body";
  body.innerHTML = `
    <div class="work-top"><span>${String(index + 1).padStart(2, "0")}</span><span>${project.category.slice(0, 2).join(" · ")}</span></div>
  `;
  const title = document.createElement("h3");
  title.textContent = project.title;
  const blurb = document.createElement("p");
  blurb.textContent = project.blurb;
  const more = document.createElement("span");
  more.className = "work-more";
  more.innerHTML = `View project <span class="arrow" aria-hidden="true">→</span>`;
  body.append(title, blurb, more);

  card.append(media, body);
  return card;
}

// --- Project detail sheet --------------------------------------------------

let sheetEl = null;
let sheetReturnFocus = null;

function ensureSheet() {
  if (sheetEl) return sheetEl;
  sheetEl = document.createElement("div");
  sheetEl.className = "sheet";
  sheetEl.innerHTML = `
    <div class="sheet-backdrop" data-close></div>
    <div class="sheet-panel" role="dialog" aria-modal="true" aria-labelledby="sheet-title" tabindex="-1">
      <button type="button" class="sheet-close" data-close aria-label="Close project">✕</button>
      <div class="sheet-content"></div>
    </div>
  `;
  document.body.appendChild(sheetEl);
  sheetEl.addEventListener("click", (event) => {
    if (event.target.closest("[data-close]")) closeProject();
  });
  sheetEl.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeProject();
    if (event.key === "Tab") {
      const focusables = sheetEl.querySelectorAll(
        'button, a[href], iframe, [tabindex]:not([tabindex="-1"])',
      );
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
  return sheetEl;
}

function openProject(project, { updateHash = true } = {}) {
  const sheet = ensureSheet();
  sheetReturnFocus = document.activeElement;
  const content = sheet.querySelector(".sheet-content");
  content.innerHTML = "";

  const head = document.createElement("header");
  head.className = "sheet-head";
  const tags = document.createElement("div");
  tags.className = "project-tags";
  project.category.forEach((tag) => tags.appendChild(createTag(tag)));
  const heading = document.createElement("h2");
  heading.id = "sheet-title";
  heading.textContent = project.title;
  head.append(tags, heading);
  if (project.subtitle) {
    const sub = document.createElement("p");
    sub.className = "sheet-sub";
    sub.textContent = project.subtitle;
    head.appendChild(sub);
  }
  if (project.metaLine) {
    const meta = document.createElement("p");
    meta.className = "project-meta-line";
    meta.style.marginTop = "14px";
    meta.textContent = project.metaLine;
    head.appendChild(meta);
  }

  const body = document.createElement("div");
  body.className = "sheet-body";
  body.appendChild(buildProjectDetail(project));
  content.append(head, body);

  const panel = sheet.querySelector(".sheet-panel");
  panel.scrollTop = 0;
  document.documentElement.style.overflow = "hidden";
  sheet.classList.add("open");
  requestAnimationFrame(() => panel.focus({ preventScroll: true }));

  if (updateHash && location.hash !== `#${project.id}`) {
    history.pushState(null, "", `#${project.id}`);
  }
}

function closeProject({ fromHistory = false } = {}) {
  if (!sheetEl || !sheetEl.classList.contains("open")) return;
  sheetEl.classList.remove("open");
  document.documentElement.style.overflow = "";
  // Stop any playing embeds.
  setTimeout(() => {
    if (!sheetEl.classList.contains("open")) sheetEl.querySelector(".sheet-content").innerHTML = "";
  }, 500);
  if (!fromHistory && location.hash) {
    history.pushState(null, "", location.pathname + location.search);
  }
  if (sheetReturnFocus && sheetReturnFocus.focus) sheetReturnFocus.focus({ preventScroll: true });
}

function syncProjectFromHash() {
  if (!document.getElementById("projects-list")) return;
  const id = decodeURIComponent(location.hash.slice(1));
  const project = PROJECTS.find((item) => item.id === id);
  if (project) {
    openProject(project, { updateHash: false });
  } else {
    closeProject({ fromHistory: true });
  }
}

// --- Projects page -----------------------------------------------------------

function renderProjects(filter = "All") {
  const list = document.getElementById("projects-list");
  if (!list) return;
  list.innerHTML = "";

  const filtered =
    filter === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category.includes(filter));

  filtered.forEach((project, index) => {
    const card = createWorkCard(project, index, { interactiveModel: true });
    const open = (event) => {
      if (event.target.closest(".project-model canvas, .model-reset, .model-launch")) return;
      openProject(project);
    };
    card.addEventListener("click", open);
    card.addEventListener("keydown", (event) => {
      if ((event.key === "Enter" || event.key === " ") && event.target === card) {
        event.preventDefault();
        openProject(project);
      }
    });
    list.appendChild(card);
  });
  initModelViewers();
  initSpotlights(list);
}

function setupFilters() {
  const filtersEl = document.querySelector(".project-filters");
  if (!filtersEl) return;
  filtersEl.innerHTML = "";
  let active = "All";

  PROJECT_FILTERS.forEach((label) => {
    const count =
      label === "All" ? PROJECTS.length : PROJECTS.filter((project) => project.category.includes(label)).length;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "filter-chip";
    btn.dataset.filter = label;
    btn.innerHTML = `${label}<span class="count">${count}</span>`;
    btn.setAttribute("aria-pressed", label === active ? "true" : "false");
    if (label === active) btn.classList.add("active");

    btn.addEventListener("click", () => {
      active = label;
      filtersEl.querySelectorAll(".filter-chip").forEach((chip) => {
        const isActive = chip.dataset.filter === active;
        chip.classList.toggle("active", isActive);
        chip.setAttribute("aria-pressed", String(isActive));
      });
      renderProjects(active);
    });
    filtersEl.appendChild(btn);
  });
}

// --- Home ------------------------------------------------------------------

function renderFilm() {
  const track = document.getElementById("film-track");
  if (!track) return;
  // Two copies so the loop is seamless.
  [...HOME_FILM, ...HOME_FILM].forEach((src, index) => {
    const item = document.createElement("div");
    item.className = "film-item";
    const img = document.createElement("img");
    img.alt = index < HOME_FILM.length ? "Photo from the gallery" : "";
    img.loading = "lazy";
    setImageSourceWithFallback(img, src, { sizes: "(max-width: 760px) 300px, 480px", onHardFailure: () => item.remove() });
    item.appendChild(img);
    if (index >= HOME_FILM.length) item.setAttribute("aria-hidden", "true");
    track.appendChild(item);
  });

  // The strip moves sideways, so Chrome's lazy loading only fetches a photo as
  // it slides in, and it pops in blank. Load the whole strip as it nears view.
  const film = track.closest(".film") || track;
  const loadAll = () => track.querySelectorAll("img").forEach((img) => (img.loading = "eager"));
  if (!("IntersectionObserver" in window)) return loadAll();
  const io = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        loadAll();
        io.disconnect();
      }
    },
    { rootMargin: "900px 0px" },
  );
  io.observe(film);
}

function initWordReveal() {
  const blocks = document.querySelectorAll("[data-words]");
  if (!blocks.length) return;
  const items = [];
  blocks.forEach((block) => {
    const walk = (node) => {
      [...node.childNodes].forEach((child) => {
        if (child.nodeType === Node.TEXT_NODE) {
          const frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) {
              frag.appendChild(document.createTextNode(part));
            } else {
              const span = document.createElement("span");
              span.className = "w";
              span.textContent = part;
              frag.appendChild(span);
            }
          });
          child.replaceWith(frag);
        } else if (child.nodeType === Node.ELEMENT_NODE) {
          walk(child);
        }
      });
    };
    walk(block);
    items.push({ block, words: [...block.querySelectorAll(".w")] });
  });

  // Opacity only, so it stays on with reduced motion too.
  const update = () => {
    const vh = window.innerHeight;
    items.forEach(({ block, words }) => {
      const rect = block.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (vh * 0.85 - rect.top) / (vh * 0.5)));
      const lit = Math.round(progress * words.length);
      words.forEach((word, index) => word.classList.toggle("on", index < lit));
    });
  };
  onScrollFrame(update);
}

function initParallax() {
  const frames = document.querySelectorAll("[data-parallax]");
  if (prefersReducedMotion() || !frames.length) return;
  const update = () => {
    const vh = window.innerHeight;
    frames.forEach((frame) => {
      const rect = frame.getBoundingClientRect();
      const center = rect.top + rect.height / 2 - vh / 2;
      const offset = Math.max(-1, Math.min(1, center / vh)) * -0.5 + 0.5;
      frame.style.setProperty("--py", (offset * rect.height * 0.1).toFixed(1));
    });
  };
  onScrollFrame(update);
}

// Path chart: year ticks and a "today" line. Bars place themselves in CSS
// from their dates; this only adds the axis and keeps the chart current.
function initTimeline() {
  const chart = document.querySelector("[data-timeline]");
  if (!chart) return;
  const date = new Date();
  const now = date.getFullYear() + date.getMonth() / 12 + (date.getDate() - 1) / 365;
  const start = Number(getComputedStyle(chart).getPropertyValue("--start")) || 2021.5;
  const end = Math.max(Number(getComputedStyle(chart).getPropertyValue("--end")) || 2027.5, Math.round(now + 0.75));
  chart.style.setProperty("--end", end);
  chart.style.setProperty("--now", now.toFixed(3));

  const axis = chart.querySelector(".chart-axis");
  const track = document.createElement("div");
  track.className = "axis-track";
  for (let year = Math.ceil(start); year < end; year += 1) {
    const tick = document.createElement("span");
    tick.className = "tick";
    tick.style.setProperty("--at", year);
    // A year label right beside "Now" would collide with it.
    tick.innerHTML = Math.abs(year - now) < 0.3 ? "" : `<span>${year}</span>`;
    track.appendChild(tick);
  }
  const today = document.createElement("span");
  today.className = "tick is-now";
  today.style.setProperty("--at", now.toFixed(3));
  today.innerHTML = "<span>Now</span>";
  track.appendChild(today);
  axis.appendChild(track);

  chart.querySelectorAll(".chart-rows").forEach((list) => {
    [...list.children].forEach((row, index) => row.style.setProperty("--i", index));
  });
}

function onScrollFrame(fn) {
  let queued = false;
  const run = () => {
    queued = false;
    fn();
  };
  const queue = () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(run);
    }
  };
  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", queue);
  fn();
}

function initCopyButtons() {
  document.querySelectorAll("[data-copy]").forEach((button) => {
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(button.dataset.copy);
        button.textContent = "Copied ✓";
        button.classList.add("copied");
      } catch (err) {
        window.location.href = `mailto:${button.dataset.copy}`;
        return;
      }
      setTimeout(() => {
        button.textContent = "Copy";
        button.classList.remove("copied");
      }, 1800);
    });
  });
}

function initHeroEntrance() {
  const hero = document.querySelector(".hero");
  if (!hero) return;
  const enter = () => requestAnimationFrame(() => requestAnimationFrame(() => hero.classList.add("is-entered")));
  enter();
}

// First visit per session: the site is "drafted" on a blueprint sheet, then
// the sheet lifts away to reveal the hero. Click, key, or scroll skips it.
const INTRO_KEY = "bk-intro-drafted";

function playIntro(onReveal) {
  let seen = false;
  try {
    seen = sessionStorage.getItem(INTRO_KEY) === "1";
    sessionStorage.setItem(INTRO_KEY, "1");
  } catch (err) {
    seen = false;
  }
  // With reduced motion the intro still draws, then fades instead of wiping (CSS).
  // A link to a section (index.html#contact) skips it: the intro locks
  // scrolling, so the browser's jump to that section would otherwise be lost.
  let deepLink = false;
  try {
    deepLink = location.hash.length > 1 && !!document.getElementById(decodeURIComponent(location.hash.slice(1)));
  } catch (err) {
    deepLink = false;
  }
  if (seen || deepLink) {
    onReveal();
    return;
  }

  // Monoline "BK" on a 120 unit sheet; lengths feed the stroke-draw animation.
  const intro = document.createElement("div");
  intro.className = "intro";
  intro.setAttribute("aria-hidden", "true");
  intro.innerHTML = `
    <div class="intro-grid"></div>
    <div class="intro-axis x"></div>
    <div class="intro-axis y"></div>
    <div class="intro-mark">
      <svg viewBox="10 0 120 120">
        <circle class="draw circle" cx="70" cy="60" r="58" style="--len: 365; --at: 0.15s; --dur: 1s" transform="rotate(-90 70 60)"/>
        <path class="construct fade" d="M22 20H118M22 100H118" style="--at: 0.35s"/>
        <path class="draw glyph" d="M22 100V20H44a18 18 0 0 1 0 36H22M22 56H48a22 22 0 0 1 0 44H22" style="--len: 330; --at: 0.45s; --dur: 0.95s"/>
        <path class="draw glyph" d="M86 20V100M116 20L86 66M97.7 48.4L118 100" style="--len: 200; --at: 0.7s; --dur: 0.8s"/>
        <path class="draw dim" d="M22 112H118M22 109V115M118 109V115" style="--len: 110; --at: 1s; --dur: 0.5s"/>
        <text class="fade" x="70" y="121" text-anchor="middle" style="--at: 1.2s">B. KASIMCAN</text>
        <path class="draw dim" d="M132 20V100M129 20H135M129 100H135" style="--len: 95; --at: 1.05s; --dur: 0.5s"/>
        <text class="fade" x="137" y="62" style="--at: 1.25s">80.0</text>
      </svg>
    </div>
    <div class="intro-corner tl" style="--at: 0.3s"><b>Berk Kasimcan</b><span>Mechanical engineering</span></div>
    <div class="intro-corner tr" style="--at: 0.45s"><b>Sheet 01 / 06</b><span>Rev 2026.09</span></div>
    <div class="intro-corner bl" style="--at: 0.6s"><span>Johns Hopkins · George Mason</span><b>Vanderbilt</b></div>
    <div class="intro-corner br" style="--at: 0.75s"><span>Robotics · Haptics</span><b>Biomechanics</b></div>
    <div class="intro-bar"></div>
  `;
  document.documentElement.classList.add("intro-lock");
  document.body.appendChild(intro);

  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    intro.classList.add("is-leaving");
    document.documentElement.classList.remove("intro-lock");
    window.setTimeout(onReveal, 280);
    window.setTimeout(() => intro.remove(), 1000);
    window.removeEventListener("keydown", finish);
    window.removeEventListener("wheel", finish);
    window.removeEventListener("touchmove", finish);
  };
  intro.addEventListener("click", finish);
  window.addEventListener("keydown", finish);
  window.addEventListener("wheel", finish, { passive: true });
  // Phones: a swipe skips it too (the page can't scroll while it's up).
  window.addEventListener("touchmove", finish, { passive: true });
  window.setTimeout(finish, 2000);
}

// --- Shared ----------------------------------------------------------------

function setupRevealAnimations() {
  const items = document.querySelectorAll("[data-reveal]:not(.is-in)");
  // Reduced motion keeps the fade and drops the rise (see site.css).
  if (!("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-in"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
  );

  items.forEach((item) => observer.observe(item));
}

let lightboxEl = null;
let lightboxState = { sources: [], index: 0, label: "" };

function showLightboxImage() {
  const { sources, index, label } = lightboxState;
  const img = lightboxEl.querySelector("img");
  const src = sources[index];
  const entry = typeof src === "object" ? src : { src, alt: label || "Photo" };
  img.alt = entry.alt || "Photo";
  setImageSourceWithFallback(img, entry.src, { sizes: "100vw" });
  const many = sources.length > 1;
  lightboxEl.querySelector(".lightbox-prev").hidden = !many;
  lightboxEl.querySelector(".lightbox-next").hidden = !many;
  lightboxEl.querySelector(".lightbox-caption").textContent = many
    ? `${String(index + 1).padStart(2, "0")} / ${String(sources.length).padStart(2, "0")}${label ? ` · ${label}` : ""}`
    : label;
}

function stepLightbox(delta) {
  const count = lightboxState.sources.length;
  if (count < 2) return;
  lightboxState.index = (lightboxState.index + delta + count) % count;
  showLightboxImage();
}

function closeLightbox() {
  if (!lightboxEl) return;
  lightboxEl.classList.remove("open");
  if (!sheetEl || !sheetEl.classList.contains("open")) {
    document.documentElement.style.overflow = "";
  }
}

function openLightbox(sources, index = 0, label = "") {
  const list = Array.isArray(sources) ? sources : [sources];
  if (!list.length || !list[index]) return;
  if (!lightboxEl) {
    lightboxEl = document.createElement("div");
    lightboxEl.className = "lightbox";
    lightboxEl.setAttribute("role", "dialog");
    lightboxEl.setAttribute("aria-modal", "true");
    lightboxEl.setAttribute("aria-label", "Image viewer");
    lightboxEl.innerHTML = `
      <img alt="" />
      <button type="button" class="lightbox-btn lightbox-close" aria-label="Close image">✕</button>
      <button type="button" class="lightbox-btn lightbox-prev" aria-label="Previous image">←</button>
      <button type="button" class="lightbox-btn lightbox-next" aria-label="Next image">→</button>
      <div class="lightbox-caption" aria-live="polite"></div>
    `;
    document.body.appendChild(lightboxEl);
    lightboxEl.addEventListener("click", (event) => {
      if (event.target.closest(".lightbox-prev")) return stepLightbox(-1);
      if (event.target.closest(".lightbox-next")) return stepLightbox(1);
      if (event.target === lightboxEl || event.target.closest(".lightbox-close")) closeLightbox();
    });
    lightboxEl.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        closeLightbox();
      }
      if (event.key === "ArrowLeft") stepLightbox(-1);
      if (event.key === "ArrowRight") stepLightbox(1);
    });
    let touchX = null;
    lightboxEl.addEventListener("touchstart", (event) => {
      touchX = event.touches[0].clientX;
    }, { passive: true });
    lightboxEl.addEventListener("touchend", (event) => {
      if (touchX === null) return;
      const dx = event.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 50) stepLightbox(dx < 0 ? 1 : -1);
      touchX = null;
    });
  }
  lightboxState = { sources: list, index, label };
  showLightboxImage();
  document.documentElement.style.overflow = "hidden";
  lightboxEl.classList.add("open");
  lightboxEl.querySelector(".lightbox-close").focus({ preventScroll: true });
}

const modelViewers = new Map();

function showModelFallback(container, message = "3D view unavailable here") {
  const button = container.querySelector(".model-launch");
  if (button) {
    button.disabled = true;
    button.textContent = message;
  }
}

// three.js is only fetched the first time someone opens a model.
let threeReady = null;
function loadThree() {
  if (!threeReady) {
    threeReady = Promise.all([
      import("three"),
      import("three/addons/controls/OrbitControls.js"),
      import("three/addons/loaders/GLTFLoader.js"),
    ]).then(([core, { OrbitControls }, { GLTFLoader }]) => {
      window.THREE = { ...core, OrbitControls, GLTFLoader };
      return window.THREE;
    });
  }
  return threeReady;
}

function initModelViewers() {
  document.querySelectorAll(".project-model .model-launch").forEach((button) => {
    button.addEventListener("click", async (event) => {
      event.stopPropagation();
      const container = button.closest(".project-model");
      button.disabled = true;
      button.innerHTML = `<span class="model-cube is-spinning" aria-hidden="true"></span>Loading 3D…`;
      try {
        await loadThree();
      } catch (err) {
        showModelFallback(container, "3D view couldn’t load");
        return;
      }
      createModelViewer(container);
    });
  });
}

function createModelViewer(container) {
  if (modelViewers.has(container) || !container.isConnected) return;
  const THREE = window.THREE;
  const modelUrl = container.dataset.model;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  } catch (err) {
    showModelFallback(container);
    return;
  }
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  camera.position.set(2, 2, 2);

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.domElement.style.touchAction = "pan-y";
  container.prepend(renderer.domElement);
  ["pointerdown", "click"].forEach((type) =>
    renderer.domElement.addEventListener(type, (event) => event.stopPropagation()),
  );
  renderer.domElement.addEventListener("pointerdown", () => {
    renderer.domElement.style.cursor = "grabbing";
    controls.autoRotate = false;
  });
  ["pointerup", "pointerleave"].forEach((type) =>
    renderer.domElement.addEventListener(type, () => {
      renderer.domElement.style.cursor = "grab";
    }),
  );

  const controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.enablePan = false;
  controls.enableZoom = true;
  controls.autoRotate = true; // turns in place, inside its own frame
  controls.autoRotateSpeed = 1.2;

  scene.add(new THREE.HemisphereLight(0xffffff, 0xcfcfcf, 2.2));
  const key = new THREE.DirectionalLight(0xffffff, 2.4);
  key.position.set(3, 4, 2);
  scene.add(key);
  const warm = new THREE.DirectionalLight(0xffe2d2, 0.9);
  warm.position.set(-3, 1.5, -2);
  scene.add(warm);

  const loader = new THREE.GLTFLoader();
  const initialTarget = new THREE.Vector3();
  const initialPos = new THREE.Vector3();

  loader.load(
    modelUrl,
    (gltf) => {
      const model = gltf.scene;
      scene.add(model);
      const box = new THREE.Box3().setFromObject(model);
      const size = box.getSize(new THREE.Vector3()).length();
      const center = box.getCenter(new THREE.Vector3());
      controls.target.copy(center);
      camera.near = size / 100;
      camera.far = size * 10;
      camera.updateProjectionMatrix();
      camera.position.copy(center).add(new THREE.Vector3(size * 0.85, size * 0.45, size * 0.85));
      controls.update();
      initialTarget.copy(controls.target);
      initialPos.copy(camera.position);
      // Swap the cover for the live model.
      container.classList.remove("is-contain");
      container.classList.add("is-live");
      container.querySelector("img")?.remove();
      container.querySelector(".model-launch")?.remove();
      container.insertAdjacentHTML(
        "beforeend",
        `<span class="model-badge">Interactive 3D · drag to orbit</span><button type="button" class="model-reset">Reset view</button>`,
      );
      container.querySelector(".model-reset").addEventListener("click", (event) => {
        event.stopPropagation();
        controls.target.copy(initialTarget);
        camera.position.copy(initialPos);
        controls.update();
      });
    },
    undefined,
    () => {
      renderer.domElement.remove();
      showModelFallback(container, "Model failed to load");
    },
  );

  let visible = true;
  function animate() {
    if (!container.isConnected) {
      renderer.dispose();
      modelViewers.delete(container);
      return;
    }
    requestAnimationFrame(animate);
    if (!visible || document.hidden) return;
    controls.update();
    renderer.render(scene, camera);
  }
  animate();

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
  }).observe(container);

  const resizeObserver = new ResizeObserver((entries) => {
    for (const entry of entries) {
      const { width, height } = entry.contentRect;
      if (width && height) {
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
      }
    }
  });
  resizeObserver.observe(container);

  modelViewers.set(container, { renderer, scene, camera, controls, resizeObserver });
}

function renderGallery() {
  const grid = document.getElementById("gallery-grid");
  if (!grid) return;
  grid.innerHTML = "";
  const entries = GALLERY_IMAGES.map((entry) =>
    typeof entry === "string" ? { src: entry, alt: "Gallery photo" } : entry,
  );
  entries.forEach(({ src, alt }, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "gallery-item";
    button.style.setProperty("--i", Math.min(index, 16));
    button.setAttribute("aria-label", `Open photo: ${alt}`);
    const img = document.createElement("img");
    img.alt = alt;
    img.loading = index < 8 ? "eager" : "lazy";
    setImageSourceWithFallback(img, src, {
      sizes: "(max-width: 760px) 46vw, (max-width: 1100px) 31vw, 24vw",
      onHardFailure: () => button.remove(),
    });
    button.appendChild(img);
    button.addEventListener("click", () => openLightbox(entries, index));
    grid.appendChild(button);
  });
}

function initMobileNav() {
  const current = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  document.querySelectorAll(".nav-links a").forEach((link) => {
    const target = (link.getAttribute("href") || "").toLowerCase();
    if (target === current || (current === "" && target === "index.html")) {
      link.setAttribute("aria-current", "page");
    }
  });

  document.querySelectorAll(".nav").forEach((nav) => {
    const toggle = nav.querySelector(".nav-toggle");
    const links = nav.querySelector(".nav-links");
    if (!toggle || !links) return;
    nav.classList.add("nav-ready");

    const setOpen = (isOpen) => {
      nav.classList.toggle("nav-open", isOpen);
      toggle.setAttribute("aria-expanded", String(isOpen));
    };

    setOpen(false);

    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.contains("nav-open");
      setOpen(!isOpen);
    });

    links.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });

    document.addEventListener("click", (event) => {
      if (!nav.contains(event.target)) setOpen(false);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("nav-open")) {
        setOpen(false);
        toggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 820) {
        setOpen(false);
      }
    });
  });
}

// --- Material and motion -----------------------------------------------------

const finePointer = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

// One pill glides under the pointer between nav links.
function initNavIndicator() {
  const links = document.querySelector(".nav-links");
  if (!links || !finePointer()) return;
  const pill = document.createElement("span");
  pill.className = "nav-indicator";
  pill.setAttribute("aria-hidden", "true");
  links.prepend(pill);
  links.classList.add("has-indicator");

  const moveTo = (link) => {
    pill.style.setProperty("--x", `${link.offsetLeft}px`);
    pill.style.setProperty("--w", `${link.offsetWidth}px`);
  };
  links.querySelectorAll("a").forEach((link) => {
    link.addEventListener("pointerenter", () => {
      // First entry snaps into place; after that it slides.
      if (!links.classList.contains("is-hovering")) {
        pill.style.transition = "none";
        moveTo(link);
        pill.getBoundingClientRect();
        pill.style.transition = "";
      } else {
        moveTo(link);
      }
      links.classList.add("is-hovering");
    });
  });
  links.addEventListener("pointerleave", () => links.classList.remove("is-hovering"));
}

// Reading progress, drawn along the bottom of the nav pill.
function initScrollProgress() {
  const nav = document.querySelector(".nav");
  if (!nav) return;
  onScrollFrame(() => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    nav.style.setProperty("--progress", progress.toFixed(4));
  });
}

// A red rim and a soft wash follow the pointer over cards.
function initSpotlights(scope = document) {
  if (!finePointer()) return;
  scope.querySelectorAll(".tile, .work-card").forEach((card) => {
    if (card.querySelector(":scope > .spotlight")) return;
    const spot = document.createElement("span");
    spot.className = "spotlight";
    spot.setAttribute("aria-hidden", "true");
    card.appendChild(spot);
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--sx", `${event.clientX - rect.left}px`);
      card.style.setProperty("--sy", `${event.clientY - rect.top}px`);
      card.classList.add("is-lit");
    });
    card.addEventListener("pointerleave", () => card.classList.remove("is-lit"));
  });
}

// Primary buttons lean a few pixels toward the pointer.
function initMagnetic() {
  if (!finePointer() || prefersReducedMotion()) return;
  document.querySelectorAll(".hero-cta .btn, .contact-links .btn, .resume-actions .btn").forEach((btn) => {
    btn.addEventListener("pointermove", (event) => {
      const rect = btn.getBoundingClientRect();
      const dx = (event.clientX - rect.left - rect.width / 2) / rect.width;
      const dy = (event.clientY - rect.top - rect.height / 2) / rect.height;
      btn.style.setProperty("--mx", `${(dx * 8).toFixed(1)}px`);
      btn.style.setProperty("--my", `${(dy * 6).toFixed(1)}px`);
    });
    btn.addEventListener("pointerleave", () => {
      btn.style.setProperty("--mx", "0px");
      btn.style.setProperty("--my", "0px");
    });
  });
}

// "Engineering you can feel": on phones that can, a tap on a control answers
// with a short tick, the way a good physical button would.
function initHaptics() {
  if (typeof navigator.vibrate !== "function" || !window.matchMedia("(pointer: coarse)").matches) return;
  const controls = ".btn, .filter-chip, .nav-links a, .nav-toggle, .glass-turn button, .copy-btn, .bench-tab, .course-card";
  document.addEventListener("click", (event) => {
    if (event.pointerType && event.pointerType !== "touch") return;
    if (event.target.closest(controls)) navigator.vibrate(8);
  });
}

// The time where I am, in the footer.
function initClock() {
  const clocks = document.querySelectorAll("[data-clock]");
  if (!clocks.length || typeof Intl === "undefined") return;
  let format;
  try {
    format = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Chicago",
      hour: "numeric",
      minute: "2-digit",
      timeZoneName: "short",
    });
  } catch (err) {
    return;
  }
  const tick = () => {
    const text = format.format(new Date());
    clocks.forEach((clock) => {
      clock.querySelector("[data-clock-time]").textContent = text;
    });
  };
  tick();
  clocks.forEach((clock) => (clock.hidden = false));
  window.setInterval(tick, 20000);
}

function initGrain() {
  const grain = document.createElement("div");
  grain.className = "grain";
  grain.setAttribute("aria-hidden", "true");
  document.body.appendChild(grain);
}

// The photo strip drifts on its own, so it gets a pause button.
function initFilmPause() {
  const btn = document.querySelector("[data-film-pause]");
  const film = document.querySelector(".film");
  if (!btn || !film) return;
  const set = (paused) => {
    film.classList.toggle("is-paused", paused);
    btn.setAttribute("aria-pressed", String(paused));
    btn.textContent = paused ? "Play photos" : "Pause photos";
  };
  set(prefersReducedMotion());
  btn.addEventListener("click", () => set(!film.classList.contains("is-paused")));
}

function initYear() {
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
}


// Academic CV: animate the <details> sections open and shut. Without
// JavaScript they still open; with reduced motion they just snap.
function initCvPanels() {
  const panels = document.querySelectorAll(".cv-panel");
  if (!panels.length) return;

  panels.forEach((panel) => {
    const summary = panel.querySelector("summary");
    const body = panel.querySelector(".cv-panel-body");
    panel.querySelectorAll(".cv-item").forEach((item, i) => item.style.setProperty("--i", i));
    let anim = null;

    summary.addEventListener("click", (event) => {
      if (prefersReducedMotion() || !body.animate) return;
      event.preventDefault();
      if (anim) anim.cancel();
      const opening = !panel.open;
      const start = panel.open ? body.offsetHeight : 0;
      if (opening) {
        panel.classList.add("is-opening");
        panel.open = true;
      }
      const end = opening ? body.offsetHeight : 0;
      anim = body.animate({ height: [`${start}px`, `${end}px`] }, {
        duration: Math.min(520, 220 + Math.abs(end - start) * 0.25),
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      });
      if (opening) requestAnimationFrame(() => panel.classList.remove("is-opening"));
      anim.onfinish = () => {
        anim = null;
        if (!opening) panel.open = false;
      };
    });
  });

  // A link like resume.html#cv-research opens that section.
  const openFromHash = () => {
    const target = location.hash && document.querySelector(`.cv-panel#${CSS.escape(location.hash.slice(1))}`);
    if (target) {
      target.open = true;
      target.scrollIntoView({ block: "start" });
    }
  };
  openFromHash();
  window.addEventListener("hashchange", openFromHash);
}

document.addEventListener("DOMContentLoaded", () => {
  initCvPanels();
  document.querySelectorAll("img[srcset]").forEach(watchImageSharpness);
  initMobileNav();
  initYear();
  renderCourses();
  setupFilters();
  renderProjects();
  renderGallery();
  renderFilm();
  initWordReveal();
  initParallax();
  initTimeline();
  initCopyButtons();
  initHeroEntrance();
  setupRevealAnimations();
  initHaptics();
  initFilmPause();
  syncProjectFromHash();
  window.addEventListener("popstate", syncProjectFromHash);
});
