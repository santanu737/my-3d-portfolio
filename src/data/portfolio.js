export const personalInfo = {
  name: "Santanu Mondal",
  role: "CSE Undergrad (AI & ML) · Machine Learning & Deep Learning Explorer",
  heroSubtitle: "CSE Undergraduate · AI & Machine Learning",
  tagline: "Aspiring machine learning engineer focused on practical, real-world solutions.",
  heroCTA: "View Projects",
  heroSecondary: "Get in Touch",
  resumeLabel: "Download Resume",
  resumePath: "/resume.pdf",
  profilePhotoPath: "/profile.png",
  profilePhotoAlt: "Santanu Mondal",
  footerNote: "© 2026 Santanu Mondal · AI/ML student building thoughtful digital experiences.",
  location: "Kolkata, West Bengal, India",
  email: "santanu7299@gmail.com",
  about: "Passionate B.Tech student with a strong interest in Artificial Intelligence, Machine Learning, and emerging technologies. Enjoys exploring how technology can solve real-world problems — from weather prediction models to data analysis and intelligent systems.\n\nCurrently building machine learning projects and strengthening skills in data structures, algorithms, and problem-solving. Goal-driven learner open to internships, collaborations, and learning opportunities.",
  availability: "Open to opportunities",
  github: "https://github.com/santanu737",
  linkedin: "https://linkedin.com/in/santanu-mondal-823401353",
}

export const navItems = [
  { label: "About", href: "#about", description: "Who I am and what I'm building" },
  { label: "Skills", href: "#skills", description: "Languages, tools, and technologies I work with" },
  { label: "Certifications", href: "#certifications", description: "Credentials and focused learning milestones" },
  { label: "Projects", href: "#projects", description: "Things I've built and shipped" },
  { label: "Experience", href: "#experience", description: "Where I've worked and studied" },
  { label: "Contact", href: "#contact", description: "Let's get in touch" },
]

export const skills = [
  {
    category: "Languages & Core",
    items: ["C", "C++", "Python", "Data Structures & Algorithms"],
  },
  {
    category: "AI / ML / Data",
    items: ["Machine Learning", "Deep Learning", "NLP", "Agentic AI & LLMs", "Data Analysis", "scikit-learn"],
  },
  {
    category: "Tools & Platforms",
    items: ["Relay (Workflow Automation)", "Cisco Packet Tracer", "HTML5 / CSS3", "Netlify"],
  },
]

export const certificationsHeading = "Featured Certifications"

export const certifications = [
  {
    id: "oracle-agentic-ai",
    title: "Oracle Certified Foundations Associate - Agentic AI",
    issuer: "Oracle University",
    issued: "August 2026",
    credentialId: "331087760AAI26OFA",
  },
  {
    id: "gen-ai-tools-gold",
    title: "Gen AI Tools - Gold Category",
    issuer: "FutureSkills Prime / NASSCOM IT-ITeS SSC",
    issued: "August 2026",
    detail: "Assessment score: 93%",
    credentialId: "FSP/2026/8/10365589",
  },
  {
    id: "aws-ml-ai-foundations",
    title: "Fundamentals of Machine Learning and Artificial Intelligence",
    issuer: "AWS Training & Certification",
    issued: "August 23, 2026",
  },
  {
    id: "reliance-ml-engineer",
    title: "AI-Machine Learning Engineer Foundation Course",
    issuer: "Reliance Foundation",
    issued: "September 2026",
    credentialId: "RFSA000617264",
  },
  {
    id: "kaggle-ai-ethics",
    title: "Intro to AI Ethics",
    issuer: "Kaggle",
    issued: "September 2026",
  },
  {
    id: "cisco-packet-tracer",
    title: "Getting Started with Cisco Packet Tracer",
    issuer: "Cisco Networking Academy",
    issued: "August 2026",
    credentialId: "0ced44d6-2837-4e36-acf2-500193038c2d",
  },
  {
    id: "sql-relational-databases",
    title: "SQL and Relational Databases 101",
    issuer: "Cognitive Class / IBM Developer Skills Network",
    issued: "September 2026",
    credentialId: "e40f45ed9ae5403b91289197116e8713",
  },
  {
    id: "aws-solutions-architect-practice",
    title: "AWS Certified Solutions Architect - Associate Official Practice Exam",
    issuer: "Amazon Web Services",
    issued: "September 2026",
    detail: "Official practice exam completion certificate",
  },
]

