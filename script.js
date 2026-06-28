const taskInput = document.getElementById("taskInput");
const dueDateInput = document.getElementById("dueDate");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");

let tasks =
JSON.parse(localStorage.getItem("tasks")) || [];

renderTasks();

function addTask(){

const text = taskInput.value.trim();

if(text === ""){
alert("Please enter a task");
return;
}

tasks.push({
id: Date.now(),
text: text,
dueDate: dueDateInput.value,
completed: false
});

taskInput.value = "";
dueDateInput.value = "";

saveTasks();
renderTasks();
}

function renderTasks(){

taskList.innerHTML = "";

const searchText =
searchInput.value.toLowerCase();

const filteredTasks = tasks.filter(task =>
task.text.toLowerCase().includes(searchText)
);

filteredTasks.forEach(task=>{

const li = document.createElement("li");

if(task.completed){
li.classList.add("checked");
}

li.innerHTML = `
<div>
<strong>${task.text}</strong><br>
<small>${task.dueDate || "No Due Date"}</small>
</div>

<div class="actions">
<span class="edit">✏️</span>
<span class="delete">❌</span>
</div>
`;

li.addEventListener("click",function(e){

if(
e.target.classList.contains("edit") ||
e.target.classList.contains("delete")
)return;

task.completed = !task.completed;

saveTasks();
renderTasks();
});

li.querySelector(".delete")
.addEventListener("click",()=>{

tasks = tasks.filter(t=>t.id!==task.id);

saveTasks();
renderTasks();
});

li.querySelector(".edit")
.addEventListener("click",()=>{

const newText =
prompt("Edit Task",task.text);

if(newText && newText.trim()!==""){

task.text = newText.trim();

saveTasks();
renderTasks();
}
});

taskList.appendChild(li);
});

updateStats();

document.getElementById("emptyMessage")
.style.display =
tasks.length === 0 ? "block" : "none";
}

function updateStats(){

const total = tasks.length;

const completed =
tasks.filter(task=>task.completed).length;

const pending = total - completed;

document.getElementById("total").innerText =
total;

document.getElementById("completed").innerText =
completed;

document.getElementById("pending").innerText =
pending;

const percentage =
total === 0
? 0
: (completed/total)*100;

document.getElementById("progress")
.style.width = percentage + "%";

document.getElementById("progressText")
.innerText =
Math.round(percentage) + "% Completed";
}

function clearAll(){

if(confirm("Delete all tasks?")){

tasks = [];

saveTasks();
renderTasks();
}
}

function saveTasks(){

localStorage.setItem(
"tasks",
JSON.stringify(tasks)
);
}

searchInput.addEventListener(
"input",
renderTasks
);

taskInput.addEventListener(
"keypress",
function(e){

if(e.key==="Enter"){
addTask();
}
});

const themeBtn =
document.getElementById("themeBtn");

if(localStorage.getItem("theme")==="dark"){
document.body.classList.add("dark");
}

themeBtn.addEventListener("click",()=>{

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){
localStorage.setItem("theme","dark");
}else{
localStorage.setItem("theme","light");
}

});