# 12 — Spring Security: Authentication and Authorization

Spring Security is a filter-chain-based framework. For APIs in a larger platform, a common role is OAuth2 Resource Server: an identity provider issues access tokens; the API validates them.

```mermaid
sequenceDiagram
    participant U as User
    participant IdP as Identity Provider
    participant API as Spring API
    U->>IdP: Authenticate
    IdP-->>U: Access token
    U->>API: Bearer token
    API->>API: Verify signature, issuer, expiry, audience
    API-->>U: Authorized response
```

```java
@Bean
SecurityFilterChain apiSecurity(HttpSecurity http) throws Exception {
    return http
        .csrf(csrf -> csrf.disable())
        .sessionManagement(sm -> sm.sessionCreationPolicy(STATELESS))
        .authorizeHttpRequests(auth -> auth
            .requestMatchers("/actuator/health").permitAll()
            .requestMatchers(HttpMethod.DELETE, "/api/tasks/**").hasRole("ADMIN")
            .anyRequest().authenticated())
        .oauth2ResourceServer(oauth -> oauth.jwt(Customizer.withDefaults()))
        .build();
}
```

`csrf.disable()` is appropriate here only for a stateless bearer-token API. Cookie/session applications generally need CSRF protection.

```java
@PreAuthorize("hasRole('ADMIN') or #ownerId == authentication.name")
public void delete(UUID ownerId, UUID taskId) { ... }
```

**ខ្មែរ:** Authentication សួរ “អ្នកជានរណា?” Authorization សួរ “អ្នកអាចធ្វើអ្វី?” API ត្រូវ validate signature, issuer, expiry និង audience របស់ token ហើយពិនិត្យសិទ្ធិនៅ endpoint និង object level។

## Security rules developers miss

- `401` means missing/invalid authentication; `403` means authenticated but forbidden.
- A valid JWT is not enough: validate issuer and intended audience.
- URL roles do not prevent IDOR/BOLA; verify ownership for the requested object.
- Method security requires `@EnableMethodSecurity`.
- Passwords use adaptive one-way hashing (`PasswordEncoder`), never encryption/plaintext.
- CORS is a browser policy, not authentication or CSRF protection.
- Do not put secrets or sensitive clinical/business data inside readable JWT claims.

## Practice

- [ ] Configure a local IdP such as Keycloak and validate its issuer.
- [ ] Map custom realm/client roles to authorities.
- [ ] Test unauthenticated, forbidden, allowed, and wrong-owner cases.

## Interview check

When is disabling CSRF safe, and why does statelessness alone not answer the question?

