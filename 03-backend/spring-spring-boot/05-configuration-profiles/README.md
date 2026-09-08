# 05 — Configuration, Profiles, and Secrets

## Typed configuration

Prefer validated `@ConfigurationProperties` over scattered `@Value` strings.

```java
@ConfigurationProperties("app.tasks")
@Validated
public record TaskProperties(
        @Min(1) int maxPageSize,
        @NotNull Duration staleAfter) {}
```

Spring Boot uses a property-source precedence order. Command-line, environment, profile-specific, and packaged configuration can override one another. Use environment variables such as `APP_TASKS_MAX_PAGE_SIZE=100` in deployment.

```mermaid
flowchart BT
    Defaults["application.yml"] --> Profile["application-prod.yml"]
    Profile --> Env["Environment variables"]
    Env --> CLI["Command-line arguments"]
```

**ខ្មែរ:** Configuration ត្រូវបំបែកចេញពី code ហើយ map ចូល typed object ដែល validate នៅ startup។ Secret មិនត្រូវ commit ក្នុង Git ទេ; ប្រើ secret manager ឬ environment injection។

## Profiles

Profiles select environment-specific bean/config groups, not arbitrary business behavior. Keep `application.yml` safe by default. Typical profiles: `local`, `test`, and `prod`; avoid a matrix of dozens.

## Devs often miss

- Environment variable names use uppercase and underscores.
- A missing property should fail startup when it is required.
- `@Value("${x}")` spreads stringly typed configuration and is hard to discover.
- Never log all environment properties in production; they may contain secrets.
- Timeouts and pool sizes belong in configuration and need units (`2s`, `500ms`).

## Practice

- [ ] Bind and validate a nested property object.
- [ ] Override one value using an environment variable.
- [ ] Start with an invalid value and confirm fail-fast behavior.

## Interview check

How would you manage configuration that differs by environment without building a different JAR?

