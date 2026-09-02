# Stage 13 — Senior Angular Engineering

## Goal

Move from implementing Angular features to improving technical decisions, delivery safety, and the capability of the whole team.

## English explanation

Senior Angular engineering is not memorizing more framework APIs. It is the ability to frame problems, choose reversible designs, manage risk, lead change, diagnose production systems, and help others deliver independently.

A senior engineer connects user impact to technical choices. They clarify constraints before proposing architecture, expose trade-offs, define quality evidence, and know when a simple solution is sufficient.

They optimize the delivery system: repository boundaries, CI feedback, observability, secure defaults, migrations, release strategy, documentation, code review, and mentoring.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

Senior Angular engineer មិនមែនអ្នកចាំ API ច្រើនជាងគេទេ។ គាត់អាចកំណត់ problem, ជ្រើស design ដែលអាចប្តូរវិញ, គ្រប់គ្រង risk, ដឹកនាំ change, diagnose production និងជួយក្រុមឱ្យធ្វើការឯករាជ្យ។

Senior ភ្ជាប់ user impact ទៅ technical decision។ មុនបង្កើត architecture គាត់សួរ constraint, failure mode និង success metric។ គាត់កែលម្អមិនតែ code របស់ខ្លួនទេ ប៉ុន្តែ CI, observability, security, migration, release, documentation និង mentoring។

## Decision process

```mermaid
flowchart TD
    P["Problem and users"] --> C["Constraints and failure modes"]
    C --> O["Smallest viable options"]
    O --> T["Trade-offs and evidence"]
    T --> D["Decision and ADR"]
    D --> R["Rollout and observability"]
    R --> L["Learn and revisit"]
```

## Architecture decision example

```markdown
# ADR-0007: Keep task filters in the URL

## Context
Users need to share, bookmark, refresh, and navigate back to filtered lists.

## Decision
Store status, owner, sort, and cursor in validated query parameters.

## Consequences
- Shared URLs reproduce the view.
- Browser history works naturally.
- Components must parse invalid or old parameter formats safely.
- Sensitive filters must never be placed in URLs.

## Revisit when
Filter state becomes too large, confidential, or cannot be represented stably.
```

## Code review model

Review in this order:

1. product correctness and edge cases;
2. security, privacy, and data integrity;
3. architecture and ownership;
4. failure recovery and observability;
5. tests and maintainability;
6. performance and accessibility;
7. naming and style.

Do not spend review trust on formatting that automated tools can enforce. Ask questions that transfer reasoning, and distinguish blockers from suggestions.

## Migration model

```mermaid
flowchart LR
    I["Inventory"] --> B["Baseline tests and metrics"]
    B --> P["Pilot one slice"]
    P --> M["Migrate incrementally"]
    M --> O["Observe production"]
    O --> C["Clean compatibility layer"]
```

For an Angular upgrade or NgModule-to-standalone migration:

- inventory versions, custom builders, deprecated APIs, and owners;
- establish passing tests, build size, and performance baseline;
- separate required compatibility work from optional refactors;
- pilot a low-risk vertical slice;
- deploy progressively with rollback;
- remove temporary adapters after adoption.

## Incident leadership

1. Protect users and data first.
2. Establish one incident channel and clear roles.
3. Mitigate with rollback, flag, or traffic control.
4. Preserve evidence and build a timeline.
5. Diagnose contributing system conditions, not a person to blame.
6. Add prevention, detection, and response improvements.

## What developers often miss

1. **Architecture is a constraint system, not a diagram.** If nothing enforces boundaries, they will decay.
2. **Reversibility matters under uncertainty.** Prefer decisions that preserve options until evidence is stronger.
3. **A migration is a product project.** It needs capacity, milestones, user risk, and rollback.
4. **Observability must answer user questions.** Technical metrics without journey context may not reveal impact.
5. **Code ownership can become a bottleneck.** Senior engineers should spread knowledge, not guard territory.
6. **A successful incident response includes communication.** Silence increases organizational risk.
7. **Technical debt needs interest and business impact.** A vague cleanup list will not be prioritized.
8. **Standards need an escape process.** Exceptional cases should be documented, reviewed, and temporary when possible.
9. **Mentoring is measured by independence.** Solving every problem personally does not scale.
10. **The best design can still fail rollout.** Feature flags, compatibility, telemetry, and rollback are part of architecture.

## Senior scenario exercises

- [ ] Write an ADR for signals-only state versus NgRx.
- [ ] Plan an Angular 20-to-22 upgrade with rollback.
- [ ] Review a large PR and separate blockers from preferences.
- [ ] Design dashboards for a booking journey, not only HTTP status.
- [ ] Run a mock incident involving stale cached user data.
- [ ] Mentor a junior through diagnosis without taking over the keyboard.

## Interview checks

- Describe a decision you would make reversible and why.
- How do you lead a large Angular migration?
- What do you review before code style?
- How do you prove an architecture boundary is working?
- What makes an effective production post-incident review?

## Completion evidence

Produce an ADR, migration plan, production dashboard specification, incident runbook, and mentoring plan for the capstone application.

