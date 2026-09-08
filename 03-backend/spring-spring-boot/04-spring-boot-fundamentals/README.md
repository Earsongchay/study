# 04 — Spring Boot Fundamentals and Auto-configuration

## Spring versus Spring Boot

Spring Framework supplies capabilities. Spring Boot assembles them using starters, conditional auto-configuration, an embedded server, externalized configuration, and production tooling.

```java
@SpringBootApplication
public class TaskApiApplication {
    public static void main(String[] args) {
        SpringApplication.run(TaskApiApplication.class, args);
    }
}
```

`@SpringBootApplication` combines configuration, component scanning, and auto-configuration.

```mermaid
flowchart TD
    CP["Classpath dependencies"] --> Conditions["@Conditional checks"]
    Props["Configuration properties"] --> Conditions
    Beans["Existing user beans"] --> Conditions
    Conditions --> Auto["Auto-configured beans"]
```

**English:** Adding `spring-boot-starter-web` places MVC and a servlet container on the classpath. Conditions match, so Boot configures common beans. Your explicit beans usually make auto-configuration back off.

**ខ្មែរ:** Boot ពិនិត្យ dependency ក្នុង classpath, property និង bean ដែលមានរួច។ បើ condition ត្រូវ វានឹងបង្កើត configuration សមស្រប។ នេះជាការកំណត់តាមលក្ខខណ្ឌ មិនមែន magic ទេ។

## Debugging auto-configuration

Run with `--debug`, inspect the condition evaluation report, use Actuator's `conditions` endpoint only in a protected environment, and read the auto-configuration class named in the report.

## Devs often miss

- Place the main class above feature packages so scanning reaches them.
- Do not add `@EnableWebMvc` casually; it replaces parts of Boot's MVC defaults.
- Starters manage compatible versions. Avoid manually overriding transitive versions without a reason.
- Executable JARs contain the server. A WAR deployment is optional, not the default.

## Practice

- [ ] Generate a project with Spring Initializr and run it.
- [ ] Compare the dependency tree before/after adding Actuator.
- [ ] Read why one auto-configuration matched using `--debug`.

## Interview check

What inputs does Spring Boot use to decide whether an auto-configuration should apply?

