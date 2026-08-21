# OWASP Top 10:2025 — English and Khmer Guide

> A bilingual introduction to the most important web application security risk categories.

## Learning goals

After studying this note, I should be able to:

- explain what OWASP and the OWASP Top 10 are;
- recognize each OWASP Top 10:2025 risk;
- give a simple example of each risk;
- choose basic prevention measures;
- understand that the Top 10 is a starting point, not a complete security checklist.

## 1. What is OWASP?

**English:** OWASP stands for **Open Worldwide Application Security Project**. It is a nonprofit foundation and open community that provides free resources for improving software security.

**ខ្មែរ:** OWASP ជាអក្សរកាត់នៃ **Open Worldwide Application Security Project**។ វាជាមូលនិធិមិនរកប្រាក់ចំណេញ និងជាសហគមន៍បើកចំហ ដែលផ្តល់ឯកសារ ឧបករណ៍ និងការណែនាំឥតគិតថ្លៃ ដើម្បីជួយបង្កើនសុវត្ថិភាពកម្មវិធី។

## 2. What is the OWASP Top 10?

**English:** The OWASP Top 10 is an awareness document describing ten major categories of web application security risk. It helps developers, testers, architects, and organizations recognize common security problems and improve how they design and build software.

**ខ្មែរ:** OWASP Top 10 គឺជាឯកសារសម្រាប់បង្កើនការយល់ដឹង ដែលពិពណ៌នាអំពីហានិភ័យសុវត្ថិភាពសំខាន់ៗចំនួន ១០ ប្រភេទក្នុង Web Application។ វាជួយឱ្យ Developer, Tester, Architect និងស្ថាប័ននានា ស្គាល់បញ្ហាសុវត្ថិភាពដែលកើតញឹកញាប់ និងកែលម្អរបៀបរចនា និងអភិវឌ្ឍកម្មវិធី។

The current official release is **OWASP Top 10:2025**. It is different from the older 2021 list, so always include the edition when discussing a category.

> Important: the list contains **risk categories**, not exactly ten individual bugs. Each category can contain many weaknesses called CWEs (Common Weakness Enumerations).

## 3. Three words to understand first

| Term | English meaning | អត្ថន័យជាភាសាខ្មែរ |
|---|---|---|
| Asset | Something valuable, such as patient data or an account | អ្វីមួយដែលមានតម្លៃ ដូចជាទិន្នន័យអ្នកជំងឺ ឬគណនី |
| Threat | Something that may cause harm | អ្វីមួយដែលអាចបង្កគ្រោះថ្នាក់ |
| Vulnerability | A weakness that can be exploited | ចំណុចខ្សោយដែលអាចត្រូវបានវាយប្រហារ |
| Risk | The likelihood and impact of a threat exploiting a vulnerability | លទ្ធភាព និងផលប៉ះពាល់ នៅពេល Threat ប្រើប្រាស់ Vulnerability |

Example:

- **Asset:** a patient's medical record.
- **Threat:** an attacker wants to steal the record.
- **Vulnerability:** the API does not check record ownership.
- **Risk:** the attacker may read private medical information, causing harm and legal consequences.

## 4. OWASP Top 10:2025 at a glance

| Rank | Category | Simple meaning |
|---|---|---|
| A01 | Broken Access Control | Users can do or access things they should not |
| A02 | Security Misconfiguration | Security settings are missing or unsafe |
| A03 | Software Supply Chain Failures | Dependencies, build systems, or update processes are compromised |
| A04 | Cryptographic Failures | Sensitive data is not protected correctly |
| A05 | Injection | Untrusted input becomes part of a command or query |
| A06 | Insecure Design | The system was designed without necessary security controls |
| A07 | Authentication Failures | The system does not verify identity safely |
| A08 | Software or Data Integrity Failures | Software or data is trusted without verifying it is genuine and unchanged |
| A09 | Security Logging and Alerting Failures | Attacks are not recorded, detected, or reported properly |
| A10 | Mishandling of Exceptional Conditions | Errors, resource shortages, or unexpected states are handled unsafely |

---

## A01: Broken Access Control

### English

Access control decides **what an authenticated user is allowed to do**. It is broken when a user can read, create, update, or delete something outside their permission.

Authentication and authorization are different:

- **Authentication:** Who are you?
- **Authorization:** What are you allowed to do?

### ខ្មែរ

