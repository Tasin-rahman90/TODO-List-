const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

loadTasks();

function addTask() {
  if (taskInput.value === "") {
    alert("Please enter a task");
    return;
  }

  createTask(taskInput.value);
  saveTask(taskInput.value);

  taskInput.value = "";
}

function createTask(taskText) {
  let li = document.createElement("li");

  li.innerHTML = `
    <span>${taskText}</span>
    <span class="delete">X</span>
  `;

  li.addEventListener("click", function () {
    li.classList.toggle("completed");
  });

  li.querySelector(".delete").addEventListener("click", function (e) {
    e.stopPropagation();
    li.remove();
    deleteTask(taskText);
  });

  taskList.appendChild(li);
}

function saveTask(task) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(task => createTask(task));
}

function deleteTask(taskText) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = tasks.filter(task => task !== taskText);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}