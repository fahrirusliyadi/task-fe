# Task Frontend

The frontend application for the task management application, built with React Router and TypeScript.

## Setup Instructions

Follow these steps to set up and run the frontend application locally.

### Prerequisites

- Node.js (v18 or higher)
- pnpm (package manager)

### Installation

1.  Navigate to the `task-fe` directory:
    ```bash
    cd task-fe
    ```
2.  Install dependencies:
    ```bash
    pnpm install
    ```

### Environment Variables

Create a `.env` file in the `task-fe` directory by copying `.env.example`:
```bash
cp .env.example .env
```
Update the `VITE_API_BASE_URL` in the `.env` file if your backend API is running on a different address. Example:
```
VITE_API_BASE_URL=http://localhost:3000
```

### Running the Frontend

-   **Development Mode (with hot-reloading):**
    ```bash
    pnpm run dev
    ```
    The frontend will typically be available at `http://localhost:5173` (or another port if 5173 is in use).

-   **Production Mode (build and start):**
    ```bash
    pnpm run build
    pnpm start
    ```

## Assumptions and Design Decisions

-   **Frontend Framework:** React Router is used for the frontend application.
-   **Backend API:** Assumes the backend API (`task-api`) is running and accessible at `http://localhost:3000`.
-   **API Interaction:** Uses `swr` for data fetching and caching.
