let darkMode = false;

// Get elements
const toggleButton = document.getElementById("togglebtn");
const clearButton = document.getElementById("clear-tasks");
const addButton = document.getElementById("add-task");
const taskInput = document.getElementById("new-task");
const taskList = document.getElementById("task-list");
const emptyMessage = document.getElementById("empty-message");
const taskCount = document.getElementById("task-count");

// ==============================
// DARK MODE
// ==============================

toggleButton.addEventListener("click", function () {


darkMode = !darkMode;

if (darkMode) {

    document.body.style.background = "#121212";

    toggleButton.innerHTML = "☀️ Light Mode";

    document.getElementById("todo-container").style.background = "#1e1e1e";

    document.querySelector(".list-header h2").style.color = "white";

    emptyMessage.style.color = "#aaa";

    document.querySelectorAll("#task-list li").forEach(function (task) {
        task.style.background = "#292929";
        task.style.color = "white";
    });

} else {

    document.body.style.background =
        "linear-gradient(135deg, #667eea, #764ba2)";

    toggleButton.innerHTML = "🌙 Dark Mode";

    document.getElementById("todo-container").style.background = "white";

    document.querySelector(".list-header h2").style.color = "#222";

    emptyMessage.style.color = "#888";

    document.querySelectorAll("#task-list li").forEach(function (task) {
        task.style.background = "#f5f6fa";
        task.style.color = "#333";
    });
}


});

// ==============================
// ADD TASK
// ==============================

function addTask() {


const value = taskInput.value.trim();

if (value === "") {
    alert("Please enter a task!");
    return;
}

// Create list item
const li = document.createElement("li");

// Create task text
const span = document.createElement("span");

span.textContent = value;

// Create delete button
const deleteButton = document.createElement("button");

deleteButton.textContent = "Delete";

// Delete task
deleteButton.addEventListener("click", function () {

    li.remove();

    updateTasks();

});

// Add elements
li.appendChild(span);
li.appendChild(deleteButton);

taskList.appendChild(li);

// Clear input
taskInput.value = "";

updateTasks();


}

// ==============================
// ADD BUTTON
// ==============================

addButton.addEventListener("click", function () {
addTask();
});

// ==============================
// ENTER KEY
// ==============================

taskInput.addEventListener("keydown", function (event) {


if (event.key === "Enter") {
    addTask();
}


});

// ==============================
// CLEAR ALL
// ==============================

clearButton.addEventListener("click", function () {


taskList.innerHTML = "";

updateTasks();


});

// ==============================
// UPDATE TASK COUNT
// ==============================

function updateTasks() {


const totalTasks = taskList.children.length;

if (totalTasks === 0) {

    emptyMessage.style.display = "block";

    taskCount.textContent = "0 Tasks";

} else {

    emptyMessage.style.display = "none";

    if (totalTasks === 1) {
        taskCount.textContent = "1 Task";
    } else {
        taskCount.textContent = totalTasks + " Tasks";
    }
}


}

// ==============================
// INITIAL STATE
// ==============================

updateTasks();
