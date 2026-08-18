# System Architecture Documentation - StudyHub

This document outlines the technical design, architectural patterns, data flow, state management, and security properties of the **StudyHub** application.

---

## 1. System Overview & Component Diagram

StudyHub uses a **Single-Page Application (SPA)** client communicating with a decoupled **Express REST API** backed by a **MongoDB** database.

```mermaid
graph TD
    Client["React Client (Vite SPA) <br> @studyhub/web"]
    API["Express API Server (TypeScript) <br> @studyhub/api"]
    DB[("MongoDB Database <br> (Mongoose)")]
    Cloudinary["Cloudinary <br> (Media Storage)"]
    Razorpay["Razorpay <br> (Payment Gateway)"]
    Resend["Resend/Gmail SMTP <br> (Email Services)"]

    %% Client Interactions
    Client -- "HTTPS REST API requests" --> API
    Client -- "Razorpay Checkout Trigger" --> Razorpay

    %% API Interactions
    API -- "Mongoose ODM" --> DB
    API -- "HMAC-SHA256 Webhook Verification" --> Razorpay
    API -- "Upload Assets" --> Cloudinary
    API -- "Trigger Transactional Mails" --> Resend
```

---

## 2. Workspace Applications & Tech Stack

### A. Frontend Client (`@studyhub/web`)
*   **Routing**: Dynamic nested paths configured via React Router DOM.
*   **Global Client State**: Zustand (in-memory global state) to maintain access tokens, session flags, and active user metadata.
*   **Server State & Query Cache**: TanStack React Query to synchronize data fetches, trigger background validation, invalidate queries, and handle optimistic UI updates.
*   **Validation**: React Hook Form validated with schemas defined via Zod.
*   **Styling**: Variable-driven themes configured inside Tailwind CSS and global stylesheets.

### B. Backend API (`@studyhub/api`)
*   **Server Layer**: Express.js server running in native ES Modules compilation.
*   **Database ODM**: Mongoose schemas enforcing structure, references, triggers (pre-save hashing hooks), and composite database indexes.
*   **Validation Layer**: Route middlewares using Zod to validate incoming payloads before executing business operations.
*   **Async Queue Tasks**: Triggered via `setImmediate()` to ensure non-blocking client responses (e.g., sending payment confirmation emails).

---

## 3. Database Relations & Schema Mapping

The persistence model coordinates relational entities with performance-driven embedded arrays:

```mermaid
erDiagram
    USER ||--|| PROFILE : "references profile details"
    USER ||--o{ COURSE : "enrolledCourses array"
    USER ||--o{ COURSE_PROGRESS : "courseProgress array"
    COURSE }|--|| CATEGORY : "category"
    COURSE }|--|| USER : "instructor reference"
    COURSE ||--o{ SECTION : "courseContent sections array"
    SECTION ||--o{ LESSON : "lessons array"
    PAYMENT }|--|| USER : "buyer"
    PAYMENT }|--|| COURSE : "purchased course"
```

*   **Indexes**: Setup on `User.role`, `User.status`, `User.enrolledCourses`, and text-search setups on `Course.title` for search optimization.
*   **Transactions**: Relational updates (like signup profiles or webhook enrollment insertions) are executed inside atomic Mongoose transactional sessions (`startTransaction()`) to guarantee consistency.

---

## 4. Authentication, Security, and Production Protections

### A. Stateless + Stateful Rotating Sessions
To protect credentials from cross-site scripting (XSS), the client does not store persistent tokens in `localStorage`.
1.  **Access Token (Stateless)**: Short-lived token stored in client-side memory, sent in the HTTP request `Authorization: Bearer <token>` header.
2.  **Refresh Token (Stateful)**: Long-lived token stored in an `HttpOnly`, `Secure`, `SameSite` cookie.
3.  **Rotation Loop**: The Axios client interceptor catches `401 Unauthorized` responses, executes a token refresh promise, rotates the tokens, and retries the failed requests. It limits concurrent active refresh tokens to 3 per user.

### B. CORS Configuration & Domain Protection
*   **Development**: Whitelists `http://localhost:5173`.
*   **Production**: Restricts CORS requests to designated frontend Vercel subdomains (configured inside [`cors.ts`](file:///d:/StudyHub/apps/api/src/config/cors.ts)).

### C. Rate Limiting Safeguards
*   **General Routes**: Capped at 100 requests per 15-minute window.
*   **Authentication Routes**: Capped at 10 attempts per 15-minute window to block brute-force attacks.

### D. Server Lifecycle
*   Graceful shutdowns are handled on `SIGINT`/`SIGTERM` events, terminating database pools and connections after a 10-second timeout.
