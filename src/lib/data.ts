import {
  BookOpen,
  Code,
  Lightbulb,
  Microscope,
  GraduationCap,
  Briefcase,
  FileText,
  Cpu,
} from "lucide-react";

export type ProjectItem = {
  id: string;
  title: string;
  year: string;
  description: string;
  tags: string[];
  links: {
    paper?: string;
    code?: string;
    demo?: string;
  };
};

export const PORTFOLIO_DATA = {
  personal: {
    name: "Boris Oskolkov",
    title: "Postdoctoral Associate · Industrial AI & Machine Learning",
    email: "bos@umd.edu",
    location: "College Park, MD, USA",
    bio: "Postdoctoral Associate at the Industrial AI Center, University of Maryland, with a PhD in Industrial Engineering and Management from Oklahoma State University. My research focuses on machine learning for industrial quality assessment, incremental learning, cybersecurity in smart manufacturing, and additive manufacturing process monitoring.",
    avatarUrl: `${import.meta.env.BASE_URL}images/headshot.webp`,
    socials: {
      linkedin: "https://linkedin.com/in/boris-oskolkov",
      github: "https://github.com/borisOskolkov",
      scholar: "https://scholar.google.com/citations?user=40ITeewAAAAJ",
    },
  },
  skills: [
    {
      category: "Programming",
      icon: Code,
      items: [
        "Python",
        "C/C++",
        "R",
        "MATLAB",
        "Solidity (Blockchain)",
        "SQL",
        "Assembly",
        "Embedded C/C++ (ARM Cortex-M, ESP32)",
      ],
    },
    {
      category: "Machine Learning & AI",
      icon: Lightbulb,
      items: [
        "PyTorch",
        "TensorFlow",
        "Keras",
        "Scikit-Learn",
        "CNNs & Transformers",
        "Incremental / Online Learning",
        "Domain Adaptation",
        "Knowledge Distillation",
        "KAN Networks",
      ],
    },
    {
      category: "Data Science & Analytics",
      icon: Microscope,
      items: [
        "Pandas",
        "NumPy",
        "SciPy",
        "Matplotlib",
        "Seaborn",
        "Plotly",
        "Statistical Process Control (SPC)",
        "Time-Series Analysis",
        "Process Monitoring",
      ],
    },
    {
      category: "Tools & Engineering",
      icon: BookOpen,
      items: [
        "Git",
        "Docker",
        "Linux",
        "Altium Designer (PCB)",
        "SolidWorks (CAD)",
        "LaTeX",
        "Additive Manufacturing",
        "Cybersecurity",
        "Quality Control",
        "Teaching & Curriculum Design",
      ],
    },
  ],
  projects: [
    {
      id: "proj-5",
      title:
        "Knowledge Distillation for Domain Incremental Learning in Smart Manufacturing",
      year: "2026",
      description:
        "Proposed a knowledge distillation-empowered domain incremental learning method with flexible model selection for smart manufacturing applications. Published in Journal of Manufacturing Systems, Vol. 86 (Jun. 2026).",
      tags: [
        "Knowledge Distillation",
        "Domain Incremental Learning",
        "Smart Manufacturing",
        "Journal of Manufacturing Systems",
      ],
      links: {
        paper: "https://doi.org/10.1016/j.jmsy.2026.04.011",
      },
    },
    {
      id: "proj-1",
      title:
        "KAN-enabled Incremental Learning for Additive Manufacturing Monitoring",
      year: "2025",
      description:
        "Applied Kolmogorov-Arnold Networks (KAN) within an incremental learning framework for online process monitoring of additive manufacturing. Presented at IEEE 21st International Conference on Automation Science and Engineering (CASE 2025).",
      tags: [
        "Process monitoring",
        "Knowledge Distillation",
        "Incremental learning",
        "Automation",
        "3D printing",
        "Feature extraction",
        "Real-time systems",
        "Convolutional neural networks",
      ],
      links: {
        paper: "https://doi.org/10.1109/CASE58245.2025.11164003",
      },
    },
    {
      id: "proj-2",
      title:
        "Incremental ML-Integrated Blockchain for Manufacturing Cybersecurity",
      year: "2025",
      description:
        "Developed a real-time security framework integrating self-written blockchain with incremental machine learning for cyber-enabled manufacturing systems. Published in ASME Journal of Computing and Information Science in Engineering.",
      tags: [
        "Blockchain",
        "Incremental Learning",
        "Cybersecurity",
        "Smart Manufacturing",
        "ASME",
      ],
      links: {
        paper: "https://doi.org/10.1115/1.4067736",
      },
    },
    {
      id: "proj-3",
      title:
        "Cost-Saving Diabetic Retinopathy Prediction via Incremental Learning",
      year: "2024",
      description:
        "Designed a sampling-empowered incremental learning pipeline for data-driven diabetic retinopathy prediction, reducing annotation costs. Presented at 2024 IEEE Engineering in Medicine and Biology Conference (EMBC).",
      tags: [
        "Medical Imaging",
        "Incremental Learning",
        "Healthcare AI",
        "IEEE EMBC",
      ],
      links: {
        paper: "https://doi.org/10.1109/EMBC53108.2024.10782548",
      },
    },
    {
      id: "proj-4",
      title: "Blockchain & Camouflaged Encryption for Sensor Data Protection",
      year: "2023",
      description:
        "Integrated blockchain with camouflaged encryption to protect sensor data integrity in cyber-physical manufacturing systems. Published in ASME Journal of Computing and Information Science in Engineering.",
      tags: [
        "Blockchain",
        "Encryption",
        "Cyber-Physical Systems",
        "Sensor Data",
        "ASME",
      ],
      links: {
        paper: "https://doi.org/10.1115/1.4063859",
      },
    },
    {
      id: "proj-6",
      title: "Cybersecurity in Additive Manufacturing: Systematic Review",
      year: "in review",
      description:
        "Co-authored a systematic review of data analytics for cyber-physical security in additive manufacturing, identifying key challenges and future research directions. Submitted to The International Journal of Advanced Manufacturing Technology.",
      tags: [
        "Cybersecurity",
        "Additive Manufacturing",
        "Systematic Review",
        "Data Analytics",
      ],
      links: {},
    },
  ] as ProjectItem[],
  experience: [
    {
      id: "exp-0",
      type: "work",
      role: "Postdoctoral Associate",
      institution: "Industrial AI Center, University of Maryland, College Park, MD",
      dates: "Aug 2026 – Present",
      description:
        "Conducting research in machine learning for quality assessment in industrial settings. Leading research surveys and practical studies for Industrial AI Center industry partners, and co-instructing and managing ENME 485/691 (Industrial Artificial Intelligence).",
      icon: Microscope,
    },
    {
      id: "exp-5",
      type: "education",
      role: "PhD in Industrial Engineering and Management",
      institution: "Oklahoma State University, Stillwater, OK — GPA: 4.0",
      dates: "Aug 2022 – Jul 2026",
      description:
        "Research focus: incremental machine learning, blockchain-based cybersecurity, and process monitoring in smart/additive manufacturing. First Place at MSEC Doctoral Symposium (2026), Finalist at NAMRC 54 Student Research Competition (2026), President of Student INFORMS Chapter (2025–2026), and 2nd Prize in Riata Business Plan Competition (2025).",
      icon: GraduationCap,
    },
    {
      id: "exp-1",
      type: "work",
      role: "Graduate Research Assistant",
      institution: "Oklahoma State University, Stillwater, OK",
      dates: "Aug 2022 – Jul 2026",
      description:
        "Integrated self-written blockchain with ML-based online monitoring for additive manufacturing. Designed and conducted 5+ in-situ AM experiments using scikit-learn and PyTorch, achieving 10% accuracy gains. Mapped SQL data in pipe inspection projects, reducing manual inspection time by 50%+. Set up a wireless multi-sensor data collection system.",
      icon: Microscope,
    },
    {
      id: "exp-2",
      type: "work",
      role: "Instructor & Teaching Assistant",
      institution: "Oklahoma State University, Stillwater, OK",
      dates: "Aug 2022 – May 2026",
      description:
        "Instructor of record for IEM 3503 (Engineering Economic Analysis), IEM 4103/5103 (Quality Control & Reliability Analysis), and ENGR 1412 (Introductory Engineering Computer Programming); TA for IEM 3503. Advised 100+ students per semester via office hours and email; managed Canvas LMS.",
      icon: BookOpen,
    },
    {
      id: "exp-6",
      type: "education",
      role: "MSc in Industrial Engineering and Management",
      institution: "Oklahoma State University, Stillwater, OK — GPA: 4.0",
      dates: "Aug 2022 – Dec 2025",
      description:
        "Completed alongside PhD program. Coursework and research spanning operations research, machine learning, and manufacturing systems.",
      icon: GraduationCap,
    },
    {
      id: "exp-3",
      type: "work",
      role: "Embedded Software Engineer",
      institution: "Artes Electronics Pte. Ltd., Saint-Petersburg, Russia",
      dates: "Aug 2021 – Aug 2022",
      description:
        "Developed embedded C/C++ software for 32-bit microcontrollers (ARM Cortex-M, ESP32). Revised digital circuit schematics, managed code repositories with Git, and debugged firmware using Python test scripts.",
      icon: Cpu,
    },
    {
      id: "exp-4",
      type: "work",
      role: "Lead Electrical & Mechanical Engineer",
      institution: "Zaslon JSC, Saint-Petersburg, Russia",
      dates: "Jun 2018 – Aug 2021",
      description:
        "Engineered analog/digital circuits and PCB layouts using Altium Designer. Programmed PIC microcontrollers in assembly. Led a team of three mechanical engineers developing products for extreme environments from concept to prototype, supervised production flow and quality.",
      icon: Briefcase,
    },
    {
      id: "exp-7",
      type: "education",
      role: "MSc in Instrumentation Engineering (Honors)",
      institution:
        "Saint-Petersburg State University of Aerospace Instrumentation, Russia — GPA: 4.0",
      dates: "Sept 2016 – Jun 2018",
      description:
        "Honors graduate. Research on MEMS, adhesion in micromechanical systems, and photovoltaic effects in microelectromechanical sensors. President and city government scholarship recipient.",
      icon: GraduationCap,
    },
    {
      id: "exp-8",
      type: "education",
      role: "BSc in Instrumentation Engineering (Honors)",
      institution:
        "Saint-Petersburg State University of Aerospace Instrumentation, Russia — GPA: 3.88",
      dates: "Sept 2012 – Jun 2016",
      description:
        "Honors graduate. Silver prize at XII European ISA Best Student Research (ESPC-2016). Published first research papers on MEMS and microresonators during undergraduate studies.",
      icon: GraduationCap,
    },
  ],
};

