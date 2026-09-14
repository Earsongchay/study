# Stage 14 — Enterprise Angular

## Goal

Evaluate monorepos, design systems, micro-frontends, platform boundaries, governance, and release strategies using organizational evidence.

## English explanation

Enterprise architecture coordinates many teams and long-lived systems. The main challenge is not file count; it is controlling dependencies, ownership, compatibility, security, and independent change.

A monorepo enables atomic changes, shared tooling, and consistent dependency management. It also needs affected-build tooling, ownership, boundaries, and CI scaling.

A design system combines tokens, accessible components, content standards, documentation, versioning, governance, and adoption support. It is a product, not a component folder.

Micro-frontends allow independently operating teams to deliver bounded UI capabilities independently. They add runtime duplication, version skew, design inconsistency, routing/auth complexity, observability fragmentation, and distributed failure. Choose them only when organizational independence is real and valuable.

Consider two moments in the same codebase. Before any boundary rule exists, a file in one feature folder can reach directly into another feature's internal module, and the TypeScript compiler accepts it without complaint: the module resolves, types check, the build passes, and the import ships to production. Nothing in that pipeline knows the target module was never meant to be a public contract for another team to depend on. After an enforced boundary rule exists, the identical import fails before code review even starts: a static check rejects it at commit or CI time, forcing the two teams to either expose an intentional public API or accept that the dependency does not belong. The compiler was never wrong; it was simply never asked the organizational question.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

Enterprise architecture គ្រប់គ្រងក្រុមច្រើន និង system ដែលរស់យូរ។ បញ្ហាសំខាន់មិនមែន file ច្រើនទេ ប៉ុន្តែ dependency, ownership, compatibility, security និងការកែប្រែឯករាជ្យ។

Monorepo អាចកែ package ច្រើនក្នុង commit មួយ និង share tooling ប៉ុន្តែត្រូវមាន boundary និង CI scaling។ Design system មិនមែន component folder ទេ; វាមាន token, accessibility, docs, version និង governance។ Micro-frontend ជួយ independent team deploy ប៉ុន្តែបង្ក complexity ច្រើន ដូច្នេះប្រើតែពេល organizational need ពិត។

គិតអំពីពេលវេលាពីរផ្សេងគ្នាក្នុង codebase តែមួយ។ មុននឹងមាន boundary rule អនុវត្ត file ក្នុង feature folder មួយអាច import ត្រង់ចូល internal module របស់ feature ផ្សេងទៀត ហើយ TypeScript compiler ទទួលយកដោយគ្មានបញ្ហា៖ module resolve, type check ត្រូវ, build pass ហើយ import នោះចូលដល់ production។ គ្មានអ្វីក្នុង pipeline នោះដឹងថា module គោលដៅមិនដែលមានបំណងធ្វើជា public contract សម្រាប់ team ផ្សេងពឹងផ្អែកនោះទេ។ បន្ទាប់ពី boundary rule ត្រូវបានអនុវត្ត import ដដែលនោះនឹង fail មុន code review ចាប់ផ្តើមផង៖ static check បដិសេធវានៅ commit ឬ CI ដោយបង្ខំឱ្យ team ទាំងពីរ either expose public API ដោយចេតនា ឬ ទទួលស្គាល់ថា dependency នោះមិនត្រូវមាន។ Compiler មិនដែលខុសទេ គ្រាន់តែគ្មាននរណាសួរវាអំពីសំណួរ organizational នេះប៉ុណ្ណោះ។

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

## Example: enforcing module boundaries

```json
// project.json (excerpt) — tag each feature library by owning domain
{
  "tags": ["scope:billing"]
}
```

```json
// .eslintrc.json (excerpt)
{
  "rules": {
    "@nx/enforce-module-boundaries": [
      "error",
      {
        "depConstraints": [
          { "sourceTag": "scope:billing", "onlyDependOnLibsWithTags": ["scope:billing", "scope:shared"] },
          { "sourceTag": "scope:orders", "onlyDependOnLibsWithTags": ["scope:orders", "scope:shared"] }
        ]
      }
    ]
  }
}
```

```ts
// Before the rule exists: this compiles and builds cleanly.
import { OrderInternalsService } from '@app/orders/internal/order-internals.service';
```

```text
// After the rule is added, the identical import fails lint instead:
error  A project tagged with "scope:billing" can only depend on
projects tagged with "scope:billing" or "scope:shared"
  @nx/enforce-module-boundaries
```

- The compiler and bundler only check that types line up and modules resolve; they have no concept of "billing team" versus "orders team," so an architecturally forbidden dependency is invisible to them by design.
- At enterprise scale, dozens of teams touch one repository; without an enforced rule, boundary violations accumulate silently until a change to orders' internals breaks billing in a way nobody planned for or reviewed.
- The lint rule turns an organizational agreement — "these two domains stay decoupled" — into something CI rejects automatically, instead of relying on every reviewer remembering and re-litigating the same convention.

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

## Check yourself

<details>
<summary>Q1: In the enterprise topology, which boundary should exist before the deployment boundary, and why does the order matter?</summary>

The domain boundary should exist before the deployment boundary. Splitting capabilities into separately deployed apps before the domain lines are stable just turns messy coupling into distributed messy coupling, with added runtime, versioning, and integration cost.

</details>

<details>
<summary>Q2: Name two things the monorepo dependency policy explicitly forbids.</summary>

Any two of: a feature deep-importing another feature's internals, the domain/application layer importing an Angular/HTTP implementation detail, or shared code importing a business feature.

</details>

<details>
<summary>Q3: Why is a design system described as "a product, not a component folder"?</summary>

Because it bundles tokens, accessible components, content standards, documentation, versioning, and governance, and needs ongoing adoption support — publishing a component package alone does not give teams a consistent, migratable, supported system.

</details>

<details>
<summary>Q4: What happens when a team adopts independent deployment (e.g., micro-frontends) without independent ownership?</summary>

It becomes extra cost without benefit — you pay for runtime duplication, version skew, and integration complexity without gaining the organizational independence that justified the split in the first place.

</details>

## Review again

Before rereading this stage, explain its core idea out loud in your own words and note exactly where you stall — that gap is what to restudy. Then answer the Check Yourself questions from memory. Revisit this stage again in 1 day, 1 week, and 1 month.

## Completion evidence

Produce an enterprise topology, boundary rules, micro-frontend decision ADR, design-system governance plan, and versioned rollout strategy.

