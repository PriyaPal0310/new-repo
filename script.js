const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", addTask);

function addTask(){
    if(input.value === ""){
        alert("Please enter a task");
        return;
    }

    const li = document.createElement("li");
    li.innerHTML = `
        <span>${input.value}</span>
        <button onclick="removeTask(this)">Delete</button>
    `;

    taskList.appendChild(li);
    input.value = "";
}

function removeTask(btn){
    btn.parentElement.remove();
}