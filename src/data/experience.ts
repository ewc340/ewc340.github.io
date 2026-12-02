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
    location: "Remote (Los Angeles, CA)",
    roles: [{ title: "Senior Software Engineer, AI", start: "Jun 2026", end: "Present" }],
    highlights: [
      "Designed and owned a self-correcting loop for Bubble's AI app-building agent (6M users). After each edit, the agent tests the app in a real browser with Playwright tests it writes itself, and when a test fails it uses the failure to fix its edit and retest. It catches about 60% of broken edits across thousands of production traces.",
      "Moved those browsers into their own autoscaling ECS service (Terraform), so browser capacity scales separately from the agent, cutting agent-worker memory 20–30%.",
      "Built the Braintrust eval framework behind the agent's model and prompt decisions, and used it to move from Claude Sonnet 4.6 to 5 with no quality drop: about 40% lower latency and 20% fewer tokens.",
      "Cut agent latency up to 50% by generating edits in parallel, and cut LLM calls 90%+ on repeated UI with a tool that copies components along with their backend workflows.",
    ],
    stack: ["TypeScript", "Playwright", "Braintrust", "AWS ECS", "Terraform", "Claude"],
  },
  {
    company: "Balbix",
    note: "Acquired by Safe Security",
    location: "San Jose, CA",
    roles: [
      { title: "Staff Software Engineer", start: "Nov 2024", end: "May 2026" },
      { title: "Senior Software Engineer", start: "Jun 2022", end: "Nov 2024" },
    ],
    highlights: [
      "Architected an internal agentic workflow platform on self-hosted Temporal running third-party-risk workflows like vendor onboarding at 50K+ executions an hour. It mixes rule-based security steps with AI decisions and analyst approvals, cutting analyst effort by more than half.",
      "Designed its node library so engineers build new workflows by wrapping existing APIs as typed, reusable nodes, and wrote the guide used to onboard 100+ engineers.",
      "Drove the post-acquisition move of 7+ microservices onto per-tenant AWS infrastructure and a GitHub monorepo with CI/CD, tracing and alerting.",
      "Built a connector SDK that cut new-connector development time 80% and sync times from days to hours.",
      "Designed and shipped BIX, an AI security assistant that answers risk questions in plain language, with sub-second time to first token.",
      "Built a Kafka pipeline enriching 2M+ daily payloads across 2B+ entity records at sub-second latency, autoscaled on Kubernetes.",
      "Built a ticketing and remediation platform adopted by 50+ enterprise customers.",
    ],
    stack: ["Go", "Temporal", "Python", "Kafka", "Kubernetes", "AWS", "Airflow", "OpenTelemetry"],
  },
  {
    company: "Passfolio",
    location: "San Francisco, CA",
    roles: [{ title: "Software Engineer (intern, part-time during school)", start: "May 2019", end: "May 2022" }],
    highlights: [
      "Built crypto fee processing and idempotent clearing-broker webhooks driving $8K+ weekly revenue on $500M+ trading volume, for 150K+ international users.",
      "Built an event-driven notification pipeline on Pub/Sub for order fills, tax documents and emails across thousands of daily trades.",
    ],
    stack: ["Node.js", "PostgreSQL", "Redis", "GCP"],
  },
  {
    company: "UC Berkeley Sunblaze Group + Microsoft Research",
    location: "Berkeley, CA",
    roles: [{ title: "Graduate / Undergraduate Security Researcher", start: "Jan 2020", end: "May 2022" }],
    highlights: [
      "Built ThreatKG with Microsoft Research, turning scattered threat-intelligence reports into a searchable knowledge graph: 143K+ reports crawled, entities extracted at 95% accuracy, and a team of 4 led on the web app.",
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
  Languages: ["Go", "Python", "TypeScript", "Java", "SQL"],
  "AI / LLM": ["LangGraph", "Braintrust", "Turbopuffer", "Claude", "GPT", "LangChain", "Pydantic AI", "AWS Bedrock", "Langfuse"],
  "Agentic coding & testing": ["Claude Code", "Cursor", "Playwright"],
  Infrastructure: ["Temporal", "AWS", "GCP", "Kubernetes", "Docker", "Terraform", "GitHub Actions", "Kafka", "Airflow", "OpenTofu"],
  Data: ["PostgreSQL", "Redis", "Elasticsearch", "Snowflake", "Prometheus", "OpenTelemetry"],
};
