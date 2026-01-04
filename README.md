Sticky Wall To-Do List App

(HTML, CSS, JavaScript – Flask Ready)

📌 Project Overview

The Sticky Wall To-Do List App is a web-based task management application that allows users to create, view, update, and delete tasks in an interactive sticky-note style interface.
Tasks are managed date-wise and visualized using a monthly calendar, where days containing tasks are automatically highlighted.

This project is developed using HTML, CSS, and JavaScript.
Backend integration using Flask and SQLite can be added later without changing the UI structure.

🎯 Objectives

To design a responsive web-based To-Do application

To understand CRUD operations conceptually

To implement date-wise task management

To learn dynamic UI rendering using JavaScript

To prepare a frontend that is Flask compatible

To visualize tasks using a calendar and sticky cards

✨ Features

➕ Add new tasks

✏ Edit existing tasks

🗑 Delete tasks

📅 Monthly calendar view

🔵 Highlight dates that contain tasks

📌 Sticky note–style task cards

🎨 Task priority using color coding

🕒 Task history by date

📱 Fully responsive layout

🔌 Ready for Flask + SQLite integration

🖥 Technologies Used

HTML5 – Structure

CSS3 – Styling and responsiveness

JavaScript (ES6) – Application logic

Flask (Planned) – Backend framework

SQLite (Planned) – Database

📂 Project Structure
sticky-wall-todo/
│
├── templates/
│   └── index.html
│
├── static/
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── app.js
│
└── README.md

🧠 How It Works

Tasks are stored date-wise in a JavaScript object

Each date maps to a list of tasks

When a task is added:

A sticky card is created

The corresponding date is highlighted on the calendar

Clicking a date loads tasks for that specific day

History section lists all dates containing tasks

⚠️ Currently, tasks are stored in memory (JavaScript).
In the next phase, they will be stored persistently using SQLite.

🧪 Known Limitation

Tasks are not persistent after page refresh (backend not yet connected)

🚀 Future Enhancements

Flask backend integration

SQLite database storage

User authentication

Task reminders

Drag & drop sticky cards

Dark mode

Task search & filter

🎓 Learning Outcomes

After completing this project, students will be able to:

Build a dynamic frontend using JavaScript

Understand how calendar-based task systems work

Design responsive layouts

Prepare a project structure compatible with Flask

Explain CRUD concepts in viva confidently

👨‍💻 Author

Muhammad Umar Riaz
BS Computer Science
Frontend & Full-Stack Developer (Learning Phase)
