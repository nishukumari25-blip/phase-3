let tasks = []; // Array to store tasks

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Add Task
addBtn.addEventListener("click", function () {
  if (taskInput.value === "") {
    alert("Please enter a task");
    return;
  }

  let task = {
    text: taskInput.value,
    completed: false
  };

  tasks.push(task);
  taskInput.value = "";
  showTasks();
});

// Show Tasks
function showTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    let li = document.createElement("li");

    if (task.completed) {
      li.classList.add("completed");
    }

    let span = document.createElement("span");
    span.textContent = task.text;

    // Complete task
    span.addEventListener("click", function () {
      tasks[index].completed = !tasks[index].completed;
      showTasks();
    });

    // Delete task
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "X";
    deleteBtn.classList.add("delete-btn");

    deleteBtn.addEventListener("click", function () {
      tasks.splice(index, 1);
      showTasks();
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });
}
