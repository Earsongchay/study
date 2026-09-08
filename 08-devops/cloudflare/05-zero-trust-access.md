# 05 — Zero Trust and Cloudflare Access

## 1. The problem

Some applications should not be public just because they have a domain:

```text
admin.example.com
grafana.example.com
staging.example.com
jenkins.example.com
```

Traditionally you might expose them publicly and rely only on the app login, or require a company VPN.

Cloudflare Access can put an identity-aware policy **in front of the application**.

```mermaid
flowchart LR
    U[Employee] --> CF[Cloudflare Access]
    CF --> IDP[Google / Microsoft / other IdP]
    IDP --> CF
    CF -->|allowed| T[Cloudflare Tunnel]
    T --> APP[Private admin app]
```

## 2. Defense in depth

Access should normally complement, not replace, application authorization.

```text
Cloudflare Access: "Is this employee allowed to reach the app?"
Application auth:  "What may this user do inside the app?"
```

Example:

```text
Access policy:
  allow only @example.com employees

App authorization:
  finance role can view invoices
  support role cannot
```

## 3. Useful Access policies

Depending on your identity setup, policies can require things like:

- specific email addresses;
- corporate email domain;
- identity-provider groups;
- service tokens for machine-to-machine access;
- additional device/posture conditions in more advanced designs.

## 4. Public app vs internal app

Public customer API:

```text
Customer -> Cloudflare -> API -> application auth
```

Internal operations UI:

```text
Employee -> Access -> Tunnel -> admin UI -> app auth
```

Do not place a customer-facing API behind an employee-only Access policy unless that is actually your intended product.

## 5. Service-to-service access

Humans authenticate interactively. Machines cannot click an SSO page.

For protected machine-to-machine endpoints, use a supported machine identity pattern such as service tokens rather than embedding an employee password into automation.

## 6. Access + Tunnel is powerful

```mermaid
flowchart TD
    INTERNET[Internet]
    INTERNET --> CF[Cloudflare]
    CF --> ACCESS[Access policy]
    ACCESS --> TUNNEL[Tunnel]
    TUNNEL --> INTERNAL[Internal application]
```

This gives two strong properties:

1. the internal app need not be publicly reachable;
2. Cloudflare can reject unauthorized users before requests reach the app.

## 7. What developers often miss

1. Zero Trust means continuously evaluating access, not “trust Cloudflare and ignore app security.”
2. Access authentication and application authorization solve different problems.
3. Machine access should not depend on a human interactive login.
4. Protect staging/admin/monitoring surfaces before they become forgotten internet-facing attack paths.
5. Your identity provider and Cloudflare account become critical infrastructure and need strong MFA/recovery controls.

## Exercises

- [ ] Design an Access policy for `grafana.example.com`.
- [ ] Explain why a second app login may still be useful behind Access.
- [ ] Compare VPN-only access with Access + Tunnel for a browser-based internal tool.