export const projects = [
  {
    id: "ai-email-agent",
    title: "AI Agent for Email Reply Automation",
    description:
      "Built an AI-powered email automation system using Relay to classify incoming emails, summarize the message context, and generate a context-aware reply draft. The workflow sends the draft for human review before it is used, helping keep the sender in control of the final response. The demonstrated flow connects an incoming Gmail message to Relay, shows the review-required step, and produces a polished reply that can be returned to the email thread.",
    highlights: [
      "Classifies incoming Gmail messages with an AI-powered workflow.",
      "Summarizes message context before drafting a response.",
      "Generates context-aware reply drafts with LLMs.",
      "Includes a human review step before the reply is used.",
    ],
    tags: ["Relay", "LLMs", "NLP", "Gmail API"],
    year: "2026",
    featured: true,
    link: null,
    github: null,
    screenshots: [
      {
        src: "/images/projects/email-reply-review.png",
        alt: "Relay review screen showing an AI-generated email reply draft",
      },
      {
        src: "/images/projects/email-reply-gmail.png",
        alt: "Gmail thread showing the generated email reply",
      },
    ],
  },
  {
    id: "birthday-wish-maker",
    title: "Birthday Wish Maker — Create & Share Wishes Online",
    description:
      "Developed and deployed a web app for creating and sharing customized birthday wishes/posters with instant shareable links. The experience makes it simple to personalize a wish and share it online. Responsive design, live in production on Netlify.",
    highlights: [
      "Creates customized birthday wishes and posters.",
      "Generates instant shareable links for completed wishes.",
      "Built with responsive HTML and CSS for different screen sizes.",
      "Deployed and available on Netlify.",
    ],
    tags: ["HTML5", "CSS3", "Netlify"],
    year: "2026",
    featured: true,
    link: "https://birthday-wishmaker.netlify.app",
    github: "https://github.com/santanu737/birthday-wish-website",
  },
  {
    id: "house-price-prediction",
    title: "House Price Prediction Model",
    description:
      "Built a regression-based machine learning model to predict house prices from property and location features. The project follows a structured pipeline from preparing the data to producing model-based price predictions. Handled data cleaning, feature engineering, and preprocessing before training and evaluating with scikit-learn.",
    highlights: [
      "Uses regression to predict house prices.",
      "Works with property and location features.",
      "Includes data cleaning and feature engineering.",
      "Uses preprocessing and model evaluation with scikit-learn.",
    ],
    tags: ["Python", "scikit-learn", "Regression", "Data Preprocessing"],
    year: "2026",
    featured: false,
    link: null,
    github: null,
  },
  {
    id: "electricity-forecasting",
    title: "University Campus Electricity Consumption Forecasting",
    description:
      "Developed a regression-based forecasting model to predict future electricity consumption trends for a university campus. Applied data preprocessing and feature analysis on time-series consumption data.",
    highlights: [
      "Forecasts future electricity consumption trends.",
      "Focused on university campus consumption data.",
      "Applies preprocessing to time-series data.",
      "Uses feature analysis to support the forecasting workflow.",
    ],
    tags: ["Python", "scikit-learn", "Regression", "Time-Series Data"],
    year: "2026",
    featured: false,
    link: null,
    github: "https://github.com/santanu737/smart-energy-analytics",
  },
]

export const experience = [
  {
    id: "inamigos-internship",
    type: "work",
    title: "AI & Machine Learning Intern",
    company: "InAmigos Foundation (via Internshala)",
    period: "Sep 2026 – Present",
    location: "Remote",
    description: "Selected for the AI & Machine Learning internship through Internshala's selection process. Remote.",
  },
  {
    id: "codsoft-internship",
    type: "work",
    title: "Machine Learning Intern",
    company: "CodSoft Internships",
    period: "Aug 2026 – Sep 2026",
    location: "Virtual",
    description:
      "Completed a 1-month virtual ML internship: hands-on model development, data preprocessing, and predictive analytics (fraud detection, churn prediction, spam classification) using Python, scikit-learn, and pandas.",
  },
  {
    id: "cy-coders-club",
    type: "work",
    title: "Active Member",
    company: "CY-Coders Club, Adamas University",
    period: "Aug 2024 – Present",
    location: "Adamas University",
    description: "Applying Python, C, C++, and Data Structures in club activities and coding practice.",
  },
  {
    id: "btech-adamas",
    type: "education",
    title: "B.Tech in Computer Science & Engineering (AI & ML)",
    company: "Adamas University",
    period: "Jul 2024 – Jul 2028",
    location: "Adamas University",
    description: "SGPA — Sem 1: 8.45 | Sem 2: 8.25 | Sem 3: 8.43 | Sem 4: 8.77",
  },
  {
    id: "higher-secondary",
    type: "education",
    title: "Higher Secondary (Science)",
    company: "Bagdah High School",
    period: "Jul 2020 – Jul 2022",
    location: "Bagdah High School",
    description: "Grade: 90.2%",
  },
]

export const contact = {
  heading: "Let's build something together",
  subheading: "Open to internships, collaborations, and learning opportunities.",
  availability: "Open to opportunities",
  email: "santanu7299@gmail.com",
  copyEmail: "Copy email",
  emailCopied: "Email copied",
  emailCopyFailed: "Copy failed — select the email address manually",
  socials: {
    github: "https://github.com/santanu737",
    linkedin: "https://linkedin.com/in/santanu-mondal-823401353",
    twitter: "https://x.com/santanu_70",
    leetcode: "https://leetcode.com/u/santanu_7",
  },
}

export const sceneContent = {
  sectionLabels: [
    { id: "about", label: "ABOUT", color: "#00d9ff" },
    { id: "skills", label: "SKILLS", color: "#8338ec" },
    { id: "certifications", label: "CERTIFICATIONS", color: "#2dd4bf" },
    { id: "projects", label: "PROJECTS", color: "#ff006e" },
    { id: "experience", label: "EXPERIENCE", color: "#00d9ff" },
    { id: "contact", label: "CONTACT", color: "#00d9ff" },
  ],
  skillNodes: skills.flatMap((category) =>
    category.items.map((label, index) => ({
      label,
      category: category.category,
      index,
    }))
  ),
  projectNodes: projects.map(({ id, title, year, featured }) => ({
    id,
    title,
    year,
    featured,
  })),
  contactLabel: contact.heading,
}