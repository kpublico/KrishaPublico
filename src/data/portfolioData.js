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
    location: 'Aparri, Cagayan, Philippines',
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
    birthplace: 'Aparri, Cagayan',
    gender: 'Female',
    civilStatus: 'Single',
    height: '5 feet 7 inches',
    weight: '55 kg',
    citizenship: 'Filipino',
    religion: 'Roman Catholic',
    fatherName: 'Robert M. Publico',
    motherName: 'Elizabeth A. Publico',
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
      id: 'cse-cert',
      title: 'Civil Service Professional Eligibility',
      category: 'Government Eligibility',
      issuer: 'Civil Service Commission',
      description:
        'Official Career Service Professional Eligibility qualifying for first- and second-level positions in government service.',
      image: null, // Place image at: public/images/certificates/cse-eligibility.jpg
      placeholderHint: 'public/images/certificates/cse-eligibility.jpg',
    },
    {
      id: 'malaysia-exchange',
      title: 'Malaysia International Cultural Exchange Program',
      category: 'International Exposure',
      issuer: 'International Academic & Cultural Exchange',
      description:
        'Participated in cross-cultural academic dialogue, international collaboration, and global leadership immersion in Malaysia.',
      image: null, // Place image at: public/images/certificates/malaysia-exchange.jpg
      placeholderHint: 'public/images/certificates/malaysia-exchange.jpg',
    },
    {
      id: 'prof-dev',
      title: 'Academic and Professional Development Activities',
      category: 'Faculty & Technical Growth',
      issuer: 'Higher Education & IT Training Programs',
      description:
        'Continuous participation in seminars, instructional workshops, software engineering trainings, and pedagogical enhancement initiatives.',
      image: null, // Place image at: public/images/certificates/professional-development.jpg
      placeholderHint: 'public/images/certificates/professional-development.jpg',
    },
    {
      id: 'research-conferences',
      title: 'Research Conferences and Technology-Related Events',
      category: 'Research & Innovation',
      issuer: 'IT Research Colloquia & Tech Symposia',
      description:
        'Active engagement and paper/poster presentation in computing research conferences, innovation pitching forums, and technology summits.',
      image: null, // Place image at: public/images/certificates/research-conferences.jpg
      placeholderHint: 'public/images/certificates/research-conferences.jpg',
    },
  ],
};