export type GalleryItem = {
  id: string;
  title: string;
  category: "project" | "presentation" | "poster";
  description?: string;
  date?: string;
  imageUrl?: string;
  link?: string;
  pdfUrl?: string;
  tags?: string[];
};

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gallery-3",
    title: "Riata Pitch & Poster Competition — 2nd Place",
    category: "presentation",
    description:
      "Led a team at OSU's Riata Center for Entrepreneurship Big City High-Tech Pitch & Poster competition (2023). Pitched MemoSpark — an AI app that guides users to strike better poses in photos using real-time body analysis. Took 2nd place and a $700 prize.",
    date: "2023",
    imageUrl: `${import.meta.env.BASE_URL}images/riata-pitch-winner.webp`,
    tags: [
      "Entrepreneurship",
      "AI App",
      "Pitch Competition",
      "2nd Place",
      "OSU Riata",
    ],
  },
  {
    id: "gallery-2",
    title: "Q-Tag Senior Design Team — 1st Place",
    category: "project",
    description:
      "Consulted the senior design team that won 1st place at OSU's College of Engineering, Architecture and Technology capstone showcase (Fall 2025). The team built Q-Tag — a wearable smart name tag with NFC, Bluetooth, and a compact microcontroller design that lets users share contact info instantly.",
    date: "April 2025",
    imageUrl: `${import.meta.env.BASE_URL}images/qtag-senior-design.webp`,
    tags: ["Senior Design", "NFC", "Wearable Tech", "OSU", "1st Place"],
  },
  {
    id: "gallery-4",
    title:
      "Riata Business Plan Competition 2025 — 2nd Place (Rising Entrepreneur)",
    category: "presentation",
    description:
      "Served as technical consultant for Inhaler Innovations at the OSU Riata Center Business Plan Competition 2025. The team won 2nd place in the Rising Entrepreneur track with a smart inhaler solution designed to improve medication adherence and patient outcomes.",
    date: "2025",
    imageUrl: `${import.meta.env.BASE_URL}images/inhaler-innovations-2025.webp`,
    tags: [
      "Business Plan",
      "MedTech",
      "Technical Consulting",
      "2nd Place",
      "OSU Riata",
    ],
  },
  {
    id: "gallery-1",
    title: "IEEE CASE 2025 — Paper Presentation",
    category: "presentation",
    description:
      "Presented research on Kolmogorov-Arnold Networks (KANs) for incremental learning in additive manufacturing process monitoring at the IEEE International Conference on Automation Science and Engineering, The Regal Biltmore, Los Angeles.",
    date: "August 19, 2025",
    imageUrl: `${import.meta.env.BASE_URL}images/ieee-case-2025.webp`,
    link: "https://doi.org/10.1109/CASE58245.2025.11164003",
    tags: [
      "KAN",
      "Incremental Learning",
      "Additive Manufacturing",
      "IEEE CASE",
    ],
  },

  // ── Poster presentations ──────────────────────────────────────────────
  // Each card opens the popup with the PDF rendered inline (iframe) plus an
  // "Open PDF" button. To add another poster, drop the PDF in public/posters/
  // and copy a block below with `${import.meta.env.BASE_URL}posters/my.pdf`.
  {
    id: "poster-msec-2026",
    title:
      "Kolmogorov-Arnold Network-Enabled Variational Autoencoder for Diagnostic Imaging-Based Defect Detection in Manufacturing",
    category: "poster",
    description:
      "Poster for ASME MSEC 2026 / NAMRC 54 (State College, PA). Replaces the fixed activation functions in a variational autoencoder's bottleneck with Kolmogorov-Arnold Networks (KANs) for unsupervised, image-based defect detection in smart manufacturing. KAN variants widen the separation between normal and anomalous reconstruction-error distributions; the MonKAN variant achieves the highest Cohen's d and AUC-ROC. With Emmanuel Yangue; advisor Dr. Chenang Liu, Oklahoma State University.",
    date: "June 2026",
    pdfUrl: `${import.meta.env.BASE_URL}posters/msec-2026-poster.pdf`,
    tags: [
      "KAN",
      "Variational Autoencoder",
      "Defect Detection",
      "Diagnostic Imaging",
      "ASME MSEC 2026",
    ],
  },
  {
    id: "poster-informs-2024",
    title:
      "Knowledge Distillation-based Incremental Learning with Integration of Transformer for Online Process Monitoring",
    category: "poster",
    description:
      "Presented at the 2024 INFORMS Annual Meeting (Seattle, WA). Combines knowledge-distillation-based incremental learning with a Transformer encoder to combat catastrophic forgetting in online process monitoring of cyber-physical and advanced-manufacturing data streams. Using the Transformer only in the pre-training phase, the approach converges faster, overfits less, reaches a higher F-score at the same epoch, and keeps computational cost stable over time. With Zhangyue Shi; advisor Dr. Chenang Liu, Oklahoma State University.",
    date: "October 2024",
    pdfUrl: `${import.meta.env.BASE_URL}posters/informs-2024-poster.pdf`,
    tags: [
      "Incremental Learning",
      "Knowledge Distillation",
      "Transformer",
      "Process Monitoring",
      "INFORMS 2024",
    ],
  },
  {
    id: "poster-embc-2024",
    title:
      "Cost-Saving Data-Driven Diabetic Retinopathy Prediction via a Sampling-Empowered Incremental Learning Approach",
    category: "poster",
    description:
      "Poster at IEEE EMBC 2024. Introduces Batch Balanced Weighted Sampling for Incremental Learning (IL-BBWS) to address class imbalance and catastrophic forgetting in EHR-based diabetic-retinopathy prediction — replaying a reversed-class-distribution sample of historical data alongside each incoming batch to cut retraining cost while sustaining accuracy. With Anastasiia Oskolkova, Tieming Liu; advisor Dr. Chenang Liu, Oklahoma State University.",
    date: "July 2024",
    pdfUrl: `${import.meta.env.BASE_URL}posters/embc-2024-poster.pdf`,
    link: "https://doi.org/10.1109/EMBC53108.2024.10782548",
    tags: [
      "Incremental Learning",
      "Healthcare AI",
      "Diabetic Retinopathy",
      "EHR",
      "IEEE EMBC 2024",
    ],
  },
  {
    id: "poster-msec-2023",
    title: "Securing Manufacturing Data by Integration of Blockchain and Online ML",
    category: "poster",
    description:
      "Poster presented at ASME MSEC 2023 (International Manufacturing Science and Engineering Conference, paper MSEC2023-112866). Proposes a proof-of-concept that pairs blockchain with an online machine-learning classifier to secure and validate manufacturing data streams in real time — detecting tampering (deletion, alteration, replacement) while improving validation rate from 0.858 (offline) to 0.986 (online). Advisor: Dr. Chenang Liu, Oklahoma State University.",
    date: "June 2023",
    pdfUrl: `${import.meta.env.BASE_URL}posters/msec-2023-poster.pdf`,
    tags: [
      "Blockchain",
      "Online ML",
      "Manufacturing Security",
      "Cyber-Physical Systems",
      "ASME MSEC 2023",
    ],
  },
];
