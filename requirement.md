# Vision Of Christ Fitness – Project Requirements & Setup

This document outlines the professional technology stack, architectural decisions, and setup procedures for the Vision Of Christ Fitness web application.

## 1. Technology Stack

### Frontend Core
- **React 19**: The latest stable version of React, providing optimized rendering and improved developer experience.
- **TypeScript**: Used throughout the project for static typing, ensuring code reliability and better IDE support.
- **Vite**: A lightning-fast build tool and development server that provides instant Hot Module Replacement (HMR).

### Styling & UI
- **Tailwind CSS 4.0**: A utility-first CSS framework used for rapid, responsive design. This project utilizes the new Vite-native integration for maximum performance.
- **Lucide React**: A suite of beautiful, minimalist icons consistent with the premium brand aesthetic.
- **Google Fonts**: Custom typography using `Cormorant Garamond` (Serif) and `Inter` (Sans-serif) to maintain a luxury feel.

### Animations & Dynamics
- **GSAP (GreenSock Animation Platform)**: Powering advanced scroll-based animations (ScrollTrigger) and complex object transformations (e.g., the rotating dumbbell effect).
- **Motion (formerly Framer Motion)**: Utilized for smooth, declarative UI transitions and entrance animations.

### Backend & Data (Extended Stack)
- **Express.js**: Backend framework capability included for potential API expansions or server-side logic.
- **Better-SQLite3**: A high-performance, synchronous SQLite library for local data persistence.
- **Google GenAI SDK**: Integrated capability for advanced AI features or content generation.

---

## 2. Dependencies

The project relies on several key packages categorized below:

| Dependency | Purpose |
| :--- | :--- |
| `gsap` | Professional-grade scroll animations and timeline management. |
| `lucide-react` | Scalable vector icons for navigation and UI elements. |
| `motion` | Lightweight UI animations and interactive gestures. |
| `react` / `react-dom` | Core UI library for component-based architecture. |
| `@tailwindcss/vite` | Modern Tailwind integration for Vite build pipelines. |
| `better-sqlite3` | Efficient local database management. |
| `dotenv` | Environment variable management for security. |

---

## 3. Setup & Installation

### Prerequisites
- **Node.js**: Version 18.x or higher recommended.
- **npm**: Version 9.x or higher.

### Step-by-Step Installation

1. **Clone the Repository** (or navigate to the project directory):
   ```bash
   cd vision-of-christ-fitness
   ```

2. **Install Dependencies**:
   Execute the following command to install all required libraries and build tools:
   ```bash
   npm install
   ```

3. **Environment Configuration**:
   If there is a `.env.example` file, copy it to a new file named `.env`:
   ```bash
   cp .env.example .env
   ```
   *Note: Ensure any API keys or specific ports are configured in this file.*

---

## 4. Running the Project

### Development Mode
To start the local development server with Hot Module Replacement:
```bash
npm run dev
```
The application will be accessible at `http://localhost:3000` (unless configured otherwise in `vite.config.ts`).

### Production Build
To create an optimized production bundle in the `dist/` directory:
```bash
npm run build
```

### Preview Production Build
To test the production build locally before deployment:
```bash
npm run preview
```

---

## 5. Engineering Best Practices
- **Constants Management**: All brand text, locations, and pricing are centralized in `src/constants.ts` for consistency.
- **GSAP Lifecycle**: All animations are wrapped in `gsap.context()` with appropriate `ctx.revert()` cleanup in `useEffect` to prevent memory leaks.
- **Security**: External links utilize `rel="noopener noreferrer"` for cross-origin security.
