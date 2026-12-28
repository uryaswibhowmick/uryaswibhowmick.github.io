export const profile = {
  name: "Uryaswi Bhowmick",
  role: "MS student in computer science and research assistant at Northeastern University",
  description:
    "Uryaswi Bhowmick researches AI security and the trustworthiness of large language models at Northeastern University.",
  emails: ["uryaswibhowmick@gmail.com", "bhowmick.u@northeastern.edu"],
  intro: [
    "I study how language models decide what to trust, and what happens when they get it wrong.",
    "I’m a master’s student in computer science at Northeastern, where I work with Prof. Youna Jung on AI security and on AI-generated content that quietly steers people. Next, I want to look inside the models themselves, using interpretability to find out why they act on text they shouldn’t.",
    "Away from work, I love exploring new places, trying new hobbies, and hiking out in Mother Nature. For those who know me: yes, BBC Earth is still my favorite TV channel, and Planet Earth with David Attenborough is still my favorite show. It gives me an idea of what life is beyond the computer screen, and sometimes I add places from it to my bucket list.",
  ],
};

export const links = [
  { label: "GitHub", href: "https://github.com/uryaswibhowmick" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/uryaswi-bhowmick-4669a9226" },
];

export const research = {
  summary:
    "My work sits between people and AI systems. I look at how AI can mislead the people using it, how the systems themselves can be attacked, and how to explain a model’s decisions well enough that someone can question them. Most of the time that means building benchmarks and running careful comparisons.",
  interests: [
    { name: "Human-computer interaction (HCI)", text: "How people read, trust and act on what AI tells them." },
    { name: "Explainable AI (XAI)", text: "Why a model made a decision, in terms people can use." },
    { name: "AI ethics", text: "Where persuasion turns into manipulation, and who it affects." },
    { name: "AI safety and security", text: "How models and their tools fail or get attacked, and how to test for it." },
  ],
};

export const writing = {
  text: "I sometimes write, randomly, about whatever is on my mind. My articles are on",
  places: [
    { label: "Medium", href: "https://medium.com/@uryaswibhowmick" },
    { label: "Substack", href: "https://substack.com/@uryaswibhowmick" },
  ],
};

export const publications = [
  {
    title:
      "Upstream Supply Chain Security in MCP: Structural Limits of SAST and Deployment-Side Defense",
    authors: "Y. Jung, U. Bhowmick",
    venue: "ACM CCS Workshop on Large AI Systems and Models with Privacy and Safety Analysis (LAMPS)",
    year: "2026",
    href: "",
  },
  {
    title:
      "Framecoset: Framework for Risk Assessment and Mitigation of Cognitive Security Threats in Generative AI",
    authors: "Y. Jung et al.",
    venue: "IEEE GAIS",
    year: "2026",
    href: "",
  },
  {
    title: "Cognitive AI-enabled Wearable Interfaces",
    authors: "U. Bhowmick et al.",
    venue: "IJCIT",
    year: "2025",
    href: "https://doi.org/10.24203/5xjf4286",
  },
];

export type Job = { role: string; org: string; dates: string; points: string[] };

export const researchExperience: Job[] = [
  {
    role: "Research Assistant",
    org: "Khoury College, Northeastern University",
    dates: "Sep 2026 – present",
    points: [
      "Leading a study of whether AI models produce cognitively manipulative responses on medical data; designing the test framework, prompts and evaluation criteria (paper in preparation).",
    ],
  },
  {
    role: "Research Apprentice",
    org: "Khoury College, Northeastern University",
    dates: "Jan – May 2026",
    points: [
      "Researched methods to detect cognitive biases in AI-generated multimedia content as part of a responsible-AI initiative.",
      "Co-authored the resulting paper, published at IEEE GAIS; analyzed model outputs and evaluated detection approaches.",
    ],
  },
  {
    role: "Undergraduate Researcher",
    org: "CIEM Innovation Cell",
    dates: "Aug 2024 – Feb 2025",
    points: [
      "Developed an AI agent for smart glasses combining GAN-based avatar generation with LLM-driven motion synthesis.",
      "Optimized model architectures for low-latency inference; co-authored “Cognitive AI-enabled Wearable Interfaces”.",
    ],
  },
  {
    role: "Data Science Researcher",
    org: "SoNNa Lab, IIT Jodhpur",
    dates: "Feb – Jul 2024",
    points: [
      "Fine-tuned BERT, RoBERTa and Llama-7B for multilingual text classification; analyzed performance across languages.",
    ],
  },
];

export const appliedExperience: Job[] = [
  {
    role: "Practicum Team Member",
    org: "Maia, with Northeastern University",
    dates: "Sep 2026 – present",
    points: [
      "Building a benchmark for Maia’s AI system with a student team, turning partner goals into evaluation criteria, test datasets and Python scoring pipelines.",
    ],
  },
  {
    role: "AIoT Intern",
    org: "Sabudh Foundation",
    dates: "Jan – Jul 2025",
    points: [
      "Built Python pipelines, MQTT and cloud-database storage, and dashboards for high-volume, real-time IoT telemetry.",
    ],
  },
];

export const projects = [
  {
    name: "Privacy-Enabled AI Agent",
    note: "3rd place, AWS Hackathon",
    text: "Finds and masks personal information before a prompt reaches the language model.",
    href: "",
  },
  {
    name: "Unified Social Services Application",
    note: "1st place, CCIA Hackathon",
    text: "One intake form that routes people to SNAP, TANF and other programs they may qualify for.",
    href: "",
  },
  {
    name: "Incident Response Bot",
    note: "RAG, FAISS, Gemma",
    text: "A chatbot that answers security-incident questions from a searchable knowledge base.",
    href: "",
  },
  {
    name: "WaveParticle",
    note: "With Yue Li and Suchir Vangaveeti",
    text: "AI characters whose stories move forward as you finish real work.",
    href: "https://waveparticle.app",
  },
];

export const education = [
  { school: "Northeastern University", degree: "MS in Computer Science", dates: "Sep 2025 – Dec 2027" },
  {
    school: "Calcutta Institute of Engineering and Management",
    degree: "BTech in Information Technology",
    dates: "Aug 2020 – Aug 2024",
  },
];

export const community = [
  "Secretary, Women in CyberSecurity (WiCyS) student chapter",
  "President, Arts & Crafts Club",
  "Service-learning teaching assistant, Program Evaluation and Policy Analysis",
  "Khoury Research Apprentice Award, spring 2026",
];

export const skills = [
  ["Research and ML", "LLM evaluation, transformer fine-tuning, NLP, experiment design, AI security, scikit-learn, Pandas"],
  ["LLM systems", "AI agents, RAG, LangChain, prompt engineering, OpenAI and Anthropic APIs, FAISS"],
  ["Engineering", "Python, Java, SQL, FastAPI, Flask, REST APIs, AWS, Docker, CI/CD, Git"],
];
