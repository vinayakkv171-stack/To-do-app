let taskList = document.getElementById("taskList");
let taskInput = document.getElementById("taskInput");

// Load saved tasks on startup
document.addEventListener("DOMContentLoaded", loadTasks);

function addTask() {
    let task = taskInput.value.trim();

    if (task === "") {
        alert("Please enter a task");
        return;
    }

    createTaskElement(task);
    saveTask(task);

    taskInput.value = "";
}

function createTaskElement(text) {
    let li = document.createElement("li");

    li.innerHTML = `
        ${text}
        <button class="delete-btn" onclick="deleteTask(this)">Delete</button>
    `;

    li.addEventListener("click", function () {
        li.classList.toggle("completed");
    });

    taskList.appendChild(li);
}

function deleteTask(button) {
    let li = button.parentElement;
    let taskText = li.textContent.replace("Delete", "").trim();

    removeTask(taskText);
    li.remove();
}

// Save tasks to local storage
function saveTask(task) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load tasks from local storage
function loadTasks() {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(createTaskElement);
}

// Remove single task from storage
function removeTask(task) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks = tasks.filter(t => t !== task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}