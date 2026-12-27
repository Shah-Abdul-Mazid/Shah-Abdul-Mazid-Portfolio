export interface CVSkillCategory {
    category: string;
    items: string[];
}

export interface CVEducationItem {
    degree: string;
    institution: string;
    period: string;
    details: string;
    result?: string;
    major?: string;
    group?: string;
}

export interface CVExperienceItem {
    role: string;
    company: string;
    location: string;
    period: string;
    points: string[];
}

export interface CVMembershipItem {
    title: string;
    organization: string;
    location: string;
    period: string;
    description: string;
}

export interface CVProjectItem {
    title: string;
    subtitle: string;
    description: string;
    points: string[];
    tech: string[];
    githubUrl?: string;
    liveUrl?: string;
}

export interface CVPublicationItem {
    title: string;
    authors?: string;
    year: string;
    conference: string;
    doi?: string;
    url?: string;
}

export interface CVDetailedCertification {
    title: string;
    issuer: string;
    date: string;
    credentialId: string;
    description: string;
    highlights: string[];
}

export interface CVCompetitionItem {
    title: string;
    organizer: string;
    year: string;
}

export interface CVReferenceItem {
    label: string;
    name: string;
    affiliation: string;
    role?: string;
    email: string;
}

export interface CVProfileItem {
    label: string;
    url: string;
    text: string;
}

export interface CVHighlightItem {
    title: string;
    description: string;
}

export interface CVAchievementItem {
    label?: string;
    text: string;
}

export interface CVData {
    personal: {
        name: string;
        title: string;
        tags: string[];
        location: string;
        email: string;
        phone: string;
        linkedin: string;
        github: string;
        scholar?: string;
        portfolio?: string;
        orcid?: string;
        researchgate?: string;
        avatarUrl: string;
    };
    summary: string;
    skills: CVSkillCategory[];
    education: CVEducationItem[];
    languages: { name: string; proficiency: string }[];
    toolsAndPlatforms: CVSkillCategory[];
    achievements: string[];
    keyAchievements: CVAchievementItem[];
    highlights: CVHighlightItem[];
    researchInterests: string[];
    careerFocus: string[];
    experience: CVExperienceItem[];
    memberships: CVMembershipItem[];
    publications: CVPublicationItem[];
    certifications: string[];
    detailedCertifications: CVDetailedCertification[];
    competitions: CVCompetitionItem[];
    references: CVReferenceItem[];
    projects: CVProjectItem[];
    profiles: CVProfileItem[];
}

