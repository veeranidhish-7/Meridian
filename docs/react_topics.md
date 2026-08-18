# React Topics Guide

Before diving into the Meridian project, here is a detailed explanation of the key React concepts used throughout the codebase.

## 1. Components and JSX
React applications are built using **Components**. A component is a self-contained, reusable piece of UI. In this project, components are written as JavaScript functions that return **JSX** (JavaScript XML). JSX is a syntax extension that looks like HTML but allows you to write JavaScript logic directly inside it. 
*Example:* `Dashboard.jsx`, `TaskItem.jsx`, and `TopBar.jsx` are all functional components.

## 2. Props (Properties)
Props are used to pass data from a parent component down to a child component. They are read-only, meaning a child component cannot modify the props it receives. This enforces a one-way data flow.
*Example:* In `TaskBoard.jsx`, it renders `<TaskItem task={task} isActive={...} />`. Here, `task` and `isActive` are props passed to `TaskItem`.

## 3. State (`useState`)
State represents data that can change over time and affects what is rendered on the screen. The `useState` hook allows functional components to manage local state. When state updates, React re-renders the component to reflect the changes.
*Example:* In `Dashboard.jsx`, `const [tasks, setTasks] = useState([])` manages the list of tasks.

## 4. Side Effects (`useEffect`)
The `useEffect` hook is used to perform side effects in functional components. Side effects include data fetching, manual DOM manipulations, or setting up subscriptions (like saving to local storage). It runs after the component renders.
*Example:* In `Dashboard.jsx`, `useEffect` is used to save tasks to `localStorage` whenever the `tasks` array changes.

## 5. Context API (`useContext`)
Prop drilling (passing props down through many levels of components) can become messy. The Context API provides a way to share data globally across the component tree without passing props manually at every level. 
*Example:* `AuthContext.jsx` and `ThemeContext.jsx` wrap the app. Any component can use `useAuth()` or `useTheme()` to access the current user or theme state directly.

## 6. Custom Hooks
Custom hooks allow you to extract complex stateful logic from components into reusable functions. They always start with the word `use`.
*Example:* `usePomodoro.js` manages the timer logic for the Focus page, and `useStopwatch.js` manages the elapsed time for individual tasks.

## 7. Performance Optimization (`useMemo`)
React re-renders components whenever their state or props change. Sometimes, expensive calculations happen during rendering. `useMemo` caches the result of a calculation between re-renders so it's only recalculated when its dependencies change.
*Example:* In `Archive.jsx`, `const grid = useMemo(() => getMonthGrid(year, month), [year, month])` ensures the calendar grid is only recalculated when the month or year changes.

## 8. References (`useRef`)
`useRef` is used to persist values across renders without causing a re-render when the value changes. It is also used to directly access a DOM element.
*Example:* In `Dashboard.jsx`, `const hasSweptRef = useRef(false)` ensures the daily rollover logic only runs exactly once when the component mounts.

## 9. Routing (`react-router-dom`)
React is a Single Page Application (SPA) library. To navigate between different "pages" without reloading the browser, we use a router.
*Example:* `App.jsx` uses `HashRouter`, `Routes`, and `Route` to navigate between `/login`, `/dashboard`, `/focus`, and `/archive`.
