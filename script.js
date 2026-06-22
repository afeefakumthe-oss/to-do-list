let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";
 
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

addBtn.addEventListener("click", addTask);

function addTask() {
    if (taskInput.value.trim() === "") return;

    tasks.push({
        id: Date.now(),
        text: taskInput.value,
        completed: false
    });
    taskInput.value = "";
    saveTasks();
    renderTasks();

}
function renderTasks() {
    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task =>{
        if (currentFilter === "active") return !task.completed;
        if(currentFilter === "completed") return task.completed;
        return true;
    });
    filteredTasks.forEach(task => {
        const li = document.createElement("li");
        li.innerHTML=`
        <span class="${task.completed ? 'completed' : ''}">
            ${task.text}
        </span>
        <div>
            <button onclick = "toggleTask(${task.id})">✔️</button>
            <button onclick = "editTask(${task.id})">Edit</button>
            <button onclick = "deleteTask(${task.id})">Delete</button>

        </div>`;
        taskList.appendChild(li);
        
    });
}
function toggleTask(id) {
    tasks = tasks.map(task => 
        task.id === id
        ? {...task,completed: !task.completed}
    :task
);
    saveTasks();
    renderTasks();

}
function editTask(id) {
    const task = tasks.find(task => task.id === id);
    const newText = prompt("Edit Task", task.text);
    if(newText){
        task.text = newText;
        saveTasks();
        renderTasks();
    }
}
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
}
function filterTasks(filter) {
    currentFilter = filter;
    renderTasks();
}
function saveTasks() {
    localStorage.setItem("tasks",JSON.stringify(tasks));

}
renderTasks();