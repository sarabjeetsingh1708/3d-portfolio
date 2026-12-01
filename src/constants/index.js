import { headstarter, amazon, microbiome, hcd, ets } from "../assets/images";
import {
    contact,
    risc,
    git,
    github,
    javascript,
    linkedin,
    mongodb,
    mysql,
    nodejs,
    cpp,
    java,
    react,
    sigchi,
    angrybirds,
    python,
    c,
    tailwindcss,
    typescript,
    springboot,
    fastapi,
    docker,
    postman,
    firebase,
    postgresql,
    linux
} from "../assets/icons";

export const skillGroups = [
    {
        title: "Languages",
        skills: [
            { name: "Java", imageUrl: java },
            { name: "Python", imageUrl: python },
            { name: "C++", imageUrl: cpp },
            { name: "C", imageUrl: c },
            { name: "JavaScript", imageUrl: javascript },
            { name: "TypeScript", imageUrl: typescript },
            { name: "SQL", imageUrl: mysql },
        ],
    },
    {
        title: "Frameworks & Tools",
        skills: [
            { name: "Spring Boot", imageUrl: springboot },
            { name: "React", imageUrl: react },
            { name: "Node.js", imageUrl: nodejs },
            { name: "FastAPI", imageUrl: fastapi },
            { name: "Docker", imageUrl: docker },
            { name: "Tailwind CSS", imageUrl: tailwindcss },
            { name: "Git", imageUrl: git },
            { name: "GitHub", imageUrl: github },
            { name: "Postman", imageUrl: postman },
            { name: "Firebase", imageUrl: firebase },
        ],
    },
    {
        title: "Databases",
        skills: [
            { name: "MongoDB", imageUrl: mongodb },
            { name: "PostgreSQL", imageUrl: postgresql },
            { name: "Qdrant" },
        ],
    },
    {
        title: "Platforms",
        skills: [
            { name: "Linux", imageUrl: linux },
            { name: "Windows" },
        ],
    },
];

export const coreConcepts = [
    "Data Structures & Algorithms",
    "Object-Oriented Programming",
    "REST APIs",
    "Operating Systems",
    "Distributed Systems",
    "Database Indexing",
    "CI/CD",
];

export const education = [
    {
        school: "Indraprastha Institute of Information Technology, Delhi (IIIT-Delhi)",
        degree: "B.Tech in Computer Science and Design",
        date: "2023 - 2027",
        location: "Delhi, India",
        details: [
            "SGPA (6th semester): 8",
            "Relevant coursework: Data Structures & Algorithms, Operating Systems, Database Systems, Computer Organization, Software Engineering, Human-Computer Interaction",
        ],
    },
    {
        school: "Bal Bharati Public School, Ganga Ram Branch",
        degree: "CBSE Class XII & Class X",
        date: "2021 - 2023",
        location: "Delhi, India",
        details: [
            "Class XII: 85.8% (2023)",
            "Class X: 84.8% (2021)",
        ],
    },
];

export const achievements = [
    "Selected for Amazon ML Summer School (AMLSS) 2026 among 3,000 candidates selected from 134,421 applicants nationwide.",
    "Ranked in the top 10% of individual participants nationwide at the Goldman Sachs India Hackathon 2026.",
];

export const certifications = [
    {
        name: "Machine Learning Specialization",
        issuer: "DeepLearning.AI & Stanford University",
        link: "https://www.coursera.org/account/accomplishments/specialization/3H36E4WLJA4X",
    },
    {
        name: "Backend Web Development using Node.js & MongoDB",
        issuer: "Google Developer Student Clubs",
        link: "https://www.cert.devtown.in/verify/rSUKh",
    },
];

export const leadership = [
    { role: "Coordinator", org: "Finnexia, Finance Club of IIIT-Delhi", date: "2023 - Present" },
    { role: "Webmaster", org: "ACM Student Chapter, IIIT Delhi", date: "2024 - Present" },
    { role: "Full Stack Web Developer", org: "Human-Centered Design, IIIT Delhi", date: "2025 - Present" },
];

