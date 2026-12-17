export const SKILLS = [
  { 
    category: "Languages", 
    items: ["Python", "Java", "JavaScript", "TypeScript", "C", "Go", "R", "SQL", "Haskell", "Prolog", "Shell", "MATLAB", "Bash"] 
  },
  { 
    category: "Libraries & Frameworks", 
    items: ["Pandas", "Matplotlib", "NumPy", "SHAP", "Recharts", "scikit-learn"] 
  },
  { 
    category: "Web Development", 
    items: [
      "React", "Express.js", "Django", "HTML/CSS", "Tailwind CSS", "Vite", "GitHub", "GitLab", "Netlify",
      "SQLite", "Redis", "Celery", "Django Channels", "Daphne",
      "REST APIs", "WebSocket Protocol", "npm", "Postman API",
      "Node.js", "GraphQL", "Full-Stack Web Development", "JSON"
    ] 
  },
  { 
    category: "Systems & Infrastructure", 
    items: [
      "Linux", "UNIX/GNU", "DevOps", "Windows", "Mac", "Networking",
      "Real-time Systems", "Docker", "eSIM/pSIM", "Hyper-V",
      "Kubernetes", "Microservices Architecture", "Observability",
      "Compiler Design", "ANTLR", "Semantic Analysis", "Intermediate Representation"
    ] 
  },
  { 
    category: "AI & Machine Learning", 
    items: [
      "ML", "AI", "MLOps", "Computer Vision", "OpenCV", "PyTorch",
      "Generative AI", "Coding Agents", "AI Agents", "LLM APIs", "LLM Evaluation",
      "Ollama", "LLM Integration"
    ] 
  },
  { 
    category: "Engineering Practices & Tools", 
    items: [
      "Testing", "Quality Assurance", "Regression Testing", "Automated Testing",
      "API Testing", "Test Case Design", "Defect Reporting", "Mobile Network Testing",
      "eSIM Provisioning", "CI/CD", "Technical Documentation", "Agile", "Jira", "Git",
      "Debugging", "Pseudocode", "Prompt Engineering", "Data Cleaning", "Data Analysis",
      "Data Visualization"
    ] 
  },
  { 
    category: "Soft Skills", 
    items: [
      "Teamwork", "Communication", "Problem Solving", "Adaptability",
      "Leadership", "Time Management", "Critical Thinking", "Creativity"
    ] 
  },
];

export const ALL_SKILL_ITEMS = SKILLS.flatMap(s => s.items);