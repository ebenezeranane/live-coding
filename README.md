# Live Coding Session

# TaskTrack RN — 2–3 Hour Take‑Home (Expo + Redux + Tailwind)

A compact challenge that still exercises practical React Native skills without requiring a backend or an all‑day build.

---

## Overview

Build a small **Expo + TypeScript** mobile app that lets a user view, filter, add, and edit simple tasks. Use **Redux Toolkit** for state, and **Tailwind via NativeWind** for styling. Keep it polished but minimal.

**Timebox:** 2–3 hours (core scope below).
**No backend required:** use in‑memory state; AsyncStorage is optional.

---

## Must‑Haves (Core Scope)

1. **Task List (FlatList)**

   * Shows title and status (Todo | In‑Progress | Done).
   * Client‑side **search** by title and **filter** by status.
   * Pull‑to‑refresh (simulated) and empty state.
2. **Add / Edit Task**

   * Form fields: `title` (required), `status` (enum), and optional `description`.
   * Basic validation: prevent empty title; show an inline error.
   * Reuse the same screen for add & edit (prefill on edit).
3. **State Management**

   * **Redux Toolkit slice** for tasks with actions: `addTask`, `updateTask`, `deleteTask`.
   * Selectors for filtered/search results.
4. **Navigation**

   * Two screens is enough: **TaskList** and **TaskForm** (Stack or Expo Router).
5. **Styling**

   * **NativeWind** classes for layout/spacing/typography.
   * A clean, consistent look (buttons, inputs, list items, empty state).

> Keep data in memory for speed. If time remains, persist to AsyncStorage (see Nice‑to‑Haves).

---

## Nice‑to‑Haves (Pick 1–2 if you have time)

* **Persistence:** Save/load tasks with `@react-native-async-storage/async-storage`.
* **Attachment (image):** Pick an image with `expo-image-picker` and store file URI on the task; show a tiny thumbnail in the list.
* **Status badges & simple theming:** small visual polish.

---

## Tech Constraints

* **Expo (latest stable)** + **TypeScript**
* **Redux Toolkit** (`@reduxjs/toolkit`, `react-redux`)
* **NativeWind** (`nativewind`, `tailwindcss`)
* **React Navigation** (stack) *or* **Expo Router**
* Testing is optional in this timebox; if added, 1 reducer test is plenty.

## Acceptance Criteria / Deliverables (what we check quickly)

* I can open the app and see the **seeded list** of tasks.
* **Search** filters the list by title; **status filter** works.
* I can **add** a task (blocking empty title), and it appears immediately.
* I can **edit** a task from the list and see changes on return.
* UI uses **NativeWind** classes and looks consistent.
* No crashes; lists have stable keys; no VirtualizedList inside ScrollView.

---

## Suggested Project Structure

```
src/
  app/            # screens or router segments
  components/     # Button, Input, Badge, EmptyState, TaskItem
  features/
    tasks/        # tasksSlice.ts, selectors.ts
  navigation/     # (if not using Expo Router)
  store/          # configureStore.ts
  utils/          # validation helpers
```

---

## Types & Seed Data (copy/paste)

```ts
// src/features/tasks/types.ts
export type TaskStatus = 'Todo' | 'In-Progress' | 'Done';

export type Task = {
  id: string;           // uuid or nanoid
  title: string;
  description?: string;
  status: TaskStatus;
  createdAt: string;    // ISO
  updatedAt: string;    // ISO
};

export const seedTasks: Task[] = [
  { id: 't1', title: 'Set up project', status: 'Done', createdAt: '2025-10-20T09:00:00Z', updatedAt: '2025-10-20T09:10:00Z' },
  { id: 't2', title: 'Design TaskItem UI', status: 'In-Progress', createdAt: '2025-10-21T10:00:00Z', updatedAt: '2025-10-21T12:00:00Z' },
  { id: 't3', title: 'Implement add task', status: 'Todo', createdAt: '2025-10-22T08:30:00Z', updatedAt: '2025-10-22T08:30:00Z' },
  { id: 't4', title: 'Search & filter', status: 'Todo', createdAt: '2025-10-22T09:00:00Z', updatedAt: '2025-10-22T09:00:00Z' },
  { id: 't5', title: 'Edit task flow', status: 'Todo', createdAt: '2025-10-22T09:30:00Z', updatedAt: '2025-10-22T09:30:00Z' }
];
```

---

## Setup Hints (NativeWind + Navigation)

* Install: `npm i @reduxjs/toolkit react-redux nativewind tailwindcss` (+ `@react-navigation/native` and stack if you don’t use Expo Router).
* Init Tailwind config: `npx tailwindcss init` and add NativeWind preset per docs.
* Wrap the app with `<Provider store={store}>`.

---

## Time management (Suggested)

**Hour 1**: Project init, store + slice + seed, TaskList UI (FlatList, TaskItem), search/filter inputs.
**Hour 2**: TaskForm (add/edit), validation, navigation wiring, polish.
**Buffer**: Empty state, basic pull‑to‑refresh, quick README + screen recording.
**If time remains**: add AsyncStorage or image attachment.