export const cvData: CVData = {
    personal: {
        name: "ENGR. SHAH ABDUL MAZID",
        title: "AI/ML Engineer & Researcher | IEB Member (A-31537)",
        tags: ["Generative AI", "LLMs & RAG", "Computer Vision", "NLP", "Deep Learning"],
        location: "Dhaka, Bangladesh",
        email: "shahabdulmazid.ezan@yahoo.com",
        phone: "+880 1531329222",
        linkedin: "https://www.linkedin.com/in/shahabdulmazid",
        github: "https://github.com/Shah-Abdul-Mazid",
        scholar: "https://scholar.google.com/citations?user=TYkiwUgAAAAJ",
        portfolio: "https://shahabdulmazidezan.me",
        orcid: "https://orcid.org/0009-0009-6864-5343",
        researchgate: "https://www.researchgate.net/profile/Shah-Abdul-Mazid",
        avatarUrl: "/resume/FD-109767.jpg",
    },
    summary:
        // "AI/ML Engineer with a B.Sc. in Computer Science and Engineering from East West University, majoring in Intelligent Systems and Data Science. Experienced in Generative AI, LLMs, RAG, Machine Learning, Deep Learning, Computer Vision, and NLP. Skilled in building AI applications using Python, PyTorch, TensorFlow, FastAPI, Pinecone, OpenAI APIs, and AWS. Passionate about AI research and developing intelligent solutions for real-world problems.",
        "Computer Science and Engineering graduate from East West University, specializing in Intelligent Systems and Data Science, with experience in Python programming, backend development, full-stack web applications, REST APIs, and workflow automation. Skilled in Python, Django, FastAPI, HTML, CSS, JavaScript, and database management. Experienced in API integration, application debugging, system monitoring, performance optimization, and cloud deployment. Strong problem-solving and programming fundamentals, with additional expertise in AI-powered applications and intelligent automation. Seeking to contribute to scalable web-based systems while growing as a Python and Django Developer.",
    skills: [
        { category: "Languages", items: ["Python", "Java", "C/C++", "JavaScript", "TypeScript", "SQL"] },
        { category: "AI / ML", items: ["Machine Learning", "Deep Learning", "Transfer Learning", "Recommendation Systems", "Model Evaluation", "Data Preprocessing"] },
        { category: "Generative AI", items: ["Generative AI", "LLMs", "Large Language Models", "RAG", "Retrieval-Augmented Generation", "Prompt Engineering", "AI Agents", "Agentic AI", "Multi-Agent AI", "Multi-Agent Systems", "OpenAI API", "Llama 2"] },
        { category: "NLP", items: ["Natural Language Processing", "Semantic Search", "Vector Search", "Embeddings", "Sentence Transformers", "Document Q&A", "AI Chatbots"] },
        { category: "Computer Vision", items: ["Computer Vision", "Object Detection", "Image Classification", "Medical Imaging", "YOLO", "OpenCV", "Grad-CAM", "CBAM Attention"] },
        { category: "Frameworks", items: ["PyTorch", "TensorFlow", "Keras", "Scikit-learn", "Django", "NumPy", "Pandas", "Matplotlib", "Plotly"] },
        { category: "Backend", items: ["FastAPI", "REST API", "REST APIs", "JWT Authentication", "API Integration", "PDF Processing"] },
        { category: "Frontend", items: ["React", "Next.js", "Streamlit", "Gradio"] },
        { category: "Databases", items: ["Pinecone", "Vector Databases", "MongoDB", "MySQL", "SQLite"] },
        { category: "Cloud / DevOps", items: ["AWS", "EC2", "Docker", "PM2", "Git", "GitHub"] },
        { category: "Automation", items: ["n8n", "Workflow Automation", "Email Automation", "Stripe API", "API Integration"] },
        { category: "Research & Documentation", items: ["Research", "Academic Writing", "LaTeX"] },
    ],
    education: [
        {
            degree: "B.Sc. in Computer Science & Engineering",
            institution: "East West University",
            period: "2021–2026",
            major: "Major: Intelligent Systems & Data Science",
            result: "2.56",
            details: "Major: Intelligent Systems & Data Science",
        },
        {
            degree: "Higher Secondary Certificate",
            institution: "Dhaka Ideal College",
            period: "2018–2020",
            group: "Science",
            result: "4.08",
            details: "Group: Science",
        },
        {
            degree: "Secondary School Certificate",
            institution: "Badshah Faisal Institute",
            period: "2016–2018",
            group: "Science",
            result: "4.00",
            details: "Group: Science",
        },
    ],
    languages: [
        { name: "Bengali", proficiency: "Native" },
        { name: "English", proficiency: "Professional Working Proficiency" },
    ],
    toolsAndPlatforms: [
        { category: "Models & APIs", items: ["OpenAI API", "Llama 2", "Mistral", "Claude API", "HuggingFace Models"] },
        { category: "Vector DBs & Search", items: ["Pinecone", "Weaviate", "Milvus", "Chroma", "FAISS"] },
        { category: "Deployment", items: ["Hugging Face Hub", "AWS SageMaker", "Docker Hub", "Streamlit Cloud"] },
        { category: "Dev Tools", items: ["VS Code", "Git", "GitHub", "Jupyter", "Google Colab", "Linux/Ubuntu"] },
        { category: "APIs & Integrations", items: ["OpenAI API", "Google Maps", "Stripe", "Google Sheets", "Anthropic API"] },
    ],
    achievements: [
        "Published 2 papers in agricultural AI and medical imaging (IEEE ICCIT 2025, Springer ICIDA 2026).",
        "Built an enterprise RAG platform processing 10,000+ documents with 95%+ accuracy, alongside multi-agent workflow systems.",
        "Developed a real-world vehicle detection system for Bangladesh traffic conditions and medical imaging models.",
        "Delivered production ML/AI systems with backend APIs and n8n workflows connecting AI models, APIs, and external services.",
        "Earned 17+ IBM and AWS certifications across AI/ML specializations.",
    ],
    keyAchievements: [
        {
            label: "Research",
            text: "Published 2 papers in agricultural AI and medical imaging (IEEE ICCIT 2025, Springer ICIDA 2026).",
        },
        {
            label: "RAG & Multi-Agent AI",
            text: "Built an enterprise RAG platform processing 10,000+ documents with 95%+ accuracy, alongside multi-agent workflow systems.",
        },
        {
            label: "Computer Vision",
            text: "Developed a real-world vehicle detection system for Bangladesh traffic conditions and medical imaging models.",
        },
        {
            label: "End-to-End & Automation",
            text: "Delivered production ML/AI systems with backend APIs and n8n workflows connecting AI models, APIs, and external services.",
        },
        {
            label: "Certifications",
            text: "Earned 17+ IBM and AWS certifications across AI/ML specializations.",
        },
    ],
    highlights: [
        { title: "Published Research", description: "2 publications in agricultural AI and medical imaging, including IEEE ICCIT 2025 and Springer ICIDA 2026." },
        { title: "Generative AI & RAG", description: "Built enterprise document Q&A, retrieval-augmented, and multi-agent AI systems." },
        { title: "End-to-End AI", description: "Developed ML systems spanning model development, backend integration, and production deployment." },
        { title: "AI Automation", description: "Built n8n-based workflows integrating AI models, APIs, and external services." },
    ],
    researchInterests: [
        "Generative AI and Large Language Models",
        "Retrieval-Augmented Generation",
        "Multi-Agent AI Systems",
        "Healthcare AI",
        "Computer Vision and Medical Imaging",
        "Natural Language Processing",
        "Intelligent Recommendation Systems",
        "Model Interpretability",
    ],
    careerFocus: [
        "AI/ML Engineering",
        "Generative AI",
        "LLM and RAG Systems",
        "AI Research",
        "Computer Vision",
        "Data Science",
    ],
    experience: [
        {
            role: "Intern - Full Stack Web Development",
            company: "NEXOGS Systems Ltd.",
            location: "Dhaka, Bangladesh",
            period: "Dec 2026 – Present",
            points: [
                "Assist in developing and maintaining web-based applications using modern frontend and backend technologies.",
                "Develop responsive and user-friendly web interfaces using React.js, Vue.js, HTML5, CSS3, and JavaScript.",
                "Build and integrate RESTful APIs and third-party services using Node.js, Express.js, and backend technologies.",
                "Work with relational and NoSQL databases, including MySQL and MongoDB, for application data management.",
                "Perform application debugging, testing, and optimization to improve functionality, reliability, and performance.",
                "Collaborate with senior developers, UI/UX designers, and project teams while following Git/GitHub version control and modern software development practices.",
            ],
        },
        {
            role: "AI Engineer",
            company: "Neuroxyte",
            location: "Narayanganj, Dhaka Division, Bangladesh",
            period: "Aug 2026 – Present",
            points: [
                "Develop and deploy AI solutions using Generative AI, LLMs, RAG, and intelligent automation.",
                "Build AI applications and scalable backend services using Python and FastAPI.",
                "Design LLM-based workflows, conversational AI systems, and retrieval-augmented applications.",
                "Integrate AI models, external APIs, and third-party services to deliver reliable end-to-end solutions.",
            ],
        },
        {
            role: "AI Engineer",
            company: "Softvence Agency",
            location: "Dhaka, Bangladesh",
            period: "Feb 2026 – Jul 2026",
            points: [
                "Developed RAG-based chatbots using Large Language Models for intelligent question answering.",
                "Built FastAPI backend services and integrated AI models and external APIs.",
                "Developed Text-to-Speech and voice generation systems for interactive AI applications.",
                "Automated business workflows using n8n and implemented Generative AI and RAG solutions.",
            ],
        },
    ],
    memberships: [
        {
            title: "Associate Member (A-31537)",
            organization: "Institution of Engineers, Bangladesh (IEB)",
            location: "Ramna, Dhaka",
            period: "2026 – Present; valid through 2028",
            description:
                "Accredited associate member in Computer Science & Engineering; entitled to use the professional title Engr. Shah Abdul Mazid and endorse/certify engineering documents within accredited scope.",
        },
    ],
    publications: [
        {
            title: "MangoStack: A Lightweight, Interpretable Ensemble for Real-Time Mango Leaf Disease Diagnosis",
            authors: "Raiyan Gani, Yusuf Salehin, Md. Shakil Bhuiyan, Shah Abdul Mazid, Monisha Bani Nibedita Shuci, Shamim Ripon",
            year: "2025",
            conference: "2025 28th International Conference on Computer and Information Technology (ICCIT), IEEE, pp. 2235–2240.",
            doi: "10.1109/ICCIT68739.2025.11490181",
            url: "https://doi.org/10.1109/ICCIT68739.2025.11490181",
        },
        {
            title: "Uncertainty-Aware Chest Pathology Detection with Vision and Language Transformers",
            authors: "Shah Abdul Mazid, Monisha Bani Nibedita Shuci, Mahia Mehrun Safa, Md. Ashikur Rahman Anik, Md. Omor Faruk Sejan, Khandhakar Shatu Moni, Md. Sazzad Hossain, Md. Adnan Morshed, Ahmed Wasif Reza",
            year: "2026",
            conference: "Innovations in Data Analytics, Springer Nature, 2026, pp. 397–417.",
            doi: "10.1007/978-3-032-27845-6_34",
            url: "https://doi.org/10.1007/978-3-032-27845-6_34",
        },
    ],
    certifications: [
        "Google AI Professional Certificate (Google, 2026; 3KU5TQJHFBO2)",
        "IBM AI Engineering (IBM, May 2026; CRH40FK3BKPQ)",
        "IBM Data Science Professional Certificate (V3) (IBM, May 2026; CJ6JB12049ER)",
        "IBM RAG and Agentic AI (IBM, May 2026; TC68B12KZMGK)",
        "IBM AI Developer (IBM, May 2026; EK2UWJK3XJTE)",
        "IBM Deep Learning with PyTorch, Keras and Tensorflow (IBM, May 2026; TENLZY3OX867)",
        "IBM Machine Learning (IBM, May 2026; FH70V3MBDOKA)",
        "AWS Generative AI and AI Agents with Amazon Bedrock (AWS, May 2026; IEBJJK8W4GA0)",
        "DeepLearning.AI TensorFlow Developer (DeepLearning.AI, May 2026; QBAPQLI938QW)",
        "DeepLearning.AI Data Engineering (DeepLearning.AI, 2026; MOHN5RMGP99D)",
        "Microsoft AI & ML Engineering (Microsoft, 2026; BY0I1QB14V0Q)",
        "Microsoft Azure Data Scientist Associate (DP-100) Exam Prep (Microsoft, 2026; IMA89TK87FLE)",
        "CertNexus Certified Data Science Practitioner (CDSP) (CertNexus, 2026; GVQQ9VG3UVN6)",
        "Data Science Foundations (UoL & IBM, 2026; MDA6GAQG73OZ)",
        "RAG for Generative AI Applications (IBM, 2026; 42VGENM9PAIW)",
        "Building AI Agents and Agentic Workflows (IBM, May 2026; XS7OUKLSLYDK)",
    ],
    detailedCertifications: [
        {
            title: "Google AI Professional Certificate",
            issuer: "Google",
            date: "2026",
            credentialId: "3KU5TQJHFBO2",
            description: "8 courses: prompt engineering, research, data analysis, vibe coding, app building & deployment.",
            highlights: [
                "AI Fundamentals; AI for Brainstorming & Planning; AI for Research & Insights; AI for Writing & Communicating",
                "AI for Content Creation; AI for Data Analysis; AI for App Building; AI for App Deployment",
            ],
        },
        {
            title: "IBM AI Engineering",
            issuer: "IBM",
            date: "May 2026",
            credentialId: "CRH40FK3BKPQ",
            description: "13 courses: ML, Keras/TensorFlow/PyTorch deep learning, Transformers, LLM fine-tuning, RAG & LangChain agents.",
            highlights: [
                "ML with Python; Deep Learning & Neural Networks (Keras, TensorFlow, PyTorch); Deep Learning Capstone",
                "GenAI & LLMs; Foundational Models for NLP; Transformers & Fine-Tuning LLMs; RAG & LangChain Agents",
            ],
        },
        {
            title: "IBM Data Science Professional Certificate (V3)",
            issuer: "IBM",
            date: "May 2026",
            credentialId: "CJ6JB12049ER",
            description: "12 courses: Python, SQL, data analysis/visualization, ML, capstone & GenAI.",
            highlights: [
                "Data Science Intro, Tools & Methodology; Python for Data Science & AI; Databases & SQL",
                "Data Analysis & Visualization; ML with Python; Applied Data Science Capstone; GenAI Career Prep",
            ],
        },
        {
            title: "IBM RAG and Agentic AI",
            issuer: "IBM",
            date: "May 2026",
            credentialId: "TC68B12KZMGK",
            description: "10 courses: GenAI & RAG apps, vector DBs, multimodal GenAI, MCP & LangGraph/CrewAI/AutoGen agents.",
            highlights: [
                "GenAI & RAG Apps; Vector Databases & Advanced Retrievers; Multimodal GenAI Apps",
                "AI Agents Fundamentals; LangChain, LangGraph, CrewAI, AutoGen & BeeAI; MCP Agents; Capstone",
            ],
        },
        {
            title: "IBM AI Developer",
            issuer: "IBM",
            date: "May 2026",
            credentialId: "EK2UWJK3XJTE",
            description: "10 courses: software engineering, Python, Flask, web basics, prompt engineering & GenAI apps.",
            highlights: [
                "Software Engineering Intro; AI & GenAI Intro; Prompt Engineering Basics; HTML, CSS & JS",
                "Python for Data Science & AI; Flask AI Apps; GenAI Python Apps; Developer Career & Interview Prep",
            ],
        },
        {
            title: "IBM Deep Learning with PyTorch, Keras and Tensorflow",
            issuer: "IBM",
            date: "May 2026",
            credentialId: "TENLZY3OX867",
            description: "5 courses: neural networks, CNNs, GANs & capstone across Keras, TensorFlow & PyTorch.",
            highlights: [
                "Intro to Deep Learning & Neural Networks (Keras & PyTorch); Deep Learning (Keras, TensorFlow & PyTorch)",
                "AI Capstone Project with Deep Learning",
            ],
        },
        {
            title: "IBM Machine Learning",
            issuer: "IBM",
            date: "May 2026",
            credentialId: "FH70V3MBDOKA",
            description: "6 courses: EDA, supervised regression/classification, unsupervised learning, RL, DL & capstone.",
            highlights: [
                "Exploratory Data Analysis; Supervised ML (Regression & Classification); Unsupervised ML",
                "Deep Learning & Reinforcement Learning; Machine Learning Capstone",
            ],
        },
        {
            title: "AWS Generative AI and AI Agents with Amazon Bedrock",
            issuer: "AWS",
            date: "May 2026",
            credentialId: "IEBJJK8W4GA0",
            description: "3 courses: AWS GenAI basics, Amazon Bedrock apps & agent customization/automation.",
            highlights: [
                "Getting Started with AWS GenAI for Developers; GenAI Applications with Amazon Bedrock",
                "Amazon Bedrock Customization, Optimization & Automation",
            ],
        },
        {
            title: "DeepLearning.AI TensorFlow Developer",
            issuer: "DeepLearning.AI",
            date: "May 2026",
            credentialId: "QBAPQLI938QW",
            description: "4 courses: TensorFlow intro, CNNs, NLP & time series forecasting.",
            highlights: [
                "Intro to TensorFlow for AI, ML & DL; CNNs in TensorFlow",
                "Natural Language Processing in TensorFlow; Sequences, Time Series & Prediction",
            ],
        },
        {
            title: "DeepLearning.AI Data Engineering",
            issuer: "DeepLearning.AI",
            date: "2026",
            credentialId: "MOHN5RMGP99D",
            description: "4 courses: data engineering intro, ingestion pipelines, storage/queries & data modeling/serving.",
            highlights: [
                "Intro to Data Engineering; Source Systems, Data Ingestion & Pipelines",
                "Data Storage & Queries; Data Modeling, Transformation & Serving",
            ],
        },
        {
            title: "Microsoft AI & ML Engineering",
            issuer: "Microsoft",
            date: "2026",
            credentialId: "BY0I1QB14V0Q",
            description: "5 courses: AI/ML foundations & algorithms, troubleshooting agents, Azure ML & capstone.",
            highlights: [
                "Foundations of AI & ML; AI/ML Algorithms & Techniques; Building Intelligent Troubleshooting Agents",
                "Microsoft Azure for AI & ML; Advanced AI/ML Techniques & Capstone",
            ],
        },
        {
            title: "Microsoft Azure Data Scientist Associate (DP-100) Exam Prep",
            issuer: "Microsoft",
            date: "2026",
            credentialId: "IMA89TK87FLE",
            description: "5 courses: Azure ML models/workspaces, MLOps pipelines, Azure Databricks & DP-100 prep.",
            highlights: [
                "Create ML Models in Azure; Azure ML for Data Scientists; Build & Operate ML Solutions with Azure",
                "Data Science with Azure Databricks; Prepare for DP-100 Exam",
            ],
        },
        {
            title: "CertNexus Certified Data Science Practitioner (CDSP)",
            issuer: "CertNexus",
            date: "2026",
            credentialId: "GVQQ9VG3UVN6",
            description: "5 courses: problem framing, ETL, data analysis, ML training & project finalization.",
            highlights: [
                "Address Business Issues with Data Science; ETL; Analyze Data",
                "Train ML Models; Finalize a Data Science Project",
            ],
        },
        {
            title: "Data Science Foundations",
            issuer: "UoL & IBM",
            date: "2026",
            credentialId: "MDA6GAQG73OZ",
            description: "8 courses: data science fundamentals, Python, statistics/clustering, algorithms & capstone.",
            highlights: [
                "Data Science Profession & Intro; Tools; Problems, Algorithms & Flowcharts; Python for Data Science & AI",
                "Statistics & Clustering in Python; Bicycle Rental Capstone; Python Project for Data Science",
            ],
        },
        {
            title: "RAG for Generative AI Applications",
            issuer: "IBM",
            date: "2026",
            credentialId: "42VGENM9PAIW",
            description: "4 courses: GenAI & RAG apps, vector databases & advanced retrievers.",
            highlights: [
                "GenAI Apps Intro; RAG Apps Intro; Vector Databases for RAG; Advanced RAG with Vector DBs & Retrievers",
            ],
        },
        {
            title: "Building AI Agents and Agentic Workflows",
            issuer: "IBM",
            date: "May 2026",
            credentialId: "XS7OUKLSLYDK",
            description: "3 courses: AI agent fundamentals, LangChain/LangGraph & CrewAI/AutoGen/BeeAI workflows.",
            highlights: [
                "Fundamentals of Building AI Agents; Agentic AI with LangChain & LangGraph",
                "Agentic AI with LangGraph, CrewAI, AutoGen & BeeAI",
            ],
        },
    ],
    competitions: [
        { title: "Network War", organizer: "EWU Telecommunication Club", year: "2024" },
        { title: "IT Olympiad", organizer: "CSE FEST, East West University", year: "2024" },
    ],
    references: [
        {
            label: "Reference 1",
            name: "Dr. Mohammad Rifat Ahmed Rashid",
            affiliation: "Associate Professor, East West University",
            email: "rifat.rashid@ewubd.edu",
        },
        {
            label: "Reference 2",
            name: "Dr. Raihan Ul Islam",
            affiliation: "Associate Professor, East West University",
            email: "raihan.islam@ewubd.edu",
        },
        {
            label: "Reference 3",
            name: "Dr. Md. Atiqur Rahman",
            affiliation: "Assistant Professor, East West University",
            role: "Capstone Project Supervisor",
            email: "atiqur.rahman@ewubd.edu",
        },
    ],
    projects: [
        {
            title: "Nexus Intelligence",
            subtitle: "Enterprise Multi-Agent AI Platform",
            description: "Built a full-stack enterprise AI platform for secure question answering across private documents, spreadsheets, and web data.",
            points: [
                "Implemented RAG, multi-agent routing, Pinecone retrieval, feedback memory, JWT authentication, and PII detection.",
            ],
            tech: ["FastAPI", "Next.js", "React", "TypeScript", "OpenAI", "Pinecone", "AWS"],
            githubUrl: "https://github.com/Shah-Abdul-Mazid/Nexus-Enterprise-Intelligence-Platform",
            liveUrl: "https://nexus-enterprise-intelligence-platform.vercel.app/auth",
        },
        {
            title: "HR Policies RAG Chatbot — AI-Powered Document Q&A",
            subtitle: "AI-Powered Document Q&A",
            description: "Built a citation-aware RAG chatbot for answering HR policy questions from organizational PDF documents.",
            points: [
                "Implemented PDF ingestion, semantic search, vector retrieval, and LLM-based response generation with source-aware answers.",
            ],
            tech: ["Python", "FastAPI", "Streamlit", "Pinecone", "Llama 2", "Sentence Transformers"],
            githubUrl: "https://github.com/Shah-Abdul-Mazid/HR-Policies-RAG-Chatbot-AI-Powered-Document-Q-A",
            liveUrl: "https://hr-policies-rag-chatbot-ai-powered.vercel.app",
        },
        {
            title: "Bangladesh Traffic Flow Dataset",
            subtitle: "Deep Learning Vehicle Detection",
            description: "Developed a computer vision system for vehicle detection and classification under real-world Bangladesh traffic conditions.",
            points: [
                "Implemented YOLO-based detection with Grad-CAM/EigenCAM interpretability and interactive inference workflows.",
            ],
            tech: ["PyTorch", "YOLO", "OpenCV", "NumPy", "Pandas", "Streamlit", "Gradio"],
            githubUrl: "https://github.com/Shah-Abdul-Mazid/CSE475FinalProject",
            liveUrl: "",
        },
        {
            title: "Brain Tumor Detection and Classification",
            subtitle: "MobDenseNet with CBAM Attention",
            description: "Developed a hybrid MobileNetV2–DenseNet121 architecture with CBAM attention for MRI-based brain tumor classification.",
            points: [
                "Applied patient-level data splitting, augmentation, classification, and Grad-CAM for interpretable predictions.",
            ],
            tech: ["PyTorch", "MobileNetV2", "DenseNet121", "CBAM", "Grad-CAM", "Streamlit"],
            githubUrl: "https://github.com/Shah-Abdul-Mazid/CapstoneProjectFinal",
            liveUrl: "",
        },
        {
            title: "WhatsUpIn",
            subtitle: "AI-Powered Travel Recommendation Engine",
            description: "Built an AI-powered travel platform that generates personalized itineraries and automates travel-related workflows.",
            points: [
                "Integrated OpenAI, n8n, Google Maps, Google Sheets, and Stripe to automate itinerary generation and travel operations.",
            ],
            tech: ["OpenAI", "n8n", "Google Maps", "Google Sheets", "Stripe", "REST APIs"],
            githubUrl: "https://github.com/Shah-Abdul-Mazid/Office_Projects/tree/master/jenstemebel",
            liveUrl: "",
        },
    ],
    profiles: [
        { label: "Portfolio", url: "https://shahabdulmazidezan.me", text: "shahabdulmazidezan.me" },
        { label: "LinkedIn", url: "https://www.linkedin.com/in/shahabdulmazid", text: "in/shahabdulmazid" },
        { label: "GitHub", url: "https://github.com/Shah-Abdul-Mazid", text: "github.com/Shah-Abdul-Mazid" },
        { label: "Scholar", url: "https://scholar.google.com/citations?user=TYkiwUgAAAAJ", text: "Google Scholar" },
        { label: "ORCID", url: "https://orcid.org/0009-0009-6864-5343", text: "0009-0009-6864-5343" },
        { label: "ResearchGate", url: "https://www.researchgate.net/profile/Shah-Abdul-Mazid", text: "ResearchGate" },
    ],
};
