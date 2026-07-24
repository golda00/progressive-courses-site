// Academic Mastery Programme Data
// Sources: ADD-ON.xlsx (BTECH sheet) + Book1.xlsx / ADD-ON.xlsx (arts sheet)

export const btechStreams = [
  {
    stream: "CSE",
    fullName: "B.Tech – Computer Science & Engineering",
    careerRoles: [
      "Data Analyst", "Python Developer", "Full Stack Developer", "Software Engineer",
      "Machine Learning Engineer", "AI Engineer", "Data Scientist",
      "MLOps Engineer", "Generative AI Engineer", "AI Application Developer"
    ],
    semesters: [
      {
        sem: "S2",
        course: "Advanced Python with Data Science",
        technologies: ["Python", "NumPy", "Pandas", "Matplotlib", "Seaborn", "Plotly", "REST APIs", "JSON", "Jupyter Notebook", "Git & GitHub"],
      },
      {
        sem: "S3",
        course: "Modern Web & Backend Foundations",
        technologies: ["HTML5", "CSS3", "Responsive Web Design", "JavaScript (ES6+)", "DOM", "Async JavaScript", "SQL", "MongoDB", "REST APIs", "Flask/Node.js", "Git & GitHub"],
      },
      {
        sem: "S4",
        course: "Machine Learning & Deep Learning",
        technologies: ["Python", "Scikit-learn", "TensorFlow", "Keras", "NumPy", "Pandas", "Matplotlib", "Seaborn", "Jupyter Notebook", "Git & GitHub"],
      },
      {
        sem: "S5",
        course: "Applied AI & Deployment",
        technologies: ["Python", "Scikit-learn", "XGBoost", "NLP", "OpenCV", "Flask/FastAPI", "REST APIs", "Pandas", "Jupyter Notebook", "Git & GitHub"],
      },
      {
        sem: "S6",
        course: "Full Stack Development (MERN)",
        technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "JavaScript (ES6+)", "Redux/Context API", "JWT Authentication", "REST APIs", "Git & GitHub", "Docker"],
      },
      {
        sem: "S7",
        course: "Generative AI & Applications",
        technologies: ["Python", "Generative AI", "Large Language Models (LLMs)", "OpenAI GPT APIs", "Hugging Face", "Stable Diffusion", "Prompt Engineering", "Multimodal AI", "Streamlit", "Gradio"],
      },
    ],
  },
  {
    stream: "CSE AI",
    fullName: "B.Tech – Computer Science & Engineering (AI)",
    careerRoles: [
      "Software Engineer", "Full Stack Developer", "Data Analyst", "AI Engineer",
      "Machine Learning Engineer", "Cloud & DevOps Engineer", "Generative AI Engineer"
    ],
    semesters: [
      {
        sem: "S2",
        course: "Python Programming & Computational Practice",
        technologies: ["Python", "Visual Studio Code", "Jupyter Notebook", "Git & GitHub", "CSV", "JSON", "pip (Python Package Manager)"],
      },
      {
        sem: "S3",
        course: "Data Structures & Database Implementation",
        technologies: ["Python", "SQL", "MySQL", "SQLite", "Visual Studio Code", "Jupyter Notebook", "Git & GitHub"],
      },
      {
        sem: "S4",
        course: "Web & Backend Systems Practice",
        technologies: ["HTML5", "CSS3", "JavaScript (ES6+)", "Node.js", "Express.js", "MongoDB", "REST APIs", "Postman", "Git & GitHub", "Visual Studio Code"],
      },
      {
        sem: "S5",
        course: "Data Science & Business Intelligence Practice",
        technologies: ["Python", "NumPy", "Pandas", "SQL", "Power BI", "Microsoft Excel", "Jupyter Notebook", "Matplotlib", "Seaborn", "Git & GitHub"],
      },
      {
        sem: "S6",
        course: "Cloud Computing & DevOps Practice",
        technologies: ["AWS", "Linux", "Docker", "Git", "GitHub", "GitHub Actions", "CI/CD", "Shell Scripting", "Visual Studio Code"],
      },
      {
        sem: "S7",
        course: "Applied AI, Generative AI & Agentic Systems",
        technologies: ["Python", "Scikit-learn", "OpenAI GPT APIs", "Hugging Face", "LangChain", "Generative AI", "LLMs", "Streamlit", "Git & GitHub"],
      },
    ],
  },
  {
    stream: "CS Data Science",
    fullName: "B.Tech – Computer Science (Data Science)",
    careerRoles: [
      "Software Engineer", "Python Developer", "Full Stack Developer", "Data Analyst",
      "AI Engineer", "Machine Learning Engineer", "Cloud & DevOps Engineer"
    ],
    semesters: [
      {
        sem: "S2",
        course: "Applied Python Programming & Logical Thinking",
        technologies: ["Python", "Visual Studio Code", "Jupyter Notebook", "Git & GitHub", "CSV", "JSON", "pip (Python Package Manager)"],
      },
      {
        sem: "S3",
        course: "Data Structures & Database Integration using Python",
        technologies: ["Python", "MySQL", "SQLite", "SQL", "VS Code", "Jupyter Notebook", "Git & GitHub"],
      },
      {
        sem: "S4",
        course: "Full Stack Application Development (MERN Foundations)",
        technologies: ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "Postman", "Git & GitHub"],
      },
      {
        sem: "S5",
        course: "Applied Data Science & Business Intelligence",
        technologies: ["Python", "NumPy", "Pandas", "Microsoft Excel", "Power BI", "Tableau", "Jupyter Notebook", "Matplotlib", "Seaborn", "Git & GitHub"],
      },
      {
        sem: "S6",
        course: "Cloud Infrastructure & DevOps Practices",
        technologies: ["AWS", "Microsoft Azure", "Linux", "Docker", "Git", "GitHub", "GitHub Actions", "CI/CD", "Shell Scripting", "Visual Studio Code"],
      },
      {
        sem: "S7",
        course: "Applied Artificial Intelligence & Intelligent Systems",
        technologies: ["Python", "Scikit-learn", "OpenAI GPT APIs", "Hugging Face", "LangChain", "Generative AI", "Large Language Models (LLMs)", "Streamlit", "Git & GitHub"],
      },
    ],
  },
];

