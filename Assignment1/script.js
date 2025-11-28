const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");


let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


function saveTasks() {
localStorage.setItem("tasks", JSON.stringify(tasks));
}


function showTasks() {
taskList.innerHTML = "";
tasks.forEach((task, index) => {
const li = document.createElement("li");
li.className = "taskItem";
li.innerHTML = `
<span>${task}</span>
<div class="btns">
<button onclick="editTask(${index})">Edit</button>
<button onclick="deleteTask(${index})">Delete</button>
</div>
`;
taskList.appendChild(li);
});
}


addBtn.addEventListener("click", () => {
if (input.value.trim() === "") return;
tasks.push(input.value);
input.value = "";
saveTasks();
showTasks();
});


function deleteTask(i) {
tasks.splice(i, 1);
saveTasks();
showTasks();
}


function editTask(i) {
let newTask = prompt("Edit task", tasks[i]);
if (newTask !== null && newTask.trim() !== "") {
tasks[i] = newTask;
saveTasks();
showTasks();
}
}


showTasks();