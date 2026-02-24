const API_URL = "http://localhost:5000/tasks";

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const totalTasks = document.getElementById("totalTasks");

// Load tasks when page opens
window.onload = loadTasks;

// Update count
function updateCount() {
    totalTasks.textContent = taskList.children.length;
}

// Load tasks from MongoDB
async function loadTasks() {
    const res = await fetch(API_URL);
    const tasks = await res.json();

    taskList.innerHTML = "";

    tasks.forEach(task => {
        createTaskElement(task);
    });

    updateCount();
}

// Add Task
addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function(e) {
    if (e.key === "Enter") addTask();
});

async function addTask() {
    let taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    const res = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ text: taskText })
    });

    const newTask = await res.json();
    createTaskElement(newTask);

    taskInput.value = "";
    updateCount();
}

// Create Task Element
function createTaskElement(task) {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = task.text;

    if (task.completed) {
        span.classList.add("completed");
    }

    // Toggle complete
    span.addEventListener("click", async function() {
        const res = await fetch(API_URL + "/" + task._id, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                completed: !task.completed
            })
        });

        task.completed = !task.completed;
        span.classList.toggle("completed");
    });

    // Delete
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", async function() {
        await fetch(API_URL + "/" + task._id, {
            method: "DELETE"
        });

        li.remove();
        updateCount();
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
}