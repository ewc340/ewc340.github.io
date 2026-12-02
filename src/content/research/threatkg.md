---
title: "ThreatKG: An AI-Powered System for Automated Open-Source Cyber Threat Intelligence Gathering and Management"
shortTitle: "ThreatKG"
summary: "An end-to-end system that crawls open-source threat intelligence, extracts entities and relations with NLP models, and builds a security knowledge graph that analysts can explore and query."
affiliation: "UC Berkeley Sunblaze Group × Microsoft Research"
period: "2020 – 2022"
tags: ["Python", "BiLSTM-CRF", "Neo4j", "React", "D3.js", "Flask"]
stats:
  - { value: "143K+", label: "threat reports collected" }
  - { value: "40+", label: "security sources crawled" }
  - { value: "347K+", label: "entities" }
  - { value: "1.7M+", label: "relations" }
  - { value: "95%", label: "entity recognition accuracy" }
publications:
  - title: "ThreatKG: An AI-Powered System for Automated Open-Source Cyber Threat Intelligence Gathering and Management"
    authors: "Peng Gao, Xiaoyuan Liu, Edward Choi, Sibo Ma, Xinyu Yang, Dawn Song"
    venue: "ACM Workshop on Large AI Systems and Models with Privacy and Safety Analysis (LAMPS), co-located with CCS"
    year: 2024
    url: "https://dl.acm.org/doi/10.1145/3689217.3690613"
  - title: "A System for Automated Open-Source Threat Intelligence Gathering and Management"
    authors: "Peng Gao, Xiaoyuan Liu, Edward Choi, Bhavna Soman, Chinmaya Mishra, Kate Farris, Dawn Song"
    venue: "ACM SIGMOD, Demonstrations Track"
    year: 2021
    url: "https://dl.acm.org/doi/10.1145/3448016.3452745"
links:
  paper: "https://dl.acm.org/doi/10.1145/3689217.3690613"
order: 1
---

Security teams depend on open-source cyber threat intelligence (OSCTI): vendor reports,
security blogs, and threat encyclopedias. Most tools only extract low-level indicators
like IPs and file hashes. They miss the higher-level knowledge: which threat actors use
which techniques, against which software, through which vulnerabilities.

ThreatKG closes that gap with a pipeline that runs continuously:

- **Collection.** Multi-threaded crawlers for 40+ major security sites, processing 325+
  reports per second, with checkers that screen out irrelevant content.
- **Extraction.** Source-specific parsers for structured fields, regex rules for
  indicators of compromise, and BiLSTM-CRF models for entities such as malware, threat
  actors, and techniques (95% accuracy), plus dependency parsing to extract relations.
- **Knowledge graph.** Entities and relations stored in a graph database under a
  threat-knowledge ontology, covering 347K+ entities and 1.7M+ relations.
- **Exploration.** A web app (React, D3.js, Flask) for searching and visualizing the
  graph. I led a team of four that built it, and ran onboarding sessions to bring new
  contributors up to speed.

The same knowledge graph later became the foundation for
[ThreatQA](/projects#threatqa), a natural-language question answering system over
threat knowledge.
