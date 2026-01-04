const board = document.getElementById("board");
const calendarDates = document.getElementById("calendarDates");
const monthYear = document.getElementById("monthYear");
const historyList = document.getElementById("history");

let currentDate = new Date();
let selectedDate = formatDate(new Date());

let tasks = {}; // date-wise storage

function formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

// TASK LOGIC  

function addTask() {
    const text = taskInput.value.trim();
    const color = priority.value;
    if (!text) return;

    if (!tasks[selectedDate]) tasks[selectedDate] = [];
    tasks[selectedDate].push({ text, color });

    taskInput.value = "";
    renderTasks();
    generateCalendar();
    updateHistory();
}

function renderTasks() {
    board.innerHTML = "";
    if (!tasks[selectedDate]) return;

    tasks[selectedDate].forEach((task, i) => {
        const card = document.createElement("div");
        card.className = `card ${task.color}`;
        card.innerHTML = `
            <p>${task.text}</p>
            <div class="actions">
                <button onclick="editTask(${i})">✏</button>
                <button onclick="deleteTask(${i})">🗑</button>
            </div>
        `;
        board.appendChild(card);
    });
}

function editTask(i) {
    const newText = prompt("Edit task:", tasks[selectedDate][i].text);
    if (newText) {
        tasks[selectedDate][i].text = newText;
        renderTasks();
    }
}

function deleteTask(i) {
    tasks[selectedDate].splice(i, 1);
    renderTasks();
    generateCalendar();
}

//CALENDAR

function generateCalendar() {
    calendarDates.innerHTML = "";

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    monthYear.innerText = currentDate.toLocaleString("default", {
        month: "long",
        year: "numeric"
    });

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    for (let i = 0; i < firstDay; i++) {
        calendarDates.appendChild(document.createElement("div"));
    }

    for (let day = 1; day <= daysInMonth; day++) {
        const dateDiv = document.createElement("div");
        const fullDate = formatDate(new Date(year, month, day));

        dateDiv.innerText = day;

        if (tasks[fullDate]) {
            dateDiv.classList.add("has-task");
        }

        if (fullDate === selectedDate) {
            dateDiv.classList.add("active");
        }

        dateDiv.onclick = () => {
            selectedDate = fullDate;
            renderTasks();
            generateCalendar();
        };

        calendarDates.appendChild(dateDiv);
    }
}

function prevMonth() {
    currentDate.setMonth(currentDate.getMonth() - 1);
    generateCalendar();
}

function nextMonth() {
    currentDate.setMonth(currentDate.getMonth() + 1);
    generateCalendar();
}

//HISTORY

function updateHistory() {
    historyList.innerHTML = "";
    Object.keys(tasks).forEach(date => {
        const li = document.createElement("li");
        li.textContent = date;
        li.onclick = () => {
            selectedDate = date;
            renderTasks();
            generateCalendar();
        };
        historyList.appendChild(li);
    });
}

// INIT 
generateCalendar();
