# Lesson 07 — Production Project

## Goal

Build a production-shaped appointment API where Chi improves HTTP composition but does not own the architecture.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

Project នេះប្រើ Chi សម្រាប់រៀប route និង middleware ប៉ុណ្ណោះ។ Booking rule, authorization, transaction, idempotency និង database constraint នៅក្នុង application/domain/infrastructure boundary ដែលច្បាស់។ គោលដៅគឺអាចប្ដូរ router ដោយមិន rewrite business logic។

## Project capabilities

- public doctor profile/search callback endpoints;
- authenticated patient appointment routes;
- authenticated doctor schedule and manual-patient booking routes;
- registered and unregistered patient booking references;
- venue-timezone snapshot with appointment UTC instant;
- conflict-safe creation using database constraints and transactions;
- idempotency keys for retryable commands;
- strict DTOs and stable error codes;
- request cancellation, timeouts, graceful shutdown;
- logs, metrics, traces, health, and protected profiling;
- unit, router, integration, race, fuzz, and load tests.

## Architecture

```mermaid
flowchart TD
    ROOT["Root Chi router"] --> PUB["Public routes"]
    ROOT --> PAT["Patient routes"]
    ROOT --> DOC["Doctor routes"]
    PAT --> APP["Booking application service"]
    DOC --> APP
    APP --> DOM["Booking rules"]
    APP --> REPO["Appointment repository port"]
    PG["Postgres + constraints"] --> REPO
```

## Suggested structure

```text
cmd/api/main.go
internal/
├── appointment/
│   ├── model.go
│   ├── service.go
│   ├── errors.go
│   └── httpapi/
│       ├── routes.go
│       ├── handler.go
│       ├── request.go
│       └── response.go
├── patient/
├── doctor/
├── auth/
├── platformhttp/
├── postgres/
└── telemetry/
migrations/
integration/
```

## Build order

1. write invariants and HTTP examples;
2. implement/test pure booking rules;
3. define service commands and errors;
4. build in-memory repository and `net/http` handlers;
5. compose routes with Chi;
6. add Postgres transaction and conflict constraint;
7. add authentication and object authorization;
8. add telemetry, timeouts, shutdown, and load tests;
9. document rollout, migrations, and rollback.

## Key scenario

Two requests try to reserve the same doctor/time. Both may pass a preliminary availability read. The database constraint/transaction allows only one to commit. The loser maps to a stable 409 conflict. The same idempotency key replays the original result rather than creating another appointment.

## What developers often miss

1. A per-process mutex cannot protect multiple replicas.
2. Redis locks are not a substitute for the final database invariant without careful design.
3. Chi middleware should not open a database transaction for every request blindly.
4. Idempotency records and business writes need a consistent transaction strategy.
5. Store instants in UTC and preserve the venue IANA zone/snapshot needed for display/audit.
6. Doctor-created patients require a deliberate later account-linking policy.
7. Sensitive logs and metrics must not include patient identity or notes.
8. A capstone is incomplete without failure tests and operational behavior.

## Completion evidence

- [ ] Two concurrent bookings produce one success and one conflict.
- [ ] Repeating one idempotency key returns the same outcome.
- [ ] Cancelling the client cancels database/downstream work.
- [ ] Doctor A cannot access Doctor B's protected record.
- [ ] Shutdown drains requests inside the deployment grace period.
- [ ] Route metrics contain patterns, not IDs.
- [ ] The application service tests import neither Chi nor `net/http`.
