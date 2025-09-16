# React Mini Projects 🚀

This repository contains **two React projects**:

1. **GitHub User Search** – Search GitHub usernames and display their profile information using the GitHub Users API.  
2. **React Todo App** – A simple Todo app with Redux Toolkit and Bootstrap for state management and styling.

---

## 🌍 Live Demos
- GitHub User Search: [Live Demo](https://react-projects-jet-three.vercel.app/github)  
- React Todo App: [Live Demo](https://react-projects-jet-three.vercel.app/)  

*(Replace with your deployed Netlify/Vercel links)*

---

## 🛠️ Technologies Used
- React (Vite)
- Redux Toolkit (for Todo app)
- Bootstrap 5
- React Icons
- GitHub Users API
- Netlify / Vercel (for deployment)

---

## 📂 Folder Structure
todoApp/
│── node_modules/          # Dependencies
│── public/                # Public assets
│── src/                   # Main source code
│   ├── app/
│   │   └── store.js       # Redux store configuration
│   ├── assets/            # Images, logos, static assets
│   ├── components/        # React components
│   │   ├── Githubs.jsx    # GitHub user search
│   │   ├── Home.jsx       # Home page
│   │   ├── Navabar.jsx    # Navigation bar
│   │   ├── Todo.jsx       # Todo form + search
│   │   └── TodoList.jsx   # Todo table (list of tasks)
│   ├── features/          
│   │   └── userSlice.js   # Redux slice for todo
│   ├── App.css            # Global styles
│   ├── App.jsx            # Main App component
│   ├── index.css          # Styles entry
│   ├── main.jsx           # React entry file
│
├── .gitignore             # Git ignore file
├── eslint.config.js       # ESLint config
├── index.html             # HTML entry file
├── package.json           # Project dependencies & scripts
├── vite.config.js         # Vite config
├── README.md              # Project documentation
