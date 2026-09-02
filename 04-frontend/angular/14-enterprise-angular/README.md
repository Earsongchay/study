# Stage 14 — Enterprise Angular

## Goal

Evaluate monorepos, design systems, micro-frontends, platform boundaries, governance, and release strategies using organizational evidence.

## English explanation

Enterprise architecture coordinates many teams and long-lived systems. The main challenge is not file count; it is controlling dependencies, ownership, compatibility, security, and independent change.

A monorepo enables atomic changes, shared tooling, and consistent dependency management. It also needs affected-build tooling, ownership, boundaries, and CI scaling.

A design system combines tokens, accessible components, content standards, documentation, versioning, governance, and adoption support. It is a product, not a component folder.

Micro-frontends allow independently operating teams to deliver bounded UI capabilities independently. They add runtime duplication, version skew, design inconsistency, routing/auth complexity, observability fragmentation, and distributed failure. Choose them only when organizational independence is real and valuable.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

Enterprise architecture គ្រប់គ្រងក្រុមច្រើន និង system ដែលរស់យូរ។ បញ្ហាសំខាន់មិនមែន file ច្រើនទេ ប៉ុន្តែ dependency, ownership, compatibility, security និងការកែប្រែឯករាជ្យ។

Monorepo អាចកែ package ច្រើនក្នុង commit មួយ និង share tooling ប៉ុន្តែត្រូវមាន boundary និង CI scaling។ Design system មិនមែន component folder ទេ; វាមាន token, accessibility, docs, version និង governance។ Micro-frontend ជួយ independent team deploy ប៉ុន្តែបង្ក complexity ច្រើន ដូច្នេះប្រើតែពេល organizational need ពិត។

## Enterprise topology

```mermaid
flowchart TD
    P["Platform standards"] --> S["Application shell"]
    P --> D["Design system"]
    P --> O["Observability and CI"]
    S --> A["Appointments capability"]
    S --> B["Billing capability"]
    S --> C["Patient capability"]
    D --> A
    D --> B
    D --> C
```

Capabilities may be libraries in a modular monolith or separately deployed applications. The domain boundary should exist before the deployment boundary.

## Monorepo dependency policy

```text
apps -> feature libraries -> domain/application -> data-access adapters
  \-> shared design system and platform utilities

Forbidden:
- feature A deep-imports feature B internals
- domain imports Angular/HTTP implementation
- shared imports a business feature
```

Enforce this with project tags, lint rules, public APIs, code owners, and CI affected graphs.

## Micro-frontend decision table

| Question | Evidence supporting micro-frontends |
|---|---|
| Team independence | teams own capability, release, on-call, roadmap |
| Deployment need | coordinated releases are a measured bottleneck |
| Boundary quality | domain/API boundary already stable |
| Runtime budget | duplication and integration cost are acceptable |
| Governance | shared auth, design, telemetry, and compatibility exist |
| Failure isolation | shell/remotes have explicit degraded behavior |

If these are missing, prefer a modular Angular application or monorepo libraries.

## Design-system API example

```ts
type ButtonIntent = 'primary' | 'secondary' | 'danger';
type ButtonSize = 'small' | 'medium' | 'large';
```

Expose semantic intent rather than arbitrary product colors. A danger button can change tokens globally while preserving meaning, contrast, and behavior.

## Release and compatibility

- version public libraries semantically;
- publish migration instructions and automated transforms where feasible;
- test consumers before removing deprecated APIs;
- use compatibility windows rather than permanent adapters;
- deploy progressively and observe per capability/version;
- maintain a rollback path for shell and remote compatibility.

## What developers often miss

1. **Micro-frontends solve organizational coupling, not messy components.** Clean the domain boundary first.
2. **Independent deployment without independent ownership is extra cost without benefit.**
3. **Shared dependencies create coordination.** Singleton version conflicts can break runtime integration.
4. **A shell can become a distributed monolith.** Keep business workflows out of the integration layer.
5. **Design-system adoption needs migration and support.** Publishing a package is insufficient.
6. **Monorepo CI must calculate affected work correctly.** Incorrect caching can produce false green builds.
7. **Public API compatibility includes CSS, accessibility, analytics, and behavior**, not only TypeScript types.
8. **Feature flags require ownership and removal dates.** Permanent flags multiply system states.
9. **Cross-app authentication and logout have race/failure cases.** Design them centrally.
10. **Observability needs shared correlation.** Otherwise a user journey disappears across remotes/services.

## Exercises

- [ ] Model three business capabilities and allowed dependencies.
- [ ] Write an ADR choosing modular monolith or micro-frontends.
- [ ] Define design-system governance and deprecation policy.
- [ ] Design degraded behavior when one remote fails to load.
- [ ] Create an affected CI and ownership strategy for a monorepo.

## Interview checks

- When are micro-frontends justified?
- What belongs in an application shell?
- How do you enforce monorepo boundaries?
- Why is a design system a product?
- How do independent deployments remain compatible?

## Completion evidence

Produce an enterprise topology, boundary rules, micro-frontend decision ADR, design-system governance plan, and versioned rollout strategy.