export const experiences = [
    {
        title: "Amazon ML Summer School 2026",
        company_name: "Amazon",
        icon: amazon,
        iconSize: "85%",
        iconBg: "#ffffff",
        date: "2026",
        points: [
            "Selected for Amazon ML Summer School (AMLSS) 2026 among 3,000 candidates chosen from 134,421 applicants nationwide.",
        ],
    },
    {
        title: "Undergraduate Researcher",
        company_name: "MicroBiome Informatics Lab, IIIT Delhi",
        icon: microbiome,
        iconSize: "88%",
        iconBg: "#ffffff",
        date: "Aug 2025 - Present",
        points: [
            "Developing MiFRiX, a distributed microbiome risk assessment platform processing 10k+ biological samples.",
            "Engineered FastAPI backend pipelines for parallel data processing, reducing execution time by 40%.",
            "Built fault-tolerant ML workflows and optimized indexing/caching, achieving <120ms API response time under concurrent load.",
            "Tech Stack: Python, FastAPI, React.js, SQL, ML Pipelines.",
        ],
    },
    {
        title: "IIITD HCD Website Developer",
        company_name: "Human-Centered Design, IIIT Delhi",
        icon: hcd,
        iconSize: "75%",
        iconBg: "#1f1f44",
        date: "Jul 2025 - Aug 2025",
        points: [
            "Led full-stack development of the official HCD website, improving page load performance by 35%.",
            "Built RESTful APIs with optimized MongoDB indexing, reducing query time by 30%.",
            "Designed stateless services for horizontal scaling and integrated Strapi CMS for content management.",
            "Tech Stack: Node.js, MongoDB, React.js, RESTful APIs, Strapi CMS.",
        ],
    },
    {
        title: "Intern (Tech)",
        company_name: "ETS Assessment Services Pvt. Ltd.",
        icon: ets,
        iconSize: "70%",
        iconBg: "#1a212b",
        date: "May 2025 - Jul 2025",
        points: [
            "Developed multi-tier backend services using Spring Boot and Java for an EdTech platform serving 1k+ users.",
            "Automated workflows using N8N, reducing manual processing effort by 30%.",
            "Optimized SQL queries, improving data retrieval efficiency by 25%, with reliable production transaction handling.",
            "Tech Stack: Java, Spring Boot, SQL, N8N, RESTful APIs.",
        ],
    },
    {
        title: "Webmaster",
        company_name: "ACM SIGCHI Student Chapter, IIIT Delhi",
        icon: sigchi,
        iconBg: "#d0f4de",
        date: "Dec 2024 - Jan 2025",
        points: [
            "Reduced website load time by 25% through optimized asset loading and improved UI responsiveness across devices.",
            "Tech Stack: React.js, Tailwind CSS, Performance Optimization.",
        ],
    },
    {
        title: "Software Engineering Fellow",
        company_name: "Headstarter AI, Virtual",
        icon: headstarter,
        iconBg: "#accbe1",
        date: "Jul 2024 - Aug 2024",
        points: [
            "Implemented distributed authentication and real-time database synchronization, reducing latency by 20%.",
            "Improved system throughput through load balancing and optimized database queries for high-concurrency scenarios.",
            "Tech Stack: React, Node.js, Firebase, Python, GitHub.",
        ],
    },
];

export const socialLinks = [
    {
        name: 'Contact',
        iconUrl: contact,
        link: '/contact',
    },
    {
        name: 'GitHub',
        iconUrl: github,
        link: 'https://github.com/sarabjeetsingh1708',
    },
    {
        name: 'LinkedIn',
        iconUrl: linkedin,
        link: 'https://www.linkedin.com/in/sarabjeet-singh-a352802b0/',
    }
];

export const projects = [
    {
        iconUrl: python,
        theme: 'btn-back-blue',
        name: 'Adaptive RAG',
        tech: ['Python', 'FastAPI', 'Qdrant', 'Gemini', 'Sentence-Transformers', 'SQLite', 'Docker'],
        description: 'A production-grade RAG system with self-evaluating retrieval, automatic query rewriting, semantic chunking and hallucination detection. LLM-as-judge retrieval grading improved faithfulness by 35% and context recall by 36% over a naive RAG baseline, with a Dockerized FastAPI backend and 41 automated tests.',
        link: 'https://github.com/sarabjeetsingh1708/adaptive-rag/tree/main',
    },
    {
        iconUrl: typescript,
        theme: 'btn-back-orange',
        name: 'AwaazPe - Agentic Voice Payments',
        tech: ['React Native', 'Expo', 'Node.js', 'TypeScript', 'LLaMA 3', 'Sarvam AI', 'SSE'],
        description: 'An agentic AI payment system that uses LLaMA 3 to understand multilingual voice commands and run multi-step UPI workflows, with Sarvam AI speech for Hindi and regional languages and <200ms voice-to-action latency over SSE.',
        link: 'https://github.com/sarabjeetsingh1708/Voicepay-daidp/tree/fresh-start',
    },
    {
        iconUrl: mysql,
        theme: 'btn-back-black',
        name: 'Multi-Chatbot Interaction Platform',
        tech: ['Python', 'React.js', 'SQL', 'REST APIs', 'WebSockets'],
        description: 'A distributed conversational AI platform handling 5k+ requests/day, with <100ms responses through optimized indexing, async WebSocket messaging and load-balanced ML inference.',
        link: 'https://github.com/sarabjeetsingh1708/dbms',
    },
    {
        iconUrl: risc,
        theme: 'btn-back-red',
        name: 'RISC-V 32I Assembler & Simulator',
        tech: ['Python', 'Algorithms', 'Data Structures', 'Compiler Design'],
        description: 'A multi-pass assembler and cycle-accurate simulator supporting 40+ RISC-V instructions, with O(n) parsing and symbol resolution and a simulated CPU pipeline and memory hierarchy for instruction-level visualization.',
        link: 'https://github.com/COsimulator/COproject',
    },
    {
        iconUrl: nodejs,
        theme: 'btn-back-green',
        name: 'IIITD HCD Website',
        tech: ['Node.js', 'MongoDB', 'React.js', 'REST APIs', 'Strapi CMS'],
        description: 'The official Human-Centered Design website for IIIT Delhi, built with React, Node.js, MongoDB and Strapi CMS.',
        link: 'https://hcd.iiitd.ac.in/',
    },
    {
        iconUrl: sigchi,
        theme: 'btn-back-blue',
        name: 'ACM SIGCHI IIITD Website',
        tech: ['React.js', 'Tailwind CSS', 'Vite', 'GSAP'],
        description: 'Developed a responsive and animated website for the ACM SIGCHI IIITD chapter using React.js, Tailwind CSS, Vite, and GSAP.',
        link: 'https://sigchi.iiitd.ac.in/',
    },
    {
        iconUrl: angrybirds,
        theme: 'btn-back-pink',
        name: 'Angry Birds Clone',
        tech: ['Java', 'LibGDX'],
        description: 'A physics-based 2D game built using Java and LibGDX, incorporating bird abilities, power-ups, and level progression.',
        link: 'https://github.com/sarabjeetsingh1708/game',
    }
];