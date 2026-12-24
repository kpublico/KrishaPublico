/**
 * Central Portfolio Data Configuration for Krisha Arellano Publico (KAP.)
 * ----------------------------------------------------------------------
 * Update your personal links, contact details, profile photo, project
 * screenshots, demo videos, and certificate images right here.
 */

export const siteConfig = {
  brand: {
    monogram: 'KAP',
    fullName: 'Krisha Arellano Publico',
    shortTitle: 'PROGRAMMER | EDUCATOR | IT PROFESSIONAL',
    subBrandTagline: 'Programmer. Educator. Innovator.',
    personalTagline: 'Technology with Purpose. Innovation with Impact.',
    heroQuote: 'Technology with Purpose. Innovation with Impact.',
    heroIntro:
      'An IT professional, software developer, Part-Time Faculty Member at Cagayan State University – Aparri, researcher, and Master of Science in Information Technology student dedicated to building purposeful systems that support communities and enhance learning.',
    // Place your actual portrait at: public/images/profile.jpg
    // Then update profileImage below to '/images/profile.jpg'
    profileImage: './images/profile.jpg',
    // Downloadable CV placed at: public/Krisha-Arellano-Publico-CV.pdf
    cvPath: './Krisha-Arellano-Publico-CV.pdf',
    cvDownloadName: 'Krisha-Arellano-Publico-CV.pdf',
    location: 'Camalaniugan, Cagayan',
    affiliation: 'Cagayan State University – Aparri',
  },

  navLinks: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'education', label: 'Education' },
    { id: 'experience', label: 'Experience' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'masters-activities', label: "Master's Activities" },
    { id: 'achievements', label: 'Achievements' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'contact', label: 'Contact' },
  ],

  /**
   * Contact & Social Profiles
   */
  contact: {
    emailPlaceholder: 'publicokrisha5@gmail.com',
    isEmailPlaceholder: false,
    // Optional: Set your Formspree or Web3Forms endpoint here (or via VITE_CONTACT_ENDPOINT in .env)
    // Example Formspree: 'https://formspree.io/f/yourFormId'
    formEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT || '',
    socials: [
      {
        id: 'email',
        label: 'Email',
        handle: 'publicokrisha5@gmail.com',
        href: 'mailto:publicokrisha5@gmail.com',
        isPlaceholder: false,
      },
      {
        id: 'facebook',
        label: 'Facebook',
        handle: 'Krisha Arellano Publico',
        href: 'https://www.facebook.com/share/1GS26KpHbJ/',
        isPlaceholder: false,
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        handle: 'Krisha Publico',
        href: 'https://www.linkedin.com/in/krisha-publico-8b9298458',
        isPlaceholder: false,
      },
      {
        id: 'github',
        label: 'GitHub',
        handle: 'kpublico',
        href: 'https://github.com/kpublico',
        isPlaceholder: false,
      },
      {
        id: 'instagram',
        label: 'Instagram',
        handle: '@krshqtie',
        href: 'https://www.instagram.com/krshqtie?dmpr=NHdxaG15MThibHpo',
        isPlaceholder: false,
      },
    ],
  },

  about: {
    paragraphs: [
      'I am Krisha Arellano Publico, a graduate of Bachelor of Science in Information Technology, major in Programming, from Cagayan State University – Aparri. I currently serve as a Part-Time Faculty Member at the College of Information and Computing Sciences while pursuing a Master of Science in Information Technology.',
      'I am passionate about programming, software development, database management, research, and educational technology. I enjoy building practical digital solutions that address real-world challenges and contribute to meaningful innovation.',
    ],
    highlights: [
      {
        id: 'education',
        eyebrow: 'Educational Background',
        title: 'BSIT Programming & MSIT Studies',
        description:
          'Graduated Magna Cum Laude and Batch Valedictorian with a Bachelor of Science in Information Technology, major in Programming, from Cagayan State University – Aparri. Currently advancing my expertise through a Master of Science in Information Technology.',
      },
      {
        id: 'professional',
        eyebrow: 'Professional Background',
        title: 'IT Educator & Developer',
        description:
          'Serving as a Part-Time Faculty Member at the College of Information and Computing Sciences while designing full-stack web and mobile platforms for real-world community needs.',
      },
      {
        id: 'interests',
        eyebrow: 'Technical Interests',
        title: 'Software, Data & Applied Research',
        description:
          'Focused on full-stack software engineering, database architecture, educational technology, agri-tech platforms, geospatial monitoring systems, and computing research.',
      },
      {
        id: 'personal',
        eyebrow: 'Personal Philosophy',
        title: 'Purpose-Driven Digital Innovation',
        description:
          'Guided by academic excellence, student leadership, and empathy for end users—bridging clean engineering practices with practical, sustainable solutions.',
      },
    ],
  },

  personalInfo: {
    birthDateISO: '2003-10-05',
    dateOfBirth: 'October 5, 2003',
    gender: 'Female',
    contactNumber: '09756222604',
  },

  education: [
    {
      id: 'msit',
      degree: 'Master of Science in Information Technology (MSIT)',
      status: 'Currently Pursuing',
      institution: 'Graduate Studies in Information Technology',
      period: 'Present',
      isCurrent: true,
      summary:
        'Advancing mastery in enterprise software architecture, data management, applied computing research, and emerging educational and civic technologies.',
      highlights: [
        'Graduate Research & Technical Innovation',
        'Advanced Information Systems & Computing',
      ],
    },
    {
      id: 'bsit',
      degree: 'Bachelor of Science in Information Technology, major in Programming',
      status: 'Graduated May 2026',
      institution: 'Cagayan State University – Aparri',
      period: 'May 2026',
      isCurrent: false,
      summary:
        'Completed comprehensive undergraduate training in software engineering, database systems, mobile and web application development, and academic research.',
      highlights: [
        'Magna Cum Laude Graduate',
        'Batch Valedictorian',
        'Best Research Paper – CSU IT Uniwide',
      ],
    },
    {
      id: 'shs',
      degree: 'Senior High School – STEM Strand',
      status: 'Graduated July 2022',
      institution: 'Camalaniugan National High School – Dugo, Camalaniugan, Cagayan',
      period: 'July 2022',
      isCurrent: false,
      summary:
        'Completed the Science, Technology, Engineering, and Mathematics (STEM) strand with top academic and leadership distinctions.',
      highlights: [
        'With Highest Honors',
        'Batch Valedictorian',
        'Academic Excellence Award',
        'Leadership Excellence Award',
      ],
    },
    {
      id: 'jhs',
      degree: 'High School – Science Class',
      status: 'Graduated March 2020',
      institution: 'Camalaniugan National High School – Dugo, Camalaniugan, Cagayan',
      period: 'March 2020',
      isCurrent: false,
      summary:
        'Completed the Junior High School Science Class program with consistent academic honors.',
      highlights: [
        'With High Honors',
        'Consistent Honor Student',
      ],
    },
    {
      id: 'elementary',
      degree: 'Elementary',
      status: 'Graduated April 2016',
      institution: 'Catotoran Elementary School – Catotoran, Camalaniugan, Cagayan',
      period: 'April 2016',
      isCurrent: false,
      summary:
        'Completed primary education with academic and student leadership recognitions.',
      highlights: [
        'Salutatorian',
        'Leadership Award',
        'Member of the Supreme Pupil Government',
      ],
    },
  ],

  experience: [
    {
      id: 'faculty',
      role: 'Part-Time Faculty Member',
      organization: 'College of Information and Computing Sciences',
      institution: 'Cagayan State University – Aparri',
      badge: 'Academic & Teaching',
      period: 'Current Role',
      responsibilities: [
        'Teaching Information Technology subjects.',
        'Preparing instructional materials and presentations.',
        'Guiding students in programming and technical activities.',
        'Facilitating learning and practical exercises.',
      ],
    },
    {
      id: 'leadership',
      role: 'Student Leadership Experience',
      organization: 'College Student Council',
      institution: 'Cagayan State University – Aparri',
      badge: 'Governance & Service',
      period: 'AY 2025–2026 & Prior Terms',
      responsibilities: [
        'College Student Council President, Academic Year 2025–2026.',
        'Former College Student Council Governor.',
        'Student organization leadership and event coordination.',
      ],
    },
  ],

  skillCategories: [
    {
      id: 'programming',
      title: 'Programming',
      subtitle: 'Core languages for web, desktop, and mobile systems',
      icon: 'Code2',
      skills: ['Java', 'C#', 'PHP', 'JavaScript', 'HTML', 'CSS'],
    },
    {
      id: 'database',
      title: 'Database',
      subtitle: 'Structured relational and real-time cloud data stores',
      icon: 'Database',
      skills: ['MySQL', 'Firebase'],
    },
    {
      id: 'development',
      title: 'Development',
      subtitle: 'Frameworks and cross-platform application engineering',
      icon: 'Layers',
      skills: [
        'Laravel',
        'Flutter',
        'Responsive Web Development',
        'Mobile Application Development',
      ],
    },
    {
      id: 'other',
      title: 'Other Skills',
      subtitle: 'Design thinking, systems analysis, research & pedagogy',
      icon: 'Compass',
      skills: [
        'UI/UX Design',
        'Database Management',
        'System Analysis and Design',
        'Research and Technical Documentation',
        'Teaching and Presentation',
      ],
    },
  ],

  projects: [
    {
      id: 'mannalonapp',
      code: 'PROJECT 01',
      name: 'MannalonApp',
      fullTitle:
        'Mainstreaming Applications for Next-generation Navigation in Agriculture and Livelihoods, Optimizing with New Agri-tech Practices and Platforms',
      category: 'Agri-Tech Web Platform',
      shortDescription:
        'A web-based mobile-responsive agricultural platform designed to support rice farmers in Aparri, Cagayan through digital farm management, agricultural information, market price monitoring, weather information, and AI-assisted agricultural inquiries.',
      impactContext: 'Built to empower local rice farming communities in Aparri, Cagayan.',
      technologies: ['Laravel', 'PHP', 'MySQL', 'JavaScript', 'HTML', 'CSS'],
      coverImage: './images/projects/mannalonapp-preview.jpg',
      coverCaption: 'Concept UI Preview — Replace with actual MannalonApp screenshots in public/images/projects/',
      features: [
        'Digital farm management workflows tailored for rice production cycles',
        'Curated agricultural knowledge hub and modern farming best practices',
        'Market price monitoring for informed harvest and selling decisions',
        'Localized weather information for proactive field planning',
        'AI-assisted agricultural inquiry module for farmer guidance',
        'Mobile-responsive web architecture accessible on smartphones and desktops',
      ],
      screenshotSlots: [
        {
          id: 'm-1',
          title: 'Dashboard & Farm Overview',
          caption: 'Add actual screenshot: public/images/projects/mannalonapp-dashboard.png',
          image: './images/projects/mannalonapp-preview.jpg',
          isPreviewArt: true,
        },
        {
          id: 'm-2',
          title: 'Market Price & Weather Monitoring',
          caption: 'Placeholder for live market price tracker & Aparri weather view',
          image: null,
        },
        {
          id: 'm-3',
          title: 'AI Agricultural Assistant Interface',
          caption: 'Placeholder for AI-assisted farmer inquiry conversation screen',
          image: null,
        },
      ],
      demoVideo: {
        available: false,
        embedUrl: '', // Paste YouTube embed URL or local MP4 path when ready
        placeholderNote:
          'Demonstration video placeholder — Add a YouTube/Vimeo embed URL or local MP4 walkthrough in src/data/portfolioData.js.',
      },
    },
    {
      id: 'treesure',
      code: 'PROJECT 02',
      name: 'TreeSure',
      fullTitle: 'TreeSure – Tree Inventory, Monitoring, and Management System',
      category: 'Environmental Mobile System',
      shortDescription:
        'A digital system designed to improve tree inventory, monitoring, mapping, identification, and sustainable resource management through digital technology.',
      impactContext:
        'Designed for structured ecological tracking and sustainable urban/environmental tree stewardship.',
      technologies: ['Flutter', 'Firebase', 'Dart'],
      coverImage: './images/projects/treesure-preview.jpg',
      coverCaption: 'Concept UI Preview — Replace with actual TreeSure screenshots in public/images/projects/',
      features: [
        'Structured digital tree inventory logging and catalog management',
        'Geospatial tree mapping and location pinning for field tracking',
        'Tree species identification and health monitoring records',
        'Real-time cloud synchronization backed by Firebase',
        'Cross-platform mobile experience built cleanly with Flutter & Dart',
        'Supports data-driven sustainable resource management initiatives',
      ],
      screenshotSlots: [
        {
          id: 't-1',
          title: 'Mobile App Map & Species Card',
          caption: 'Add actual screenshot: public/images/projects/treesure-map.png',
          image: './images/projects/treesure-preview.jpg',
          isPreviewArt: true,
        },
        {
          id: 't-2',
          title: 'Tree Inventory & Health Logs',
          caption: 'Placeholder for tree cataloging and condition tracking screens',
          image: null,
        },
        {
          id: 't-3',
          title: 'Identification & Field Monitoring View',
          caption: 'Placeholder for field scanning and sustainable resource reports',
          image: null,
        },
      ],
      demoVideo: {
        available: false,
        embedUrl: '', // Paste YouTube embed URL or local MP4 path when ready
        placeholderNote:
          'Demonstration video placeholder — Add a YouTube/Vimeo embed URL or local MP4 walkthrough in src/data/portfolioData.js.',
      },
    },
  ],

  achievements: [
    {
      id: 'magna',
      title: 'Magna Cum Laude Graduate',
      category: 'Academic Distinction',
      detail: 'Bachelor of Science in Information Technology, major in Programming — CSU Aparri',
      icon: 'GraduationCap',
      featured: true,
    },
    {
      id: 'valedictorian',
      title: 'Batch Valedictorian',
      category: 'Highest Academic Honor',
      detail: 'Top academic standing of the graduating class (May 2026)',
      icon: 'Trophy',
      featured: true,
    },
    {
      id: 'cse',
      title: 'Civil Service Examination – Professional Level',
      category: 'National Eligibility',
      detail: 'Passed the Philippine Civil Service Professional Level Examination',
      icon: 'ShieldCheck',
      featured: false,
    },
    {
      id: 'tosp',
      title: 'Ten Outstanding Students of the Philippines – Region 2',
      category: 'Regional Honor',
      detail: 'Recognized for academic excellence, leadership, and social responsibility',
      icon: 'Star',
      featured: true,
    },
    {
      id: 'leader',
      title: 'Most Outstanding Campus Student Leader',
      category: 'Leadership Award',
      detail: 'Honored for exemplary student governance and service at CSU – Aparri',
      icon: 'Award',
      featured: false,
    },
    {
      id: 'research',
      title: 'Best Research Paper – CSU IT Uniwide',
      category: 'Research Excellence',
      detail: 'Awarded top university-wide Information Technology research paper',
      icon: 'FileText',
      featured: false,
    },
    {
      id: 'poster',
      title: 'Best Poster Champion – IT Research Colloquium 2025',
      category: 'Research Presentation',
      detail: 'Champion recognition for visual research communication and impact',
      icon: 'Medal',
      featured: false,
    },
    {
      id: 'pitching',
      title: 'First Runner-Up – Best Innovative Pitching',
      category: 'Innovation Competition',
      detail: 'Recognized for compelling technology solution design and pitch delivery',
      icon: 'Sparkles',
      featured: false,
    },
  ],

  certifications: [
    {
      id: 'bsit-diploma',
      title: 'Diploma – Bachelor of Science in Information Technology',
      category: 'Educational Background',
      issuer: 'Cagayan State University – Aparri',
      date: 'May 29, 2026',
      year: 2026,
      description:
        'Official university diploma conferring the degree Bachelor of Science in Information Technology, major in Programming.',
      image: './images/certificates/bsit-diploma-2026.jpg',
    },
    {
      id: 'csc-professional',
      title: 'Civil Service Eligibility – Career Service (Professional)',
      category: 'Professional Certifications',
      issuer: 'Civil Service Commission – Regional Office II',
      date: 'February 12, 2026',
      year: 2026,
      description:
        'Granted Civil Service Eligibility for passing the Career Service (Professional) Examination conducted in Tuguegarao City on March 2, 2025 with a rating of 81.38%.',
      image: './images/certificates/csc-professional-2026.jpg',
    },
    {
      id: 'csc-pd907',
      title: 'Honor Graduate Eligibility (PD 907)',
      category: 'Professional Certifications',
      issuer: 'Civil Service Commission – Regional Office II',
      date: 'May 13, 2026',
      year: 2026,
      description:
        'Certificate of Eligibility pursuant to Presidential Decree No. 907, recognizing graduation with honors and qualifying for government service.',
      image: './images/certificates/csc-pd907-honor-graduate-2026.jpg',
    },
    {
      id: 'magna-cum-laude',
      title: 'Magna Cum Laude Certificate of Recognition',
      category: 'Awards & Recognitions',
      issuer: 'Cagayan State University – Aparri',
      date: 'May 13, 2026',
      year: 2026,
      description:
        'Awarded for exemplary academic performance in graduating as Magna Cum Laude in Bachelor of Science in Information Technology for SY 2025–2026.',
      image: './images/certificates/magna-cum-laude-2026.jpg',
    },
    {
      id: 'best-research-paper',
      title: 'Best Research Paper – Capstone Project Presentation',
      category: 'Awards & Recognitions',
      issuer: 'CSU Gonzaga – Uni-wide ICT Competition 2026',
      date: 'March 18, 2026',
      year: 2026,
      description:
        'Recognized for having the Best Research Paper in the Capstone Project Presentation during the Uni-wide ICT Competition 2026.',
      image: './images/certificates/best-research-paper-2026.jpg',
    },
    {
      id: 'capstone-1st-runner-up',
      title: '1st Runner-Up – Capstone Project Presentation',
      category: 'Awards & Recognitions',
      issuer: 'CSU Gonzaga – Uni-wide ICT Skills Competition 2026',
      date: 'March 18, 2026',
      year: 2026,
      description:
        'Awarded 1st Runner-Up in the Capstone Project Presentation during the Uni-wide ICT Skills Competition 2026.',
      image: './images/certificates/capstone-1st-runner-up-2026.jpg',
    },
    {
      id: 'special-citation-research',
      title: 'Special Citation in Research Award – TreeSure',
      category: 'Awards & Recognitions',
      issuer: 'CICS, Cagayan State University – Aparri',
      date: 'May 13, 2026',
      year: 2026,
      description:
        'Recognized during Panagyaman 2026 for Best Paper, 2nd Best Presenter, Regional Finalist (DICT Pitch Competition), and Official Exhibitor (TechFrontiers Research Exhibit).',
      image: './images/certificates/special-citation-research-2026.jpg',
    },
    {
      id: 'best-poster-champion',
      title: 'Champion – Best Poster Presentation',
      category: 'Awards & Recognitions',
      issuer: 'CSU Aparri – 2025 IT Research Colloquium 1.0',
      date: 'December 15, 2025',
      year: 2025,
      description:
        'Awarded Champion in Best Poster Presentation during the 2025 IT Research Colloquium 1.0 for research competence and innovation.',
      image: './images/certificates/best-poster-champion-2025.jpg',
    },
    {
      id: 'best-innovative-pitching',
      title: '1st Runner-Up – Best Innovative Pitching',
      category: 'Awards & Recognitions',
      issuer: 'CSU Aparri – 2025 IT Research Colloquium 1.0',
      date: 'December 15, 2025',
      year: 2025,
      description:
        'Recognized as 1st Runner-Up in Best Innovative Pitching during the 2025 IT Research Colloquium 1.0.',
      image: './images/certificates/best-innovative-pitching-2025.jpg',
    },
    {
      id: 'outstanding-student-leader',
      title: '1st Runner-Up – Most Outstanding Student Leaders',
      category: 'Awards & Recognitions',
      issuer: 'CSU Office of Student Development & Welfare',
      date: 'April 29, 2026',
      year: 2026,
      description:
        'Adjudged 1st Runner-Up during the University-wide Search for Most Outstanding Student Leaders for AY 2025–2026 at the 43rd Annual Student Congress.',
      image: './images/certificates/outstanding-student-leader-2026.jpg',
    },
    {
      id: 'leadership-csc-president',
      title: 'Leadership Award – Campus Student Council President',
      category: 'Leadership & Activities',
      issuer: 'CSU Office of Student Development & Welfare',
      date: 'April 29, 2026',
      year: 2026,
      description:
        'Honored for dedicated service and exemplary leadership as Aparri Campus Student Council President for Academic Year 2025–2026.',
      image: './images/certificates/leadership-csc-president-2026.jpg',
    },
    {
      id: 'utm-csu-malaysia-exchange',
      title: 'Internationalization Service Award – Malaysia Exchange',
      category: 'Leadership & Activities',
      issuer: 'Cagayan State University – Aparri',
      date: 'May 13, 2026',
      year: 2025,
      description:
        'Recognized for active participation in the UTM–CSU Engagement and Cultural Exchange Program at Universiti Teknologi Malaysia, Johor Bahru (Feb 22 – Mar 1, 2025).',
      image: './images/certificates/utm-csu-malaysia-exchange-2025.jpg',
    },
    {
      id: 'treesure-panagyaman',
      title: 'TreeSure Recognition – Programming Track',
      category: 'Research & Projects',
      issuer: 'CICS, Cagayan State University – Aparri',
      date: 'May 13, 2026',
      year: 2026,
      description:
        'Presented during Panagyaman 2026 for outstanding technical innovation on TreeSure: A Mobile-Based Platform for Tree Inventory, Tagging, Mapping, and Sustainable Harvesting.',
      image: './images/certificates/treesure-panagyaman-2026.jpg',
    },
    {
      id: 'dict-startup-challenge',
      title: 'Philippine Startup Challenge X – Team TreeSure',
      category: 'Research & Projects',
      issuer: 'DICT Regional Office II',
      date: 'November 7, 2025',
      year: 2025,
      description:
        'Certificate of Participation for pitching ICT-driven solutions at the Philippine Startup Challenge X – Regional Pitching Competition in Tuguegarao City.',
      image: './images/certificates/dict-startup-challenge-x-2025.jpg',
    },
    {
      id: 'iact4smartcity-ideatech',
      title: 'i-ACT4SmartCity × IDEATECH Challenge 2024',
      category: 'Seminars & Conferences',
      issuer: 'Smart City TBI & PSITE Region 02',
      date: 'October 16, 2024',
      year: 2024,
      description:
        'Certificate of Participation for attending the Industry–Academe Congress on Technologies for Smart City (i-ACT4SmartCity) × IDEATECH Challenge 2024 in Cauayan City, Isabela.',
      image: './images/certificates/iact4smartcity-ideatech-2024.jpg',
    },
    {
      id: 'ai-ready-asean-completion',
      title: 'AI Ready ASEAN – 12-Hour AI Learning Modules',
      category: 'Professional Certifications',
      issuer: 'ASEAN Foundation (with Google.org)',
      date: 'March 4, 2026',
      year: 2026,
      description:
        'Certificate of Completion for finishing all chapters of the 12-hour AI learning modules on AIClassASEAN.org, building future-ready skills in artificial intelligence.',
      image: './images/certificates/ai-ready-asean-completion-2026.jpg',
    },
    {
      id: 'ai-ready-asean-hour-of-code',
      title: 'AI Ready ASEAN – Hour of Code Session',
      category: 'Professional Certifications',
      issuer: 'ASEAN Foundation & SmartCT (with Google.org)',
      date: 'December 6, 2025',
      year: 2025,
      description:
        'Certificate of Participation for completing the Hour of Code session under the AI Ready ASEAN Implementation in the Philippines.',
      image: './images/certificates/ai-ready-asean-hour-of-code-2025.jpg',
    },
    {
      id: 'regional-ite-convention-2025',
      title: 'Regional ITE Convention 2025',
      category: 'Seminars & Conferences',
      issuer: 'St. Paul University Philippines – SITE',
      date: 'March 28, 2025',
      year: 2025,
      description:
        'Certificate of Participation for the Regional ITE Convention 2025 themed "Innovate, Transform, Sustain: Shaping a Smarter World" held on March 26–28, 2025 in Tuguegarao City.',
      image: './images/certificates/regional-ite-convention-2025.jpg',
    },
    {
      id: 'futures-thinking-conference-2023',
      title: '3rd International Conference on Futures Thinking',
      category: 'Seminars & Conferences',
      issuer: 'CSU, UTM, UiTM, UNITAR & UMSU',
      date: 'December 22, 2023',
      year: 2023,
      description:
        'Certificate of Participation for attending the 3rd International Conference on Futures Thinking Towards Sustainable Development Goals held at Cagayan State University, Tuguegarao City.',
      image: './images/certificates/futures-thinking-conference-2023.jpg',
    },
  ],
};