export const artsStreams = [
  {
    stream: "BCA",
    fullName: "Bachelor of Computer Applications",
    tracks: [
      {
        trackName: "Enterprise Software and Cloud Engineering",
        careerRoles: [
          "Frontend Developer", "Backend Developer", "Full Stack Developer", "Java Developer",
          "API Developer", "Cloud Support Engineer", "DevOps Associate", "Software Engineer"
        ],
        semesters: [
          {
            sem: "S3",
            course: "Developer Foundations & Professional Coding",
            technologies: ["Git & GitHub", "Linux CLI", "VS Code", "SQL (PostgreSQL/MySQL)", "REST API", "JSON", "Postman", "Clean Coding & Debugging", "Agile Development Workflow"],
          },
          {
            sem: "S4",
            course: "Modern Frontend Engineering with React",
            technologies: ["HTML5", "CSS3", "JavaScript (ES6+)", "TypeScript", "React.js", "Tailwind CSS", "React Router", "Axios", "GitHub Pages/Vercel"],
          },
          {
            sem: "S5",
            course: "Enterprise Backend Development using Spring Boot",
            technologies: ["Java", "Spring Boot", "Spring MVC", "Spring Data JPA", "Hibernate", "REST APIs", "JWT Authentication", "PostgreSQL", "Swagger", "Postman"],
          },
          {
            sem: "S6",
            course: "Enterprise Cloud & DevOps Engineering",
            technologies: ["Docker", "AWS", "Kubernetes (Basics)", "CI/CD (GitHub Actions)", "Nginx", "Linux Server Administration", "Cloud Infrastructure", "Monitoring & Logging"],
          },
        ],
      },
      {
        trackName: "AI & Data Science",
        careerRoles: [
          "Data Analyst", "Business Intelligence Analyst", "Reporting Analyst",
          "Machine Learning Engineer (Entry Level)", "AI Application Developer", "Generative AI Developer"
        ],
        semesters: [
          {
            sem: "S3",
            course: "Python for Data Science & Analytics",
            technologies: ["Python", "NumPy", "Pandas", "Jupyter Notebook", "SQL", "Matplotlib", "Seaborn", "Git"],
          },
          {
            sem: "S4",
            course: "Data Analytics & Visualization",
            technologies: ["Power BI", "Tableau", "Advanced SQL", "Excel Analytics", "Pandas", "Matplotlib", "Seaborn"],
          },
          {
            sem: "S5",
            course: "Applied Machine Learning",
            technologies: ["Scikit-learn", "TensorFlow", "Feature Engineering", "Model Evaluation", "Regression", "Classification", "Clustering"],
          },
          {
            sem: "S6",
            course: "Generative AI & AI Application Development",
            technologies: ["OpenAI API", "Gemini API", "Hugging Face", "LangChain", "RAG", "AI Agents", "Vector Databases", "FastAPI"],
          },
        ],
      },
    ],
  },
  {
    stream: "MCA",
    fullName: "Master of Computer Applications",
    tracks: [
      {
        trackName: "Enterprise Software and Cloud Engineering",
        careerRoles: [
          "Software Engineer", "Full Stack Developer", "Backend Developer", "Java Developer",
          "Cloud Engineer", "DevOps Engineer", "Solution Engineer"
        ],
        semesters: [
          {
            sem: "S1",
            course: "Modern Frontend Engineering",
            technologies: ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js", "Tailwind CSS", "React Router", "Vite", "Git & GitHub", "REST API Integration", "Axios", "Vercel"],
          },
          {
            sem: "S2",
            course: "Enterprise Backend Development",
            technologies: ["Java", "Spring Boot", "Spring Data JPA", "Hibernate", "Spring Security", "JWT Authentication", "PostgreSQL", "Swagger/OpenAPI", "Postman", "Maven"],
          },
          {
            sem: "S3",
            course: "Cloud Native Application Development",
            technologies: ["Docker", "Docker Compose", "AWS", "Kubernetes", "GitHub Actions (CI/CD)", "Redis", "Microservices", "API Gateway", "Spring Boot", "React"],
          },
          {
            sem: "S4",
            course: "Software Architecture & Enterprise DevOps",
            technologies: ["Software Architecture", "Design Patterns", "Clean Architecture", "Docker", "AWS", "GitHub Actions", "Prometheus", "Grafana", "SonarLint", "PlantUML/Draw.io"],
          },
        ],
      },
      {
        trackName: "AI & Data Science",
        careerRoles: [
          "AI Engineer", "Machine Learning Engineer", "Data Scientist", "Generative AI Engineer",
          "LLM Engineer", "MLOps Engineer", "AI Platform Engineer"
        ],
        semesters: [
          {
            sem: "S1",
            course: "Data Analytics & Machine Learning Foundations",
            technologies: ["Python for Data Science", "NumPy", "Pandas", "Data Preprocessing", "SQL Analytics", "Data Visualization (Matplotlib, Seaborn)", "Power BI/Tableau", "Exploratory Data Analysis (EDA)", "Feature Engineering", "Jupyter Notebook"],
          },
          {
            sem: "S2",
            course: "Applied Machine Learning & Deep Learning",
            technologies: ["Scikit-learn", "TensorFlow", "PyTorch (Basics)", "Regression", "Classification", "Clustering", "Model Evaluation", "Neural Networks", "Deep Learning Fundamentals", "ML Pipelines"],
          },
          {
            sem: "S3",
            course: "Generative AI Engineering",
            technologies: ["Prompt Engineering", "Large Language Models (LLMs)", "OpenAI API", "Gemini API", "Hugging Face", "LangChain", "Retrieval-Augmented Generation (RAG)", "AI Agents", "Vector Databases (ChromaDB/FAISS)", "MCP (Model Context Protocol)"],
          },
          {
            sem: "S4",
            course: "AI Deployment & Intelligent Cloud Applications",
            technologies: ["FastAPI", "Model Deployment", "MLOps Fundamentals", "Docker", "MLflow", "Kubernetes (Basics)", "Cloud AI Services (AWS/Azure/GCP)", "AI APIs", "AI Monitoring", "Intelligent AI Application Development"],
          },
        ],
      },
    ],
  },
  {
    stream: "BSc CS",
    fullName: "Bachelor of Science – Computer Science",
    tracks: [
      {
        trackName: "Enterprise Software and Cloud Engineering",
        careerRoles: [
          "Frontend Developer", "Backend Developer", "Full Stack Developer", "Cloud Developer",
          "Cloud Engineer", "DevOps Associate", "Software Engineer"
        ],
        semesters: [
          {
            sem: "S3",
            course: "Modern Frontend Engineering",
            technologies: ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js", "Tailwind CSS", "React Router", "Vite", "Git & GitHub", "REST APIs"],
          },
          {
            sem: "S4",
            course: "Enterprise Backend Development",
            technologies: ["Java", "Spring Boot", "Spring Data JPA", "Hibernate", "PostgreSQL", "Spring Security", "JWT Authentication", "Swagger/OpenAPI", "Postman"],
          },
          {
            sem: "S5",
            course: "Cloud Native Application Development",
            technologies: ["Docker", "Docker Compose", "AWS", "GitHub Actions (CI/CD)", "Kubernetes (Basics)", "Redis", "Microservices", "API Gateway"],
          },
          {
            sem: "S6",
            course: "Enterprise Cloud & DevOps Engineering",
            technologies: ["AWS", "Docker", "Kubernetes", "Terraform", "GitHub Actions", "Prometheus", "Grafana", "AWS Lambda", "DevSecOps"],
          },
        ],
      },
      {
        trackName: "AI & Data Science",
        careerRoles: [
          "Data Analyst", "BI Analyst", "Data Engineer (Junior)", "Machine Learning Engineer",
          "AI Engineer", "Generative AI Engineer", "MLOps Engineer", "AI Application Developer"
        ],
        semesters: [
          {
            sem: "S3",
            course: "Professional Data Engineering & Analytics",
            technologies: ["Python", "Jupyter Notebook", "NumPy", "Pandas", "PostgreSQL", "SQL Analytics", "Matplotlib", "Seaborn", "Power BI", "Git", "GitHub"],
          },
          {
            sem: "S4",
            course: "Applied Machine Learning Engineering",
            technologies: ["Python", "Scikit-learn", "TensorFlow", "Keras", "Google Colab", "Jupyter Notebook", "Feature Engineering", "ML Pipelines", "Joblib", "Git", "GitHub"],
          },
          {
            sem: "S5",
            course: "Generative AI & LLM Engineering",
            technologies: ["Python", "Large Language Models (LLMs)", "Prompt Engineering", "OpenAI API / Groq API / OpenRouter", "Hugging Face", "LangChain", "ChromaDB", "Vector Databases", "RAG", "AI Agents", "Streamlit", "Git", "GitHub"],
          },
          {
            sem: "S6",
            course: "MLOps & Intelligent Cloud Applications",
            technologies: ["FastAPI", "Docker", "Docker Compose", "MLflow", "GitHub Actions", "Render Cloud", "REST APIs", "Uvicorn", "Postman", "Git", "GitHub"],
          },
        ],
      },
    ],
  },
];
