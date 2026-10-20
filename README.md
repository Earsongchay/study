# Study

This repository is my personal knowledge base for studying software engineering and technology. It contains notes, examples, exercises, diagrams, and small projects that turn what I learn into practical knowledge.

The goal is simple: **make every topic easy to find, review, and practise**.

## Folder structure

```text
study/
├── 00-inbox/                 # Unsorted notes and ideas; process regularly
├── 01-foundations/           # Networking, operating systems, Git, algorithms
├── 02-programming/           # Language-specific learning
│   ├── java/
│   ├── javascript/
│   ├── typescript/
│   └── sql/
├── 03-backend/               # APIs, Spring Boot, authentication, messaging
├── 04-frontend/              # HTML, CSS, React, Next.js, accessibility
├── 05-databases/             # PostgreSQL, Redis, modelling, performance
├── 06-architecture/          # Patterns, ADRs, system design, distributed systems
├── 07-security/              # OWASP, OAuth/OIDC, application and cloud security
├── 08-devops/                # Docker, CI/CD, deployment, observability, cloud
├── 09-testing/               # Unit, integration, end-to-end, performance testing
├── 10-ai-data/               # AI, RAG, data engineering, search
├── 11-projects/              # Larger hands-on study projects
├── 12-interview-prep/        # Questions, exercises, and review material
├── 13-soft-skills/           # Thinking, communication, and teamwork
├── resources/                # Shared books, links, cheat sheets, and templates
│   ├── books/
│   ├── links/
│   └── templates/
└── archive/                  # Outdated or completed material kept for reference
```

Add a new top-level category only when a subject does not fit an existing one and is large enough to contain several topics.

## Backend courses

- [Spring and Spring Boot: Zero to Production](03-backend/spring-spring-boot/README.md) — bilingual staged lessons, diagrams, exercises, interview checks, and a runnable hexagonal API.
- [RabbitMQ, Redis, and Kafka: From First Principles to Production](03-backend/rabbitmq-redis-kafka/README.md) — 22 staged lessons, comparison guides, production failure patterns, interview scenarios, and a runnable Spring Boot lab.

## Testing courses

- [Frontend Testing: Vitest, Playwright, Unit, Integration, and E2E](09-testing/frontend-testing/README.md) — staged lessons, practical TypeScript/React examples, framework recipes, CI guidance, runnable code, and interview preparation.

## Reference material

Diagrams and PDF guides, grouped by topic:

