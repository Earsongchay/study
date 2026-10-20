# AGENTS.md

This file provides guidance to Codex (claude.ai/code) when working with code in this repository.

## What this repository is

This is a personal, English + Khmer bilingual study repository — a knowledge base of staged courses (notes, diagrams, exercises) plus a few small runnable example projects embedded inside course folders. It is not a single application; there is no repo-wide build. Treat each `examples/*` project as its own independently buildable unit.

## Skills

- **study-coach** (`.Codex/skills/study-coach/SKILL.md`) - explains topics and audits/drafts lesson content using research-backed learning techniques (retrieval practice, spaced repetition, interleaving, dual coding, Feynman technique) so material is easier to learn fast and retain. Trigger: `/study-coach`

## Repository organization rules

The canonical structure and conventions are documented in the root `README.md` — read it before restructuring anything. Key rules to preserve when adding or editing content:

- **Organize by subject, not file type.** Keep a topic's diagrams, examples, and exercises together under that topic's folder rather than in a global `diagrams/` or `examples/` folder.
- **One topic has one home.** If a concept belongs to another topic, link to it instead of duplicating the note.
- **Every major topic starts with a `README.md`** answering: what is this, why does it matter, what's already understood, what's next, and where are the notes/exercises/examples.
- **Notes are written in the author's own words**, with sources recorded in a `resources.md` or References section — not pasted from articles.
- **New top-level categories are added only when a subject doesn't fit an existing one** and is large enough to hold several topics.
- Course folders follow a numbered stage pattern (`00-`, `01-`, …) with each stage's `README.md` covering mental model, curriculum position, and exercises — follow the existing numbering convention within a course rather than inserting unnumbered folders.

## Repository layout

```
02-programming/go/                          # Go course, staged 00-18
03-backend/spring-spring-boot/              # Spring & Spring Boot course (bilingual), staged 00-18
03-backend/rabbitmq-redis-kafka/            # RabbitMQ/Redis/Kafka course, staged by track
04-frontend/angular/                        # Angular course, staged 00-16
04-frontend/html/
05-interview/senior-banking-technical-interview/
07-security/owasp-top-10/
08-devops/{cloudflare,nginx}/
09-testing/frontend-testing/                # Vitest/Playwright course, staged 00-15
```

Each course README has a curriculum table linking every stage and a "Runnable code" section pointing at its `examples/` project, if one exists.

## Runnable example projects

There is no root-level build/test command — build/test from inside the specific example directory.

### `03-backend/spring-spring-boot/examples/task-api` (Java 21, Spring Boot 3.5, Maven)
```bash
cd 03-backend/spring-spring-boot/examples/task-api
mvn test              # run all tests
mvn test -Dtest=ClassName#methodName   # run a single test
mvn spring-boot:run   # run the API locally
```
Ports-and-adapters (hexagonal) architecture: Spring stays at the edges around a persistence-agnostic domain. Uses Flyway migrations, PostgreSQL in production, H2 at runtime scope, and Spring Security with an OAuth2 resource server.

### `03-backend/rabbitmq-redis-kafka/examples/spring-messaging-lab` (Java 21, Spring Boot 4.1, Maven)
```bash
cd 03-backend/rabbitmq-redis-kafka/examples/spring-messaging-lab
mvn test
mvn spring-boot:run
```
Integrates RabbitMQ (AMQP), Kafka, and Redis from Spring Boot.

### `09-testing/frontend-testing/examples/react-task-app` (React + TypeScript + Vite, pnpm)
```bash
cd 09-testing/frontend-testing/examples/react-task-app
pnpm install
pnpm test              # Vitest, watch mode
pnpm test:run          # Vitest, single run
pnpm test:run -- path/to/file.test.ts   # run a single test file
pnpm test:coverage     # Vitest with coverage
pnpm test:e2e          # Playwright E2E (all projects)
pnpm test:e2e --project=chromium        # single browser project
pnpm test:e2e:ui       # Playwright UI mode
```
This is the only project with CI: `.github/workflows/frontend-testing-example.yml` runs `pnpm test:run` then Playwright (Chromium) on every push/PR, uploading the Playwright report as an artifact.

## Working in this repo

- When adding lesson content, match the existing stage's tone and format (mental model diagram, English + Khmer where the course is bilingual, curriculum table entry, exercises) rather than introducing a new structure.
- When editing a runnable example, keep changes scoped to that example's own directory and dependency set; these projects are intentionally independent of each other.
