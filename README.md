# StudyFlow

**Plan Smarter. Study Better. Succeed Faster.**

StudyFlow is a premium, production-ready student productivity and exam preparation platform. It's built to help students manage their academic workload through advanced scheduling, spaced repetition, and a gamified experience.

## ✨ Features

-   **Subject Management**: Complete CRUD system for tracking courses, exam dates, and difficulty levels.
-   **Smart Study Planner**: An intelligent algorithm that generates personalized study schedules based on exam dates, difficulty, and your confidence levels.
-   **Spaced Repetition (Revisions)**: Automated revision planning using the 1-3-7 day method to ensure long-term retention.
-   **Real-time Analytics**: Visual insights into study hours, completion rates, and subject distribution using Recharts.
-   **Readiness Dashboard**: A unique preparation score calculated from your tasks, revisions, and confidence.
-   **Gamification (XP & Achievements)**: Earn XP for every task completed, level up your rank, and unlock special achievements.
-   **Liquid Glass UI**: A modern, portfolio-worthy interface with glassmorphism, smooth animations, and full dark/light mode support.
-   **Data Persistence**: All data is stored locally in the browser's LocalStorage. Support for data export/import via JSON.

## 🛠️ Tech Stack

-   **Frontend**: React, TypeScript, Vite
-   **Styling**: Tailwind CSS, Framer Motion
-   **State Management**: Zustand (with Persist middleware)
-   **Forms & Validation**: React Hook Form, Zod
-   **Data Visualization**: Recharts
-   **Date Utilities**: date-fns

## 📂 Folder Structure

```text
src/
├── components/     # Reusable UI and feature-specific components
├── pages/          # Core application views (Dashboard, Subjects, etc.)
├── store/          # Zustand store definitions
├── services/       # Business logic (Planner algorithm, Gamification)
├── types/          # TypeScript interfaces
├── lib/            # Utility functions and shared config
├── layouts/        # Application layouts
└── routes/         # React Router configuration
```

## 🚀 Getting Started

1.  **Clone the repository**
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Start the development server**:
    ```bash
    npm run dev
    ```
4.  **Build for production**:
    ```bash
    npm run build
    ```

## 📖 Usage Guide

-   **Adding Subjects**: Go to the "Subjects" page to add the courses you're studying.
-   **Generating a Plan**: Navigate to the "Study Planner" and click "Generate Plan" to create your schedule.
-   **Tracking Progress**: Mark tasks as complete in the Planner or Dashboard. Revisions will be automatically generated for completed tasks.
-   **Monitoring Readiness**: Check the "Readiness" page to see which subjects need more attention.
-   **Customization**: Toggle between Dark and Light mode in the "Settings" page.

---

Built with ❤️ for students who want to excel.
