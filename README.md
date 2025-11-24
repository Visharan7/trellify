# Trellify 🔥 — Web-Based Task Board

Trellify is a simplified web version of Trello built using **React + TypeScript**.  
It allows users to visually manage tasks using a board layout with three columns — **To Do, Doing, and Done**.

All tasks are stored in **LocalStorage**, so they remain intact even after page refresh.

---

## Features
- Add new tasks
- Move tasks between columns
- Data persistence via LocalStorage
- Responsive & clean UI

---

## Workflow
1. Enter a task → Click **Add**
2. The task appears under **To Do**
3. Click the task card to move it to **Doing** or **Done**
4. Refresh the page → **Tasks stay saved**

---

## Tech Stack
| Technology   | Purpose          |
|--------------|------------------|
| React        | Frontend UI      |
| TypeScript   | Type safety      |
| CSS          | Styling          |
| LocalStorage | Task persistence |

---

## Project Structure
src/
┣ components/
┃ ┣ Board.tsx → Main board logic + state management
┃ ┗ Column.tsx → Individual column + task movement buttons
┣ App.tsx → Parent component
┣ index.tsx → App entry file
┣ style.css → Custom UI styling

---

## Run the Project Locally

```bash
# Install dependencies
npm install

# Start development server
npm start
Then open:
👉 http://localhost:3000

## What I Learned from This Project

- State management using React hooks (useState)
- LocalStorage persistence with useEffect
- Prop drilling & component communication
- Modular React architecture & reusable components
- Strong typing using TypeScript

## Future Enhancements

- Edit / delete task
- Drag & drop functionality
- User authentication
- Backend + database storage

Developed by
Vishwaja S
Trellify © 2025