Access Control កំណត់ថា **អ្នកប្រើដែលបាន Login រួច អាចធ្វើអ្វីបានខ្លះ**។ វាខូចនៅពេលអ្នកប្រើអាចមើល បង្កើត កែប្រែ ឬលុបទិន្នន័យដែលខ្លួនគ្មានសិទ្ធិ។

Authentication និង Authorization ខុសគ្នា៖

- **Authentication:** តើអ្នកជានរណា?
- **Authorization:** តើអ្នកមានសិទ្ធិធ្វើអ្វីខ្លះ?

### Example

A patient requests:

```http
GET /api/patients/100/appointments
```

They change `100` to `101` and can see another patient's appointments. The user is logged in, but the server failed to verify ownership. This is often called **IDOR/BOLA**.

### Prevent it

- Deny access by default.
- Check authorization on the server for every protected request.
- Verify record ownership or tenant membership; never trust an ID from the client.
- Use least privilege for users and services.
- Add automated tests for user, admin, ownership, and cross-tenant boundaries.

**Remember:** hiding an admin button in the frontend is not access control. The API must enforce it.

---

## A02: Security Misconfiguration

### English

Security misconfiguration happens when an application, framework, server, database, cloud service, or container uses unsafe settings. The code may be correct while the environment remains exposed.

### ខ្មែរ

Security Misconfiguration កើតឡើងនៅពេល Application, Framework, Server, Database, Cloud Service ឬ Container ប្រើការកំណត់ដែលមិនមានសុវត្ថិភាព។ Code អាចត្រឹមត្រូវ ប៉ុន្តែ Environment នៅតែអាចត្រូវបានវាយប្រហារ។

### Examples

- Production returns full stack traces and database errors.
- A default admin password is still active.
- A storage bucket containing documents is public.
- Unnecessary ports or management endpoints are exposed.
- CORS allows untrusted origins with credentials.

### Prevent it

- Use secure, repeatable configuration for every environment.
- Remove defaults, sample apps, unused services, and unnecessary features.
- Disable debug mode and detailed errors in production.
- Apply security headers and strict CORS rules.
- Regularly scan configuration and cloud permissions.
- Keep secrets outside source code and rotate them safely.

---

## A03: Software Supply Chain Failures

### English

Modern applications depend on packages, build tools, container images, CI/CD systems, and external vendors. A supply-chain failure happens when one of these sources is vulnerable, malicious, tampered with, or cannot be trusted.

### ខ្មែរ

Application សម័យទំនើបពឹងផ្អែកលើ Package, Build Tool, Container Image, CI/CD និង Vendor ខាងក្រៅ។ Software Supply Chain Failure កើតឡើងនៅពេលផ្នែកណាមួយមានចំណុចខ្សោយ ត្រូវបានបង្កប់ Code អាក្រក់ ត្រូវបានកែប្រែដោយគ្មានការអនុញ្ញាត ឬមិនអាចទុកចិត្តបាន។

### Example

A developer installs a package with a name similar to a trusted package. Its installation script steals CI secrets. The team's application code was not directly attacked—the dependency chain was.

### Prevent it

- Know and inventory dependencies using an SBOM (Software Bill of Materials).
- Pin versions and use lockfiles.
- Use trusted registries, maintainers, and signed artifacts where possible.
- Scan dependencies and container images for known vulnerabilities.
- Protect CI/CD credentials and require review for workflow changes.
- Remove unused dependencies and update intentionally.
- Review package ownership and unusual install scripts before adoption.

**Remember:** an automatic update is not automatically a safe update. Verify its origin, integrity, and behavior.

---

## A04: Cryptographic Failures

### English

Cryptographic failures happen when sensitive data is not protected properly at rest or in transit. Common causes include plaintext storage, weak algorithms, bad key management, missing TLS, and incorrect password hashing.

### ខ្មែរ

Cryptographic Failure កើតឡើងនៅពេលទិន្នន័យសម្ងាត់មិនត្រូវបានការពារត្រឹមត្រូវ ទាំងពេលរក្សាទុក (**at rest**) និងពេលបញ្ជូន (**in transit**)។ មូលហេតុទូទៅមាន ការរក្សាទុកជា Plaintext, Algorithm ខ្សោយ, ការគ្រប់គ្រង Key មិនល្អ, គ្មាន TLS និងការធ្វើ Password Hash មិនត្រឹមត្រូវ។

### Example

