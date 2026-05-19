class Task {
  constructor(id, name) {
    this.id = id;
    this.name = name;
  }
}

class TaskManager {
  constructor() {
    this.tasks = [];
    this.currentId = 1;
  }

  addTask(name) {
    const task = new Task(this.currentId, name);
    this.tasks.push(task);
    this.currentId++;
    this.render();
  }

  deleteTask(id) {
    this.tasks = this.tasks.filter(task => task.id !== id);
    this.render();
  }

  render() {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    this.tasks.forEach(task => {
      const card = document.createElement("div");
      card.className = "task-card";

      card.innerHTML = `
        <h3>${task.name}</h3>
        <p>ID: ${task.id}</p>
        <button onclick="taskManager.deleteTask(${task.id})">
          Delete
        </button>
      `;

      taskList.appendChild(card);
    });
  }
}

const taskManager = new TaskManager();

function addTask() {
  const input = document.getElementById("taskName");
  const taskName = input.value.trim();

  if (taskName !== "") {
    taskManager.addTask(taskName);
    input.value = "";
  }
}