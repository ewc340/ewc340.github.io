export interface Role {
  title: string;
  start: string;
  end: string;
}
export interface Job {
  company: string;
  note?: string;
  location: string;
  roles: Role[];
  highlights: string[];
  stack: string[];
}

export const EXPERIENCE: Job[] = [
  {
    company: "Bubble",
    location: "New York, NY",
    roles: [{ title: "Senior Software Engineer", start: "Jun 2026", end: "Present" }],
    highlights: [
      "Work across projects on the Bubble AI agent, which builds and edits full-stack apps from natural-language prompts.",
      "Built agent verification: after the agent edits an app, it uses Playwright to exercise the running app and check its own changes before handing back to the user.",
    ],
    stack: ["TypeScript", "Node.js", "Playwright", "LLM APIs"],
  },
  {
    company: "Safe Security",
    location: "San Jose, CA",
    roles: [{ title: "Staff Software Engineer", start: "Dec 2025", end: "May 2026" }],
    highlights: [
      "Architected a low-code agentic workflow orchestration platform on Temporal: users compose multi-step DAGs from typed, pluggable nodes with built-in retries and fault tolerance. Its AI nodes cut manual analyst effort by more than half.",
      "Built a self-service Node Library adopted across a 100+ engineer org.",
      "Led the post-acquisition migration of 7+ microservices processing millions of daily payloads into a multi-tenant cloud, with full tenant data isolation and end-to-end OpenTelemetry observability.",
    ],
    stack: ["Go", "Temporal", "AWS", "OpenTelemetry", "Prometheus"],
  },
  {
    company: "Balbix",
    note: "Acquired by Safe Security",
    location: "San Jose, CA",
    roles: [
      { title: "Staff Software Engineer", start: "Nov 2024", end: "Dec 2025" },
      { title: "Senior Software Engineer", start: "Jun 2022", end: "Nov 2024" },
    ],
    highlights: [
      "Designed and shipped BIX, an AI cybersecurity assistant, on a provider-agnostic LLM inference layer with sub-second time to first token.",
      "Built a Kafka-based streaming pipeline enriching 2M+ daily payloads across 2B+ entity records at sub-second per-record latency, autoscaled on Kubernetes.",
      "Rebuilt ingestion into a reusable connector framework, cutting sync times from days to hours and new connector development time by 80%.",
    ],
    stack: ["Python", "Kafka", "Kubernetes", "Airflow", "PostgreSQL", "Elasticsearch"],
  },
  {
    company: "Passfolio",
    location: "San Francisco, CA",
    roles: [{ title: "Software Engineer", start: "May 2019", end: "May 2022" }],
    highlights: [
      "Engineered crypto fee processing and clearing-broker webhooks with idempotency safeguards across $500M+ in trading volume for 150K+ international users.",
      "Built an event-driven notification pipeline on Google Pub/Sub for order fills, tax documents, and transactional email.",
    ],
    stack: ["Node.js", "PostgreSQL", "Redis", "GCP", "React Native"],
  },
  {
    company: "UC Berkeley Sunblaze Group + Microsoft Research",
    location: "Berkeley, CA",
    roles: [{ title: "Graduate / Undergraduate Security Researcher", start: "Jan 2020", end: "May 2022" }],
    highlights: [
      "Built ThreatKG, an automated threat-intelligence knowledge graph, and led the team that built its web app.",
    ],
    stack: ["Python", "PyTorch", "Neo4j", "React", "D3.js"],
  },
];

export const EDUCATION = [
  {
    school: "University of California, Berkeley",
    degree: "M.S., Electrical Engineering & Computer Science",
    detail: "Research advisor: Dawn Song",
    years: "2021 – 2022",
  },
  {
    school: "University of California, Berkeley",
    degree: "B.A., Computer Science",
    years: "2017 – 2021",
  },
];

export const SKILLS: Record<string, string[]> = {
  Languages: ["Go", "Python", "TypeScript", "SQL", "Java", "C"],
  "AI / LLM": ["LangChain", "Pydantic AI", "AWS Bedrock", "Langfuse", "Claude Code", "Cursor"],
  Infrastructure: ["AWS", "GCP", "Kubernetes", "Docker", "Kafka", "Airflow", "Temporal", "OpenTofu"],
  Data: ["PostgreSQL", "Redis", "Elasticsearch", "Snowflake", "Prometheus", "OpenTelemetry"],
};