The database stores passwords using reversible encryption. When the encryption key leaks, every password can be recovered. Passwords should instead use a slow, adaptive password-hashing algorithm such as Argon2id, bcrypt, scrypt, or PBKDF2 with suitable parameters.

### Prevent it

- Classify sensitive data and avoid storing data that is not needed.
- Use TLS for data in transit.
- Use established cryptographic libraries and modern algorithms.
- Hash passwords; do not encrypt them for later recovery.
- Store and rotate keys separately from encrypted data.
- Never create a custom encryption algorithm.
- Do not put secrets or sensitive personal data in URLs or logs.

---

## A05: Injection

### English

Injection occurs when untrusted input is interpreted as part of a command, query, or code. Examples include SQL injection, NoSQL injection, OS command injection, LDAP injection, and cross-site scripting (XSS).

### ខ្មែរ

Injection កើតឡើងនៅពេល Input ដែលមិនអាចទុកចិត្តបាន ត្រូវបាន Interpreter យល់ថាជាផ្នែកមួយនៃ Command, Query ឬ Code។ ឧទាហរណ៍មាន SQL Injection, NoSQL Injection, OS Command Injection, LDAP Injection និង Cross-Site Scripting (XSS)។

### Vulnerable example

```java
String sql = "SELECT * FROM users WHERE email = '" + email + "'";
```

An attacker can change the meaning of the SQL query through the `email` input.

### Safer example

```java
String sql = "SELECT * FROM users WHERE email = ?";
jdbcTemplate.query(sql, rowMapper, email);
```

### Prevent it

- Use parameterized queries or prepared statements.
- Keep data separate from commands and code.
- Apply allow-list validation when input has a limited valid format.
- Encode output for its destination context to prevent XSS.
- Avoid shell commands when a safe library API exists.
- Do not rely only on blacklisting characters such as `'` or `;`.

---

## A06: Insecure Design

### English

Insecure design means necessary security controls were missing from the system's design. A perfect implementation cannot fix a requirement or architecture that never considered the abuse case.

### ខ្មែរ

Insecure Design មានន័យថា Security Control ចាំបាច់មិនត្រូវបានដាក់បញ្ចូលតាំងពីការរចនាប្រព័ន្ធ។ ទោះបីអនុវត្ត Code បានល្អឥតខ្ចោះ ក៏មិនអាចការពារបានដែរ ប្រសិនបើ Requirement ឬ Architecture មិនបានគិតពី Abuse Case តាំងពីដំបូង។

### Example

A password-reset flow lets anyone request unlimited OTP messages. The feature works exactly as designed, but the design has no rate limit, abuse protection, attempt limit, or recovery control. Attackers can harass users and create high SMS costs.

### Prevent it

- Perform threat modeling before implementation.
- Write misuse and abuse cases alongside normal user stories.
- Define security requirements such as rate limits and authorization rules.
- Use secure design patterns and trusted reference architectures.
- Separate tenants and high-value operations deliberately.
- Test important business rules, not only technical input validation.

**Key difference:** insecure design is a missing or unsafe plan; insecure implementation is a mistake while building an otherwise sound plan.

---

## A07: Authentication Failures

### English

Authentication failures allow attackers to impersonate users or take over sessions. Problems may exist in login, password reset, MFA, credential storage, session creation, or logout.

### ខ្មែរ

Authentication Failure អនុញ្ញាតឱ្យអ្នកវាយប្រហារក្លែងខ្លួនជាអ្នកប្រើ ឬកាន់កាប់ Session របស់ពួកគេ។ បញ្ហាអាចមាននៅក្នុង Login, Password Reset, MFA, ការរក្សាទុក Credential, ការបង្កើត Session ឬ Logout។

### Examples

- No protection against credential stuffing or brute force.
- Weak or default passwords are accepted.
- Session IDs appear in URLs or are not rotated after login.
- A password-reset token can be reused.
- MFA can be bypassed through another login flow.

### Prevent it

- Support MFA, especially for privileged or sensitive accounts.
- Rate-limit and monitor failed attempts without creating easy denial of service.
- Use secure password hashing and check compromised-password lists.
- Generate strong random session identifiers and rotate them after login.
- Set cookies with `Secure`, `HttpOnly`, and appropriate `SameSite` settings.
- Invalidate sessions and recovery tokens correctly.
- Use established identity protocols and frameworks rather than custom authentication.

