let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// SAVE
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// GET LOCAL DATE (FIXED)
function getTodayDate() {
    let today = new Date();

    let day = String(today.getDate()).padStart(2, '0');
    let month = String(today.getMonth() + 1).padStart(2, '0');
    let year = today.getFullYear();

    let formatted = `${year}-${month}-${day}`;

    document.getElementById("todayDate").innerText = "📅 " + formatted;

    return formatted;
}

// ADD TASK
function addTask() {
    let text = document.getElementById("taskInput").value;
    let time = document.getElementById("taskTime").value;

    if (text.trim() === "") return;

    tasks.push({
        text: text,
        time: time || 0,
        completed: false,
        date: getTodayDate()
    });

    document.getElementById("taskInput").value = "";
    document.getElementById("taskTime").value = "";

    saveTasks();
    displayTasks();
}

// DISPLAY TASKS (SMART LOGIC)
function displayTasks() {
    let table = document.getElementById("taskTable");
    table.innerHTML = "";

    let today = getTodayDate();

    tasks.forEach((task, index) => {

        // SHOW: today's tasks + unfinished old tasks
        if (!(task.date === today || task.completed === false)) return;

        let row = document.createElement("tr");

        // Highlight old unfinished tasks
        if (task.date !== today && !task.completed) {
            row.classList.add("old-task");
        }

        row.innerHTML = `
            <td class="${task.completed ? 'completed' : ''}">
                ${task.text}
            </td>
            <td>${task.time} min</td>
            <td>
                <input type="checkbox" 
                ${task.completed ? "checked" : ""} 
                onchange="toggleTask(${index})">
            </td>
            <td>
                ${task.completed ? "✅ Done" : "⏳ Pending"}
            </td>
            <td>
                <button class="delete-btn" onclick="deleteTask(${index})">X</button>
            </td>
        `;

        table.appendChild(row);
    });
}

// TOGGLE
function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    displayTasks();
}

// DELETE
function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    displayTasks();
}

// LOAD
displayTasks();