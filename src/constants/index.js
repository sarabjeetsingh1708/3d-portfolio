import { headstarter, amazon, microbiome, hcd, ets } from "../assets/images";
import {
    contact,
    css,
    risc,
    express,
    git,
    github,
    html,
    javascript,
    linkedin,
    mongodb,
    mysql,
    nextjs,
    nodejs,
    cpp,
    java,
    react,
    sigchi,
    angrybirds,
    python,
    c,
    tailwindcss,
    typescript
} from "../assets/icons";

export const skills = [
    {
        imageUrl: css,
        name: "CSS",
        type: "Frontend",
    },
    {
        imageUrl: express,
        name: "Express",
        type: "Backend",
    },
    {
        imageUrl: git,
        name: "Git",
        type: "Version Control",
    },
    {
        imageUrl: github,
        name: "GitHub",
        type: "Version Control",
    },
    {
        imageUrl: html,
        name: "HTML",
        type: "Frontend",
    },
    {
        imageUrl: javascript,
        name: "JavaScript",
        type: "Frontend",
    },
    {
        imageUrl: mongodb,
        name: "MongoDB",
        type: "Database",
    },
    {
        imageUrl: mysql,
        name: "SQL",
        type: "Database",
    },
    {
        imageUrl: nextjs,
        name: "Next.js",
        type: "Frontend",
    },
    {
        imageUrl: nodejs,
        name: "Node.js",
        type: "Backend",
    },
    {
        imageUrl: react,
        name: "React",
        type: "Frontend",
    },
    {
        imageUrl: tailwindcss,
        name: "Tailwind CSS",
        type: "Frontend",
    },
    {
        imageUrl: typescript,
        name: "TypeScript",
        type: "Frontend",
    },
    {
        imageUrl: python,
        name: "Python",
        type: "Programming Language",
    },
    {
        imageUrl: c,
        name: "C",
        type: "Programming Language",
    },
    {
        imageUrl: cpp,
        name: "C++",
        type: "Programming Language",
    },
    {
        imageUrl: java,
        name: "Java",
        type: "Programming Language",
    }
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
        iconSize: "100%",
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
        link: '/Contact',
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
        description: 'A self-improving retrieval system with query rewriting, semantic chunking and hallucination detection. LLM-as-judge grading improved faithfulness by 35% and context recall by 36% over a naive RAG baseline. Built with FastAPI, Qdrant, Gemini and Docker.',
        link: 'https://github.com/sarabjeetsingh1708/adaptive-rag/tree/main',
    },
    {
        iconUrl: typescript,
        theme: 'btn-back-orange',
        name: 'AwaazPe - Agentic Voice Payments',
        description: 'An agentic AI payment system that uses LLaMA 3 to understand multilingual voice commands and run multi-step UPI workflows, with Sarvam AI speech for Hindi and regional languages and <200ms voice-to-action latency over SSE.',
        link: 'https://github.com/sarabjeetsingh1708/Voicepay-daidp/tree/fresh-start',
    },
    {
        iconUrl: mysql,
        theme: 'btn-back-black',
        name: 'Multi-Chatbot Interaction Platform',
        description: 'A distributed conversational AI platform handling 5k+ requests/day, with <100ms responses through optimized indexing, async WebSocket messaging and load-balanced ML inference.',
        link: 'https://github.com/sarabjeetsingh1708/dbms',
    },
    {
        iconUrl: risc,
        theme: 'btn-back-red',
        name: 'RISC-V 32I Assembler & Simulator',
        description: 'A multi-pass assembler and cycle-accurate simulator supporting 40+ RISC-V instructions, with O(n) parsing and symbol resolution and a simulated CPU pipeline and memory hierarchy.',
        link: 'https://github.com/COsimulator/COproject',
    },
    {
        iconUrl: nodejs,
        theme: 'btn-back-green',
        name: 'IIITD HCD Website',
        description: 'The official Human-Centered Design website for IIIT Delhi, built with React, Node.js, MongoDB and Strapi CMS.',
        link: 'https://hcd.iiitd.ac.in/',
    },
    {
        iconUrl: sigchi,
        theme: 'btn-back-blue',
        name: 'ACM SIGCHI IIITD Website',
        description: 'Developed a responsive and animated website for the ACM SIGCHI IIITD chapter using React.js, Tailwind CSS, Vite, and GSAP.',
        link: 'https://sigchi.iiitd.ac.in/',
    },
    {
        iconUrl: angrybirds,
        theme: 'btn-back-pink',
        name: 'Angry Birds Clone',
        description: 'A physics-based 2D game built using Java and LibGDX, incorporating bird abilities, power-ups, and level progression.',
        link: 'https://github.com/sarabjeetsingh1708/game',
    }
];