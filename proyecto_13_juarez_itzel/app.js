const form = document.getElementById("form");
const input = document.getElementById("input");
const taskList = document.getElementById("tasks-list");
const template = document.getElementById("template").content;
const fragment = document.createDocumentFragment();

let tasks = {};

document.addEventListener("DOMContentLoaded", () => {
if (localStorage.getItem("tasks")) {
tasks = JSON.parse(localStorage.getItem("tasks"));
}
printTasks();
});

form.addEventListener("submit", (event) => {
event.preventDefault();
setTasks();
});

const setTasks = () => {
const text = input.value.trim();

if (text === "") {
alert("Escribe una tarea antes de agregarla.");
input.focus();
return;
}

const task = {
id: Date.now(),
text: text,
state: false
};

tasks[task.id] = task;
form.reset();
printTasks();
};

const printTasks = () => {
localStorage.setItem("tasks", JSON.stringify(tasks));

if (Object.values(tasks).length === 0) {
taskList.innerHTML = '<div class="alert"><span>No hay tareas registradas</span></div>';
return;
}

taskList.innerHTML = "";

Object.values(tasks).forEach((task) => {
const clone = template.cloneNode(true);
clone.querySelector(".task_text").textContent = task.text;

clone.querySelector(".task_undo-icon").dataset.id = task.id;
clone.querySelector(".task_check-icon").dataset.id = task.id;
clone.querySelector(".task_trash-icon").dataset.id = task.id;

if (task.state) {
clone.querySelector(".task_main").classList.replace("yellow", "green");
clone.querySelector(".task_check-icon").classList.replace("d-block", "d-none");
clone.querySelector(".task_undo-icon").classList.replace("d-none", "d-block");
clone.querySelector(".task_text").classList.add("line-through");
} else {
clone.querySelector(".task_main").classList.replace("green", "yellow");
clone.querySelector(".task_check-icon").classList.replace("d-none", "d-block");
clone.querySelector(".task_undo-icon").classList.replace("d-block", "d-none");
clone.querySelector(".task_text").classList.remove("line-through");
}

fragment.appendChild(clone);
});

taskList.appendChild(fragment);
};

taskList.addEventListener("click", (event) => {
const action = event.target.closest("button[data-id]");
if (!action) return;

const id = action.dataset.id;

if (action.classList.contains("task_check-icon")) {
tasks[id].state = true;
} else if (action.classList.contains("task_undo-icon")) {
tasks[id].state = false;
} else if (action.classList.contains("task_trash-icon")) {
delete tasks[id];
}

printTasks();
});