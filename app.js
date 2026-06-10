// TASK STORAGE

let tasks =
JSON.parse(
localStorage.getItem("tasks")
) || [];

// ADD TASK

function addTask(){

const title =
document.getElementById("title")?.value;

if(!title) return;

const description =
document.getElementById("description").value;

const priority =
document.getElementById("priority").value;

const dueDate =
document.getElementById("dueDate").value;

const member =
document.getElementById("member").value;

tasks.push({

title,
description,
priority,
dueDate,
member,
status:"todo"

});

saveTasks();

renderTasks();

clearForm();

}

// SAVE

function saveTasks(){

localStorage.setItem(
"tasks",
JSON.stringify(tasks)
);

}

// CLEAR

function clearForm(){

document.getElementById("title").value="";
document.getElementById("description").value="";
document.getElementById("member").value="";
document.getElementById("dueDate").value="";

}

// RENDER TASKS

function renderTasks(){

const todo =
document.getElementById("todoList");

const progress =
document.getElementById("progressList");

const done =
document.getElementById("doneList");

if(!todo) return;

todo.innerHTML="";
progress.innerHTML="";
done.innerHTML="";

tasks.forEach((task,index)=>{

const html = `

<div class="task">

<h3>${task.title}</h3>

<p>${task.description}</p>

<p>👤 ${task.member}</p>

<p>🔥 ${task.priority}</p>

<button onclick="moveTask(${index})">
Move
</button>

<button onclick="deleteTask(${index})">
Delete
</button>

</div>

`;

if(task.status==="todo")
todo.innerHTML += html;

else if(task.status==="progress")
progress.innerHTML += html;

else
done.innerHTML += html;

});

}

// MOVE TASK

function moveTask(index){

if(tasks[index].status==="todo")
tasks[index].status="progress";

else if(tasks[index].status==="progress")
tasks[index].status="done";

saveTasks();

renderTasks();

}

// DELETE

function deleteTask(index){

tasks.splice(index,1);

saveTasks();

renderTasks();

}

// SEARCH

const search =
document.getElementById("searchTask");

if(search){

search.addEventListener(
"keyup",
function(){

const keyword =
this.value.toLowerCase();

document
.querySelectorAll(".task")
.forEach(task=>{

task.style.display =
task.innerText
.toLowerCase()
.includes(keyword)
?
"block"
:
"none";

});

});

}

// CALENDAR

const calendar =
document.getElementById(
"calendarGrid"
);

if(calendar){

for(let i=1;i<=31;i++){

calendar.innerHTML +=

`<div class="day">${i}</div>`;

}

}

// DARK MODE

const themeBtn =
document.getElementById(
"themeToggle"
);

if(themeBtn){

themeBtn.addEventListener(
"click",
()=>{

document.body.classList.toggle(
"dark-mode"
);

});

}

// LOAD TASKS

renderTasks();
// =======================
// QUICK ACTIONS
// =======================

function goToTasks() {
    window.location.href = "tasks.html";
}

function goToTeam() {
    window.location.href = "team.html";
}

function goToCalendar() {
    window.location.href = "calendar.html";
}

function setGoal() {

    let goal = prompt(
        "Enter today's goal:"
    );

    if(goal){

        localStorage.setItem(
            "dailyGoal",
            goal
        );

        let goalBox =
        document.getElementById(
            "goalDisplay"
        );

        if(goalBox){
            goalBox.innerHTML =
            "✅ " + goal;
        }

        alert(
            "🎯 Goal Saved Successfully!"
        );

    }

}

// =======================
// LOAD GOAL
// =======================

window.addEventListener(
"load",
function(){

    let goal =
    localStorage.getItem(
        "dailyGoal"
    );

    let goalBox =
    document.getElementById(
        "goalDisplay"
    );

    if(goal && goalBox){

        goalBox.innerHTML =
        "✅ " + goal;

    }

});

// =======================
// DAILY REWARD
// =======================

function claimReward(){

    alert(
        "🏆 Congratulations!\nYou earned 50 XP!"
    );

}