﻿﻿﻿export interface CVSkillCategory {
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

export interface CVProjectItem {
    title: string;
    subtitle: string;
    description: string;
    points: string[];
    tech: string[];
}

export interface CVPublicationItem {
    title: string;
    authors?: string;
    year: string;
    conference: string;
    doi?: string;
    url?: string;
}

export interface CVCompetitionItem {
    title: string;
    organizer: string;
    year: string;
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
    highlights: CVHighlightItem[];
    researchInterests: string[];
    careerFocus: string[];
    experience: CVExperienceItem[];
    publications: CVPublicationItem[];
    certifications: string[];
    competitions: CVCompetitionItem[];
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
        "AI/ML Engineer with a B.Sc. in Computer Science and Engineering from East West University, majoring in Intelligent Systems and Data Science. Experienced in Generative AI, LLMs, RAG, Machine Learning, Deep Learning, Computer Vision, and NLP. Skilled in building AI applications using Python, PyTorch, TensorFlow, FastAPI, Pinecone, OpenAI APIs, and AWS. Passionate about AI research and developing intelligent solutions for real-world problems.",
    skills: [
        { category: "Languages", items: ["Python", "Java", "C/C++", "JavaScript", "TypeScript", "SQL"] },
        { category: "AI / ML", items: ["Machine Learning", "Deep Learning", "Transfer Learning", "Model Evaluation", "Data Preprocessing"] },
        { category: "Generative AI", items: ["Generative AI", "LLMs", "RAG", "Prompt Engineering", "AI Agents", "Agentic AI", "Multi-Agent Systems"] },
        { category: "NLP", items: ["Natural Language Processing", "Semantic Search", "Vector Search", "Embeddings", "Sentence Transformers", "Document Q&A", "AI Chatbots"] },
        { category: "Computer Vision", items: ["Object Detection", "Image Classification", "Medical Imaging", "YOLO", "OpenCV", "Grad-CAM", "CBAM Attention"] },
        { category: "Frameworks", items: ["PyTorch", "TensorFlow", "Keras", "Scikit-learn", "NumPy", "Pandas", "Matplotlib", "Plotly"] },
        { category: "Backend", items: ["FastAPI", "REST APIs", "JWT Authentication", "API Integration", "PDF Processing"] },
        { category: "Frontend", items: ["React", "Next.js", "Streamlit", "Gradio"] },
        { category: "Databases", items: ["Pinecone", "Vector Databases", "MongoDB", "MySQL", "SQLite"] },
        { category: "Cloud / DevOps", items: ["AWS", "EC2", "Docker", "PM2", "Git", "GitHub"] },
        { category: "Automation", items: ["n8n", "Workflow Automation", "API Integration"] },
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
        "Published 2 research papers in agricultural AI and medical imaging (ICCIT 2025, Springer ICIDA 2026)",
        "Built enterprise RAG platform processing 10,000+ documents with 95%+ accuracy",
        "Developed traffic detection system for real-world Bangladesh traffic conditions",
        "Designed multi-agent AI system handling complex enterprise workflows",
        "17+ IBM and AWS certifications in AI/ML specializations",
    ],
    highlights: [
        { title: "Published Research", description: "2 publications in agricultural AI and medical imaging, including ICCIT 2025 and Springer ICIDA 2026." },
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
                "Collaborate with senior developers, UI/UX designers, and project teams while following Git/GitHub version control and modern software development practices."
            ],
        },
        {
            role: "Associate Member (A-31537) • Valid through 2028",
            company: "Institution of Engineers, Bangladesh (IEB)",
            location: "Ramna, Dhaka, Bangladesh",
            period: "2026 – Present",
            points: [
                "Accredited Associate Member of the apex national engineering body in Bangladesh (Membership No. A-31537, valid through 2028).",
                "Entitled to use the professional title \"Engr. Shah Abdul Mazid\" in accordance with IEB bylaws and standards.",
                "Committed to upholding engineering ethics, technical excellence, and professional conduct in Computer Science & Engineering.",
                "Authorized to endorse and certify engineering documents and technical designs within accredited scope.",
            ],
        },
        {
            role: "AI Engineer",
            company: "Neuroxyte",
            location: "Narayanganj, Dhaka Division, Bangladesh",
            period: "July 2026 â€“ Current",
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
            period: "Feb 2026 â€“ July 2026",
            points: [
                "Developed RAG-based chatbots using Large Language Models for intelligent question answering.",
                "Built FastAPI backend services and integrated AI models and external APIs.",
                "Developed Text-to-Speech and voice generation systems for interactive AI applications.",
                "Automated business workflows using n8n and implemented Generative AI and RAG solutions.",
            ],
        },
    ],
    publications: [
        {
            title: "MangoStack: A Lightweight, Interpretable Ensemble for Real-Time Mango Leaf Disease Diagnosis",
            authors: "Raiyan Gani, Yusuf Salehin, Md. Shakil Bhuiyan, Shah Abdul Mazid, Monisha Bani Nibedita Shuci, Shamim Ripon",
            year: "2025",
            conference: "2025 28th International Conference on Computer and Information Technology (ICCIT), IEEE, pp. 2235â€“2240.",
            doi: "10.1109/ICCIT68739.2025.11490181",
            url: "https://doi.org/10.1109/ICCIT68739.2025.11490181",
        },
        {
            title: "Uncertainty-Aware Chest Pathology Detection with Vision and Language Transformers",
            authors: "Shah Abdul Mazid, Monisha Bani Nibedita Shuci, Mahia Mehrun Safa, Md. Ashikur Rahman Anik, Md. Omor Faruk Sejan, Khandhakar Shatu Moni, Md. Sazzad Hossain, Md. Adnan Morshed, Ahmed Wasif Reza",
            year: "2026",
            conference: "Innovations in Data Analytics, Springer Nature, 2026, pp. 397â€“417.",
            doi: "10.1007/978-3-032-27845-6_34",
            url: "https://doi.org/10.1007/978-3-032-27845-6_34",
        },
    ],
    certifications: [
        "IBM Deep Learning with PyTorch, Keras and TensorFlow",
        "DeepLearning.AI TensorFlow Developer",
        "IBM Machine Learning",
        "IBM RAG and Agentic AI",
        "Building AI Agents and Agentic Workflows",
        "IBM AI Developer",
        "AWS Generative AI and AI Agents with Amazon Bedrock",
        "IBM AI Engineering",
        "IBM Data Science",
    ],
    competitions: [
        { title: "Network War", organizer: "EWU Telecommunication Club", year: "2024" },
        { title: "IT Olympiad", organizer: "CSE FEST, East West University", year: "2024" },
        { title: "In House Programming Battle", organizer: "EWUCoPC", year: "2022" },
    ],
    projects: [
        {
            title: "Nexus Intelligence",
            subtitle: "Enterprise Multi-Agent AI Platform",
            description: "Built a full-stack enterprise AI platform for secure Q&A across private documents, spreadsheets, and web data.",
            points: [
                "Implemented RAG, multi-agent routing, Pinecone retrieval, feedback memory, JWT authentication, and PII detection.",
            ],
            tech: ["FastAPI", "Next.js", "React", "TypeScript", "OpenAI", "Pinecone", "AWS"],
        },
        {
            title: "HR Policies RAG Chatbot",
            subtitle: "AI-Powered Document Q&A",
            description: "Built a citation-aware chatbot that answers HR policy questions from organizational PDF documents using RAG.",
            points: [
                "Implemented PDF processing, semantic search, vector retrieval, and LLM-based response generation.",
            ],
            tech: ["Python", "FastAPI", "Streamlit", "Pinecone", "Llama 2", "Sentence Transformers"],
        },
        {
            title: "Bangladesh Traffic Flow Dataset",
            subtitle: "Deep Learning Vehicle Detection",
            description: "Developed a computer vision system for vehicle detection and classification under Bangladesh traffic conditions.",
            points: [
                "Implemented YOLO detection with Grad-CAM/EigenCAM-based model interpretation and interactive inference.",
            ],
            tech: ["PyTorch", "YOLO", "OpenCV", "NumPy", "Pandas", "Streamlit", "Gradio"],
        },
        {
            title: "Brain Tumor Detection and Classification",
            subtitle: "MobDenseNet with CBAM Attention",
            description: "Developed a hybrid MobileNetV2â€“DenseNet121 model with CBAM attention for MRI-based brain tumor classification.",
            points: [
                "Applied preprocessing, augmentation, classification, and Grad-CAM for explainable predictions.",
            ],
            tech: ["PyTorch", "MobileNetV2", "DenseNet121", "CBAM", "Grad-CAM", "Streamlit"],
        },
        {
            title: "WhatsUpIn",
            subtitle: "AI-Powered Travel Recommendation Engine",
            description: "Built an AI travel platform that generates personalized itineraries and automates travel-related workflows.",
            points: [
                "Integrated OpenAI, n8n, Google Maps, Google Sheets, and Stripe for end-to-end automation.",
            ],
            tech: ["OpenAI", "n8n", "APIs", "Google Maps", "Google Sheets", "Stripe"],
        },
    ],
    profiles: [
        { label: "Portfolio", url: "https://shah-abdul-mazid-portfolio.vercel.app/home", text: "Portfolio Profile" },
        { label: "GitHub", url: "https://github.com/Shah-Abdul-Mazid", text: "Github Profile" },
        { label: "LinkedIn", url: "https://www.linkedin.com/in/shahabdulmazid", text: "LinkedIn Profile" },
        { label: "Nexus Intelligence", url: "https://ai-rag-project-llm-based.vercel.app/auth/login", text: "Live Demo" },
    ],
    
};
