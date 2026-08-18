# Meridian Project Explanation

## Project Overview & Positives
**Meridian** is a beautifully designed, gamified task management and daily focus web application built with React and Vite. 

### Positives of this project:
- **Outstanding UI/UX:** The project features a premium, clean aesthetic with smooth animations, dark mode support (`ThemeContext`), and beautiful typography via Tailwind CSS. 
- **Advanced Drag-and-Drop:** It utilizes `@dnd-kit` for smooth, accessible vertical task reordering.
- **Strong Architecture:** The codebase is incredibly modular. It cleanly separates concerns into `components`, `pages`, `hooks`, `services` (for data persistence), `utils` (pure functions), and `context` (global state).
- **Gamification & Productivity:** Features like the Pomodoro timer (`Focus.jsx`), daily streaks, and "Zen Mode" strongly encourage user engagement and productivity.
- **Local Persistence:** Data is seamlessly saved and loaded from `localStorage` via the `services/taskService.js`, meaning no backend is strictly required to use the app immediately.
- **Data Rollover:** Unfinished tasks from previous days automatically roll over to the current day, simulating a realistic planner experience.

---

## File-by-File Detailed Breakdown

### 1. The Core Setup
- **[`src/main.jsx`](file:///Users/veeranidhishg/Desktop/Projects/React/meridian/src/main.jsx)**: The entry point of the app. It wraps the entire application in `StrictMode`, `AuthProvider`, and `ThemeProvider` to provide global state.
- **[`src/App.jsx`](file:///Users/veeranidhishg/Desktop/Projects/React/meridian/src/App.jsx)**: Handles routing using `react-router-dom`. It defines protected routes, ensuring only authenticated users can access the `Dashboard`, `Focus`, and `Archive` pages.

### 2. Context Providers (Global State)
- **[`src/context/AuthContext.jsx`](file:///Users/veeranidhishg/Desktop/Projects/React/meridian/src/context/AuthContext.jsx)**: Manages the user's login state. It uses local storage to mock a backend, allowing users to "sign up" and "log in". **Good point:** It abstracts authentication logic away from UI components.
- **[`src/context/ThemeContext.jsx`](file:///Users/veeranidhishg/Desktop/Projects/React/meridian/src/context/ThemeContext.jsx)**: Handles switching between light and dark modes by toggling a `dark` class on the HTML body tag.

### 3. Pages (The Main Views)
- **[`src/pages/Login.jsx`](file:///Users/veeranidhishg/Desktop/Projects/React/meridian/src/pages/Login.jsx)**: The landing page. Contains a dynamic `TypewriterHeadline` and handles user registration/login. **Good point:** Clean, centered UI with straightforward error handling.
- **[`src/pages/Dashboard.jsx`](file:///Users/veeranidhishg/Desktop/Projects/React/meridian/src/pages/Dashboard.jsx)**: The heart of the app. It loads tasks, manages a stopwatch for tracking time spent on active tasks, handles daily rollovers, and manages "Zen Mode" (a distraction-free view). **Good point:** Complex state management is kept clean; uses `useRef` to prevent double-execution of the rollover logic on mount.
- **[`src/pages/Focus.jsx`](file:///Users/veeranidhishg/Desktop/Projects/React/meridian/src/pages/Focus.jsx)**: A dedicated Pomodoro timer page. It uses an SVG circle to draw a dynamic progress ring. **Good point:** Beautiful visual feedback using SVG `stroke-dashoffset` to smoothly animate the timer ring.
- **[`src/pages/Archive.jsx`](file:///Users/veeranidhishg/Desktop/Projects/React/meridian/src/pages/Archive.jsx)**: A calendar view of past days. Allows users to view completed tasks from previous days and write reflections. **Good point:** Uses `useMemo` heavily to avoid recalculating calendar grids and daily statistics unnecessarily, optimizing performance.

### 4. Components (Reusable UI)
- **[`src/components/TaskBoard.jsx`](file:///Users/veeranidhishg/Desktop/Projects/React/meridian/src/components/TaskBoard.jsx)**: Renders the list of tasks. **Good point:** It implements the `DndContext` and `SortableContext` from `@dnd-kit`, handling the complex drag-and-drop logic flawlessly.
- **[`src/components/TaskItem.jsx`](file:///Users/veeranidhishg/Desktop/Projects/React/meridian/src/components/TaskItem.jsx)**: Represents a single task. **Good point:** Extremely feature-rich yet organized. It handles priority changing (via a dropdown menu), playing/pausing the timer, marking as complete, deletion, and dragging.
- **[`src/components/TopBar.jsx`](file:///Users/veeranidhishg/Desktop/Projects/React/meridian/src/components/TopBar.jsx)**: Shows the user's name, current date, streak count, and navigation icons.
- **[`src/components/AddTaskBar.jsx`](file:///Users/veeranidhishg/Desktop/Projects/React/meridian/src/components/AddTaskBar.jsx)**: An input field to add new tasks.
- **[`src/components/ArchiveStrip.jsx`](file:///Users/veeranidhishg/Desktop/Projects/React/meridian/src/components/ArchiveStrip.jsx)**: A small interactive strip at the bottom of the dashboard that links to the Archive page.

### 5. Custom Hooks (Logic Abstraction)
- **[`src/hooks/usePomodoro.js`](file:///Users/veeranidhishg/Desktop/Projects/React/meridian/src/hooks/usePomodoro.js)**: Manages the complex state of a Pomodoro timer (work vs. break phases, session counts). **Good point:** Abstracts `setInterval` logic beautifully so the `Focus.jsx` component only cares about `secondsLeft` and `phase`.
- **[`src/hooks/useStopwatch.js`](file:///Users/veeranidhishg/Desktop/Projects/React/meridian/src/hooks/useStopwatch.js)**: A simpler timer that counts upwards. Used to track how much time is spent on individual tasks in the dashboard.

### 6. Services & Utils
- **[`src/services/taskService.js`](file:///Users/veeranidhishg/Desktop/Projects/React/meridian/src/services/taskService.js)** & **[`src/services/authService.js`](file:///Users/veeranidhishg/Desktop/Projects/React/meridian/src/services/authService.js)**: Handle all interactions with `localStorage`. **Good point:** By isolating this data-fetching logic, if you ever wanted to add a real backend database (like Firebase or Supabase), you only need to change these service files, keeping the UI components completely untouched.
- **[`src/utils/date.js`](file:///Users/veeranidhishg/Desktop/Projects/React/meridian/src/utils/date.js)**, **`time.js`**, **`calendar.js`**: Pure JavaScript functions for formatting time strings, calculating dates, and generating calendar grids. **Good point:** Keeps components free of messy date manipulation math.