---

## A08: Software or Data Integrity Failures

### English

Integrity means software or data has not been changed without authorization. This category covers trusting code, updates, serialized data, plugins, or critical information without verifying authenticity and integrity.

### ខ្មែរ

Integrity មានន័យថា Software ឬ Data មិនត្រូវបានកែប្រែដោយគ្មានការអនុញ្ញាត។ Category នេះគ្របដណ្តប់លើការទុកចិត្ត Code, Update, Serialized Data, Plugin ឬព័ត៌មានសំខាន់ៗ ដោយមិនបានផ្ទៀងផ្ទាត់ថាវាមកពីប្រភពពិត និងមិនត្រូវបានកែប្រែ។

### Example

The browser sends the appointment price:

```json
{
  "appointmentId": "apt-123",
  "price": 1
}
```

The server trusts that value instead of calculating the authoritative price. A user changes the value and pays less.

### Prevent it

- Treat client-provided state as untrusted.
- Recalculate critical values from authoritative server-side data.
- Verify digital signatures, checksums, and trusted origins for artifacts and updates.
- Protect CI/CD pipelines and require review for sensitive changes.
- Avoid unsafe deserialization of untrusted data.
- Use signed tokens correctly, but still validate claims and business rules.

### A03 versus A08

- **A03 Supply Chain Failures:** broader risk across dependencies, build systems, distribution, and third parties.
- **A08 Integrity Failures:** failure to verify that specific software or data is authentic and unchanged.

They overlap, but they are not identical.

---

## A09: Security Logging and Alerting Failures

### English

Security logging records important events. Monitoring and alerting help people respond. A failure occurs when attacks leave no useful evidence, alerts do not reach anyone, or logs are unsafe and unreliable.

### ខ្មែរ

Security Logging កត់ត្រាព្រឹត្តិការណ៍សំខាន់ៗ។ Monitoring និង Alerting ជួយឱ្យក្រុមការងារឆ្លើយតបបានទាន់ពេល។ Failure កើតឡើងនៅពេលការវាយប្រហារមិនបន្សល់ភស្តុតាងដែលមានប្រយោជន៍, Alert មិនទៅដល់អ្នកទទួលខុសត្រូវ ឬ Log មិនមានសុវត្ថិភាព និងមិនអាចទុកចិត្តបាន។

### Example

An attacker tries 5,000 OTP codes and succeeds. The application records only normal HTTP access logs, has no authentication-failure metric, and sends no alert. The breach may remain unknown for months.

### Prevent it

- Log authentication, authorization, administrative, and high-value business events.
- Include useful context such as timestamp, event type, actor, result, and correlation ID.
- Protect logs against tampering and unauthorized access.
- Create actionable alerts and test that people receive them.
- Define incident response and log-retention processes.
- Never log passwords, OTP values, access tokens, encryption keys, or unnecessary medical data.

**Remember:** logging everything is not the goal. Log the right security events without leaking secrets or private data.

---

## A10: Mishandling of Exceptional Conditions

### English

This new 2025 category covers unsafe behavior when something unexpected happens: errors, timeouts, missing data, resource exhaustion, invalid states, or partial failures. A secure system should **fail safely**, not accidentally allow access or corrupt data.

### ខ្មែរ

Category ថ្មីក្នុងឆ្នាំ 2025 នេះ គ្របដណ្តប់លើអាកប្បកិរិយាមិនមានសុវត្ថិភាព នៅពេលមានអ្វីមួយមិនបានរំពឹងទុក ដូចជា Error, Timeout, បាត់ទិន្នន័យ, Resource អស់, State មិនត្រឹមត្រូវ ឬប្រតិបត្តិការបរាជ័យតែផ្នែកខ្លះ។ ប្រព័ន្ធដែលមានសុវត្ថិភាពត្រូវ **fail safely** មិនមែនអនុញ្ញាតសិទ្ធិដោយចៃដន្យ ឬធ្វើឱ្យទិន្នន័យខូចឡើយ។

### Example

An authorization service times out. The application catches the error and treats the user as authorized so the request can continue. This is called **failing open**. A safer default is to deny the protected action and return a controlled error.

Another example: payment succeeds, but appointment creation fails. Without idempotency and recovery logic, the patient may be charged twice when retrying.

### Prevent it

