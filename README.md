# StudyHub Monorepo

Welcome to the **StudyHub Monorepo**, a unified development workspace containing both the frontend client and the backend API server. This repository is configured as a monorepo powered by **pnpm workspaces** and **Turborepo** for optimized task execution, compilation, and parallel execution.

---

## 1. Directory Structure

```
StudyHub/
├── apps/
│   ├── web/               # Frontend Client (React 19, Vite, Tailwind CSS, Zustand, React Query)
│   └── api/               # Backend API Server (Express, TypeScript, MongoDB, Mongoose, Razorpay)
├── pnpm-workspace.yaml    # Workspace configuration defining app packages
├── turbo.json             # Turborepo task pipeline execution settings
├── package.json           # Monorepo root package management
└── pnpm-lock.yaml         # Global lockfile mapping workspace dependencies
```

---

## 2. Prerequisites

To run this monorepo, you must have the following installed on your system:
*   **Node.js**: `v18.x` or higher (recommended: LTS)
*   **pnpm**: `v10.x` or higher. If you do not have pnpm installed, run:
    ```bash
    npm install -g pnpm
    ```

---

## 3. Getting Started & Local Development

Follow these steps to set up the project locally:

### A. Environment Configuration Setup
Ensure that both apps have their environment variables configured. Create `.env` files in the following paths (refer to the templates inside the folders if necessary):
*   **Frontend**: `apps/web/.env`
*   **Backend**: `apps/api/.env`

### B. Install Dependencies
Run the installation command at the root of the workspace. pnpm will resolve and link dependencies for all workspaces concurrently:
```bash
pnpm install
```

### C. Run Parallel Development Servers
To boot up both the frontend React client and the backend Node server concurrently within a single terminal pane, run:
```bash
pnpm dev
```
*   The **Backend Server** will run on `http://localhost:5000`
*   The **Frontend Client** will run on `http://localhost:5173`

---

## 4. Available Monorepo Commands

All commands can be run from the root directory:

| Command | Action |
|:---|:---|
| `pnpm dev` | Starts both frontend and backend development servers concurrently. |
| `pnpm build` | Builds all workspace packages in the correct order. |
| `pnpm lint` | Runs ESLint analysis across all apps in parallel. |
| `pnpm typecheck` | Validates TypeScript typing configurations across all codebases. |

---

## 5. Development Guidelines & Workspaces

If you need to execute commands inside a specific workspace without navigating to its folder, use the `--filter` option:

*   **Install a dependency in frontend**:
    ```bash
    pnpm add <package-name> --filter @studyhub/web
    ```
*   **Install a dependency in backend**:
    ```bash
    pnpm add <package-name> --filter @studyhub/api
    ```
*   **Run build only for backend**:
    ```bash
    pnpm build --filter @studyhub/api
    ```

# Test Deploy
