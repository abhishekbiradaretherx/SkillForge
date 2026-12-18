/* ===== DARK MODE (works on every page, remembered between pages) ===== */
function applyTheme() {
    let dark = false;
    try { dark = localStorage.getItem("theme") === "dark"; } catch (e) {}
    document.body.classList.toggle("dark-mode", dark);
}

function toggleDarkMode() {
    const isDark = document.body.classList.toggle("dark-mode");
    try { localStorage.setItem("theme", isDark ? "dark" : "light"); } catch (e) {}
}

/* ===== TASK STORAGE ===== */
const DEFAULT_TASKS = [
    { text: "Revise HTML fundamentals", done: true },
    { text: "Practise CSS Flexbox", done: false },
    { text: "Learn JavaScript variables", done: false }
];

function loadTasks() {
    try {
        const saved = JSON.parse(localStorage.getItem("tasks"));
        if (Array.isArray(saved)) return saved;
    } catch (e) {}
    return DEFAULT_TASKS.map(t => ({ ...t }));
}

function saveTasks(tasks) {
    try { localStorage.setItem("tasks", JSON.stringify(tasks)); } catch (e) {}
}

/* ===== TASKS PAGE ===== */
function renderTasks() {
    const list = document.getElementById("taskList");
    if (!list) return;

    const tasks = loadTasks();
    list.innerHTML = "";

    if (tasks.length === 0) {
        const empty = document.createElement("p");
        empty.textContent = "No tasks yet. Add your first task above.";
        list.appendChild(empty);
        return;
    }

    tasks.forEach((task, index) => {
        const row = document.createElement("div");
        row.className = "task";

        const label = document.createElement("p");
        label.textContent = task.text;

        const actions = document.createElement("div");
        actions.className = "task-actions";

        const status = document.createElement("span");
        status.className = task.done ? "completed" : "pending";
        status.textContent = task.done ? "Completed" : "Pending";

        const toggleBtn = document.createElement("button");
        toggleBtn.textContent = task.done ? "Undo" : "Complete";
        toggleBtn.addEventListener("click", () => toggleTask(index));

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener("click", () => deleteTask(index));

        actions.append(status, toggleBtn, deleteBtn);
        row.append(label, actions);
        list.appendChild(row);
    });
}

function addTask() {
    const input = document.getElementById("taskInput");
    const text = input.value.trim();
    if (!text) { input.focus(); return; }

    const tasks = loadTasks();
    tasks.push({ text, done: false });
    saveTasks(tasks);
    input.value = "";
    renderTasks();
}

function toggleTask(index) {
    const tasks = loadTasks();
    tasks[index].done = !tasks[index].done;
    saveTasks(tasks);
    renderTasks();
}

function deleteTask(index) {
    const tasks = loadTasks();
    tasks.splice(index, 1);
    saveTasks(tasks);
    renderTasks();
}

/* ===== DASHBOARD COUNTS (match the real task list) ===== */
function updateDashboard() {
    const done = document.getElementById("completedCount");
    const pending = document.getElementById("pendingCount");
    if (!done || !pending) return;

    const tasks = loadTasks();
    const completed = tasks.filter(t => t.done).length;
    done.textContent = String(completed).padStart(2, "0");
    pending.textContent = String(tasks.length - completed).padStart(2, "0");
}

/* ===== INIT ===== */
document.addEventListener("DOMContentLoaded", () => {
    applyTheme();
    renderTasks();
    updateDashboard();

    const input = document.getElementById("taskInput");
    if (input) {
        input.addEventListener("keydown", e => { if (e.key === "Enter") addTask(); });
    }
});