- Fail closed for authentication and authorization decisions.
- Handle exceptions explicitly; do not silently ignore them.
- Return controlled errors without exposing internal details.
- Set timeouts, resource limits, request-size limits, and safe retry policies.
- Use transactions, idempotency, and compensation for multi-step operations.
- Test failure paths, boundary values, concurrency, dependency outages, and resource exhaustion.
- Keep the system in a known, valid state after failure.

---

## 5. A simple way to analyze a feature

For every feature, ask these questions:

1. **Access:** Who is allowed to perform this action?
2. **Configuration:** Which settings could expose it?
3. **Supply chain:** Which dependencies and build systems does it trust?
4. **Data protection:** What sensitive data needs encryption or hashing?
5. **Input:** Where can untrusted data reach a query, command, or browser?
6. **Design:** What abuse cases and business limits exist?
7. **Identity:** How is the user and session verified?
8. **Integrity:** Which data must be authoritative or signed?
9. **Detection:** What should be logged and alerted?
10. **Failure:** What happens if a dependency, request, or transaction fails?

ជាភាសាខ្មែរ៖ សម្រាប់ Feature នីមួយៗ ត្រូវសួរអំពី **សិទ្ធិ**, **Configuration**, **Dependency**, **ការការពារទិន្នន័យ**, **Input**, **Abuse Case**, **អត្តសញ្ញាណ**, **ភាពត្រឹមត្រូវនៃទិន្នន័យ**, **Log/Alert** និង **អ្វីដែលកើតឡើងពេលប្រព័ន្ធបរាជ័យ**។

## 6. Practice: identify the category

Try answering before opening the solutions.

1. A normal doctor changes `/doctors/20` to `/doctors/21` and edits another doctor's profile.
2. Production displays a stack trace containing database connection details.
3. A compromised package steals a token during the CI build.
4. Patient documents are sent over plain HTTP.
5. A search value is concatenated directly into an SQL statement.
6. An OTP system was designed without send or attempt limits.
7. A password-reset token remains valid after it has been used.
8. The server trusts an appointment duration supplied by the browser instead of the doctor's schedule rules.
9. Thousands of failed admin logins produce no alert.
10. The authorization service times out and the application permits the request.

<details>
<summary>Solutions</summary>

1. A01 Broken Access Control
2. A02 Security Misconfiguration
3. A03 Software Supply Chain Failures
4. A04 Cryptographic Failures
5. A05 Injection
6. A06 Insecure Design
7. A07 Authentication Failures
8. A08 Software or Data Integrity Failures
9. A09 Security Logging and Alerting Failures
10. A10 Mishandling of Exceptional Conditions

</details>

## 7. Important limitations

**English:** OWASP Top 10 is a starting point for awareness, not proof that an application is secure. A real security program also needs threat modeling, secure development practices, code review, dependency management, testing, monitoring, incident response, and a broader verification standard such as OWASP ASVS.

**ខ្មែរ:** OWASP Top 10 គ្រាន់តែជាចំណុចចាប់ផ្តើមសម្រាប់ការយល់ដឹង មិនមែនជាភស្តុតាងថា Application មានសុវត្ថិភាពពេញលេញទេ។ Security Program ពិតប្រាកដត្រូវការបន្ថែមដូចជា Threat Modeling, Secure Development, Code Review, Dependency Management, Testing, Monitoring, Incident Response និងស្តង់ដារផ្ទៀងផ្ទាត់ទូលំទូលាយដូចជា OWASP ASVS។

## 8. Suggested next steps

- [ ] Review one category each day.
- [ ] Find one example of each category in a Spring Boot or Next.js application.
- [ ] Add unit or integration tests for Broken Access Control.
- [ ] Practise SQL injection safely in a local training lab such as OWASP Juice Shop or WebGoat.
- [ ] Learn threat modeling and OWASP ASVS after finishing this overview.
- [ ] Revisit this note and explain all ten categories without reading it.

## References

- [OWASP Top 10:2025](https://owasp.org/Top10/2025/)
- [OWASP Top Ten project](https://owasp.org/www-project-top-ten/)
- [OWASP Application Security Verification Standard](https://owasp.org/www-project-application-security-verification-standard/)
- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/)
- [OWASP WebGoat](https://owasp.org/www-project-webgoat/)
- [OWASP Juice Shop](https://owasp.org/www-project-juice-shop/)

## Review

- Last reviewed: 2026-08-21
- OWASP edition: 2025
- Confidence: learning
