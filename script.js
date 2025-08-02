////DOM ELEMENTS SELECTION
const taskInput = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");
const emptyState = document.getElementById("empty-state");
const totalTaskElement = document.getElementById("total-tasks");
const completedTask = document.getElementById("completed-tasks");
const pendingTask = document.getElementById("pending-tasks");
const filterButtons = document.querySelectorAll(".filter-btn");

////TASK DATA  STORAGE
let tasks = [];
let taskIdCounter = 1;
let currentFilter = "all";

///CLICK EVENT ON BUTTON

addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    addTask();
  }
});

////iNPUT VALIDATION
taskInput.addEventListener("input", function () {
  const isEmpty = this.value.trim() === "";
  addBtn.disabled = isEmpty;
});

////FILTERING BUTTON AND REMOVING/ADDING ACTIVE STATE
filterButtons.forEach((btn) => {
  btn.addEventListener("click", function () {
    filterButtons.forEach((b) => b.classList.remove("active"));
    this.classList.add("active");
    currentFilter = this.dataset.filter;
    renderTask();
  });
});

///Adding Task
function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter task");
    return;
  }

  ////create task object
  const task = {
    id: taskIdCounter++,
    text: taskText,
    completed: false,
    createdAt: new Date(),
  };

  ////Updating the Array with new task
  tasks.push(task);

  ///Clear input
  taskInput.value = "";
  addBtn.disabled = true;

  ///update ui

  renderTask();
  updateTask();
}

function toggleTask(taskId) {
  const task = tasks.find((y) => y.id === taskId);

  if (task) {
    task.completed = !task.completed;
    renderTask();
    updateTask();
  }
}

function deleteTask(taskId) {
  if (confirm("Are you sure you want to delete this task?")) {
    tasks = tasks.filter((y) => y.id !== taskId);

    renderTask();
    updateTask();
  }
}

function editTheTask(taskId) {
  const task = tasks.find((y) => y.id === taskId);
  if (!task) return;

  const taskElement = document.querySelector(`[data-task-id="${taskId}"]`);
  const taskText = taskElement.querySelector(".task-text");
  const taskActions = taskElement.querySelector(".task-actions");

  const presentText = task.text;
  taskText.innerHTML = `<input type="text" class="task-input-edit" value="${presentText}" maxlength="150">`;

  // save/cancel buttons
  taskActions.innerHTML = `
        <button class="btn save-btn" onclick="saveTask(${taskId})">Save</button>
        <button class="btn cancel-btn" onclick="cancelEdit(${taskId})">Cancel</button>
    `;

  // the input
  const input = taskText.querySelector(".task-input-edit");
  input.focus();
  input.select();

  // Allow Enter to save
  input.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      saveTask(taskId);
    }
  });
}

function saveTask(taskId) {
  const task = tasks.find((y) => y.id === taskId);
  if (!task) return;

  const taskElement = document.querySelector(`[data-task-id="${taskId}"]`);
  const input = taskElement.querySelector(".task-input-edit");
  const newText = input.value.trim();

  if (newText === "") {
    alert("Task cannot be empty!");
    return;
  }

  //  to update the task text
  task.text = newText;

  // render tasks again
  renderTask();
}

function cancelEdit(taskId) {
  // to allow to re-edit
  renderTask();
}
function renderTask() {
  taskList.innerHTML = "";

  let filteredTask = tasks;

  if (currentFilter === "completed") {
    filteredTask = tasks.filter((y) => y.completed);
  } else if (currentFilter === "pending") {
    filteredTask = tasks.filter((y) => !y.completed);
  }

  if (filteredTask.length === 0) {
    emptyState.style.display = "block";
    return;
  } else {
    emptyState.style.display = "none";
  }
  filteredTask.forEach((task) => {
    const taskElement = createTaskElement(task);
    taskList.appendChild(taskElement);
  });
}

function createTaskElement(task) {
  const li = document.createElement("li");

  li.className = `task-item ${task.completed ? "completed" : ""}`;

  li.setAttribute("data-task-id", task.id);

  li.innerHTML = `
        <div class="task-content">
            <input type="checkbox" class="task-checkbox" ${
              task.completed ? "checked" : ""
            }
                onchange="toggleTask (${task.id})">

            <span class="task-text${task.completed ? "completed" : ""}">${
    task.text
  }</span>
            <div class="task-actions">
                <button class="btn edit-btn" onclick="editTheTask(${
                  task.id
                })">Edit</button>
                <button class="btn delete-btn" onclick="deleteTask(${
                  task.id
                })">Delete</button>
            </div>
        
        </div>
    
    `;

  return li;
}
function updateTask() {
  const total = tasks.length;
  const completed = tasks.filter((y) => y.completed).length;
  const pending = total - completed;

  totalTaskElement.textContent = total;
  completedTask.textContent = completed;
  pendingTask.textContent = pending;
}

function init() {
  addBtn.disabled = true;
  renderTask();
  updateTask();
}

init();