- **Foundations:** [Concurrency](01-foundations/concurrency/README.md)
- **Backend:** [Payments](03-backend/payments/README.md) · [API performance](03-backend/api-performance/README.md) · [RabbitMQ diagrams](03-backend/rabbitmq-redis-kafka/01-rabbitmq/README.md#diagrams)
- **Databases:** [Liquibase](05-databases/liquibase/README.md)
- **Architecture:** [Patterns](06-architecture/patterns/README.md) · [FUENI case study](06-architecture/case-studies/fueni/README.md) · [Account deletion](06-architecture/account-deletion/README.md)
- **Security:** [API security](07-security/api-security/README.md) · [Identity and access](07-security/identity-and-access/README.md) · [Security standards](07-security/security-standards/README.md) · [Mobile app security](07-security/mobile-app-security/README.md) · [Supply chain](07-security/supply-chain/README.md) · [SSL/TLS](07-security/tls-ssl/README.md)
- **DevOps:** [Docker](08-devops/docker/README.md) · [Kubernetes](08-devops/kubernetes/README.md) · [Deployment](08-devops/deployment/README.md) · [Backup](08-devops/backup/README.md) · [Mobile app publishing](08-devops/mobile-app-publishing/README.md)
- **Soft skills:** [Thinking and decisions](13-soft-skills/thinking-and-decisions/README.md) · [Communication](13-soft-skills/communication/README.md) · [Teamwork](13-soft-skills/teamwork/README.md)
- **Shared:** [Books](resources/books/README.md) · [Course and article links](resources/links/course-and-article-links.md)

## Standard topic structure

Use this structure for a topic that grows beyond one note:

```text
07-security/owasp-top-10/
├── README.md                 # Topic overview and learning progress
├── notes/                    # Concepts explained in my own words
├── examples/                 # Small, focused code examples
├── exercises/                # Questions and practice tasks
├── labs/                     # Runnable experiments or vulnerable demos
├── diagrams/                 # Source files for diagrams
└── resources.md              # Curated external references
```

Do not create every folder immediately. Start with a `README.md` and add subfolders only when they are needed.

## Organization rules

### 1. Organize by subject, not file type

Keep a Spring Security diagram with the Spring Security topic instead of placing all diagrams from every subject in one global folder.

### 2. One topic has one home

Choose the most relevant folder as the canonical location. Link to it from related topics instead of copying the same note into several folders.

Example: OAuth belongs in `07-security/oauth-oidc/`; a Spring Boot note can link to it.

### 3. Start every major topic with a README

The topic `README.md` should answer:

- What is this topic?
- Why does it matter?
- What do I already understand?
- What should I learn next?
- Where are the notes, exercises, and examples?

### 4. Write notes in my own words

Do not paste an article as a note. Summarize the idea, add an example, and record the source in `resources.md` or a **References** section.

### 5. Keep theory and practice together

For important concepts, aim to include:

- a short explanation;
- a concrete example;
- common mistakes or trade-offs;
- at least one exercise or experiment;
- links to authoritative sources.

### 6. Use the inbox only temporarily

Put quick captures in `00-inbox/`, then move each item to its permanent topic folder. Review the inbox at least once a week. The inbox should not become long-term storage.

### 7. Archive instead of deleting useful history

Move outdated or completed material to `archive/` when it still has learning value. Add a short note explaining why it was archived and link to its replacement when one exists.

### 8. Keep large binaries out of Git

Prefer links for books, videos, installers, generated build files, and large datasets. Only commit assets that are legal to store and genuinely required by the study material.

Never commit passwords, API keys, tokens, personal data, `.env` files, or production data.

## Naming conventions

| Item | Convention | Example |
|---|---|---|
| Folders | lowercase kebab-case | `hexagonal-architecture/` |
| Markdown notes | lowercase kebab-case | `dependency-inversion.md` |
| Topic entry point | uppercase `README.md` | `owasp-top-10/README.md` |
| Ordered lessons | two-digit prefix | `01-introduction.md` |
| ADRs | four-digit prefix | `0001-use-postgresql.md` |
| Dates when needed | ISO format | `2026-08-21-learning-log.md` |
| Code | follow the language convention | `PasswordValidator.java` |

Avoid names such as `note1.md`, `test.md`, `new.md`, `final.md`, and `final-v2.md`. A filename should describe its content without opening it.

## Recommended note template

```markdown
# Topic name

## Summary

Explain the topic in a few sentences using my own words.

## Why it matters

Describe the problem it solves and when it is useful.

## Key concepts

- Concept and explanation

## Example

Add a small example or link to a runnable example.

## Common mistakes and trade-offs

- Mistake, limitation, or decision to remember

## Practice questions

- [ ] Question or task

## References

- [Descriptive source name](https://example.com)

## Review

- Last reviewed: YYYY-MM-DD
- Confidence: learning | comfortable | mastered
```

## Project rules

Each folder inside `11-projects/` should be self-contained:

```text
11-projects/project-name/
├── README.md                 # Goal, scope, setup, and lessons learned
├── docs/                     # Design notes, ADRs, and diagrams
├── src/                      # Source code
├── tests/                    # Automated tests
└── .gitignore                # Project-specific generated files
```

Every project README should include:

- the learning goal;
- the problem and project scope;
- how to run and test it;
- important technical decisions;
- known limitations;
- lessons learned and possible next steps.

## Learning workflow

1. Capture a question or rough note in `00-inbox/`.
2. Find or create its permanent topic folder.
3. Explain the concept in my own words.
4. Add a small example, exercise, or lab.
5. Record reliable references.
6. Update the topic README and learning status.
7. Review and improve the material later.

## Quality checklist

Before considering a topic complete, check that:

- [ ] It is stored in the correct subject folder.
- [ ] Its title and filename clearly describe it.
- [ ] The explanation is written in my own words.
- [ ] Code examples run or are clearly marked as pseudocode.
- [ ] Claims and copied ideas have sources.
- [ ] Related notes are linked rather than duplicated.
- [ ] Secrets, personal data, and generated files are excluded.
- [ ] The topic README points to the important material.
- [ ] The review date and confidence level are current.

## Commit message convention

Use short, focused commit messages:

```text
notes(security): explain OWASP broken access control
example(java): add strategy pattern sample
exercise(database): add index performance lab
project(api): implement cursor pagination
docs: reorganize deployment resources
```

Recommended types: `notes`, `example`, `exercise`, `project`, `docs`, `fix`, and `chore`.

## Guiding principle

Keep the repository **easy to navigate, practical, and maintainable**. A smaller set of useful notes with working examples is better than a large collection of copied material.
