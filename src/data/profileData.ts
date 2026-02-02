// Profile data for Abdul Wahab Akbar - Used by chatbot and components

export const profileData = {
  name: "Abdul Wahab Akbar",
  tagline: "Aspiring Computer Scientist | AI & Research Enthusiast",
  birthDate: "16/06/2007",
  birthPlace: "Burewala, Pakistan",
  nationality: "Pakistani",
  location: "Lahore, Pakistan",
  
  contact: {
    phone: "+92-328-5151889",
    homePhone: "+92-302-6533977",
    email: "wahabkhan00119@gmail.com",
    whatsapp: "+92-328-5151889",
  },
  
  social: {
    linkedin: "https://www.linkedin.com/in/wahab-khan-43600b387",
    github: "https://github.com/wahabkhan000",
    codeforces: "https://codeforces.com/profile/Dr_Wahabkhan",
    stackoverflow: "https://stackoverflow.com/users/32296717/wahab-khan",
    instagram: "https://www.instagram.com/khan0.0119?igsh=MXRrZzdzY3ptcGx0NQ==",
    pinterest: "https://pin.it/1aF6r5tf5",
  },
  
  bio: `I am an aspiring computer scientist with a strong passion for artificial intelligence, intelligent systems, and sustainable computing. My academic journey has been driven by curiosity, discipline, and a desire to contribute meaningfully to the field of computer science.

Currently pursuing my education with a focus on research and innovation, I am committed to developing solutions that bridge the gap between theoretical concepts and practical applications. My research interests lie at the intersection of Computer Science, sustainable computing, and AI-driven system optimization.`,
  
  education: [
    {
      degree: "Higher Secondary School Certificate (Intermediate) – Pre-Engineering",
      institution: "Punjab College Burewala",
      location: "Burewala, Pakistan",
      period: "August 2023 – September 2025",
      subjects: "Chemistry, Mathematics, Physics",
      marks: "1103 / 1200",
      board: "Board of Intermediate and Secondary Education (BISE), Multan",
      position: "3rd Position",
    },
    {
      degree: "Secondary School Certificate (Matriculation) – Science Group",
      institution: "Government High School, Burewala",
      location: "Burewala, Pakistan",
      period: "March 2021 – July 2023",
      subjects: "Chemistry, Biology, Mathematics, Physics",
      marks: "1006 / 1100",
      board: "Board of Intermediate and Secondary Education (BISE), Multan",
      position: "3rd Position",
    },
  ],
  
  researchInterests: `I am interested in designing intelligent operating systems for energy-harvesting computing systems. My focus is on checkpointing decisions, where the system decides when to save its work under intermittent power conditions. I plan to use machine learning to predict available energy, enabling the system to make smarter decisions, improve reliability, and optimize performance. This research sits at the intersection of Computer Science, sustainable computing, and AI-driven system optimization, and aims to develop solutions that can grow from small-scale experiments to practical, battery-less computing applications.`,
  
  aspirations: {
    longTerm: "To join Ivy League universities and establish a research career at these prestigious institutions.",
    researchGoals: "Developing intelligent operating systems for energy-harvesting computing, focusing on AI-driven checkpointing decisions for battery-less computing applications.",
    interests: ["Artificial Intelligence", "Computer Science", "Intelligent Systems", "Sustainable Computing", "Machine Learning"],
  },
  
  achievements: [
    {
      title: "3rd Position - Matriculation",
      description: "Secured third position in Government High School Burewala with 1006/1100 marks",
      type: "academic",
    },
    {
      title: "3rd Position - Intermediate",
      description: "Secured third position in FSc (Pre-Engineering) from Punjab College Burewala with 1103/1200 marks",
      type: "academic",
    },
    {
      title: "Volunteer - Akhuwat Foundation",
      description: "Volunteered during Pakistan floods in 2025, providing aid and coordinating resource distribution in Lahore",
      type: "volunteer",
    },
    {
      title: "Lab Assistant",
      description: "Serving as Lab Assistant at Punjab College, supporting students and maintaining laboratory equipment",
      type: "work",
    },
    {
      title: "Novel Method for Multiplication",
      description: "Developed a new multiplication algorithm to improve computational efficiency (Currently Unpublished)",
      type: "research",
    },
  ],
  
  projects: [
    {
      title: "ARIA – AI Research Assistant",
      description: "An AI-based research assistant using prompt engineering that delivers structured academic responses with adaptive reasoning. Features a simple interface for real-time user interaction.",
      technologies: ["AI", "Prompt Engineering", "Web Development"],
      liveLink: "https://aria-research-assistant.lovable.app",
      sourceLink: null,
    },
    {
      title: "Mental Health Assistant Chatbot",
      description: "An AI-based mental health chatbot that enables interactive self-reflection through conversational assessments. Stores user responses to track progress and provides exercises to support emotional wellbeing.",
      technologies: ["AI", "Prompt Engineering", "Web Development"],
      liveLink: "https://mental-health-assistant-chatbot.lovable.app",
      sourceLink: null,
    },
  ],
  
  skills: {
    analytical: [
      "Experimental Design",
      "Critical Thinking",
      "Logical Reasoning",
      "Research & Experimentation",
      "Problem-solving with Digital Tools",
    ],
    technical: [
      "Python",
      "Java",
      "Microsoft Office Suite",
      "Microsoft Excel",
      "Microsoft PowerPoint",
    ],
    soft: [
      "Time Management & Organization",
      "Teamwork & Collaboration",
      "Communication",
      "Presentation Skills",
    ],
  },
  
  hobbies: [
    { name: "Cooking", icon: "ChefHat" },
    { name: "Programming", icon: "Code" },
    { name: "Book Reading", icon: "BookOpen" },
  ],
  
  languages: [
    { name: "Urdu", level: "Native" },
    { name: "English", level: "C1 (Advanced)" },
    { name: "Turkish", level: "A1 (Beginner)" },
  ],
  
  references: [
    {
      name: "Imran Larr",
      title: "Assistant Professor (Mathematics)",
      email: "imranlarr6655@gmail.com",
    },
    {
      name: "Mazhar Shah",
      title: "Assistant Professor (Physics)",
      email: "mazharshahbrw@gmail.com",
    },
  ],
  
  cvLink: "/Abdul_Wahab_CV.pdf",
};

export type ProfileData = typeof profileData;
