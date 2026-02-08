# Research: JWT Storage Method

**Decision**:
For this project, JSON Web Tokens (JWTs) will be stored in `HttpOnly`, `Secure` cookies with a `SameSite=Strict` attribute.

**Rationale**:
This approach provides the strongest security against Cross-Site Scripting (XSS) attacks, which is a critical requirement for a production-quality SaaS application. By making the cookie `HttpOnly`, we prevent any client-side JavaScript from accessing it, mitigating the risk of token theft. The `Secure` flag ensures the token is only sent over HTTPS, and `SameSite=Strict` provides robust protection against Cross-Site Request Forgery (CSRF).

Although this method requires cooperation from the backend to set the cookie upon authentication, it is the industry-standard best practice and aligns with the project's "Non-Negotiable Security & Isolation" principle.

**Alternatives Considered**:

- **`localStorage`**: While simpler to implement from a purely frontend perspective, `localStorage` is highly vulnerable to XSS attacks. A successful script injection would allow an attacker to easily steal the JWT and impersonate the user. This risk is unacceptable for the project.
