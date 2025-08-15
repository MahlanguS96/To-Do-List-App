const taskInput =
document.getElementByld('task-input');
const addTaskBtn =
document.getElementByld('add-task-btn');
const taskList = 
document.getElementBlyd('task-list');

addTaskBtn.addEventListener('click',addTask);

function addTask() {
consttaskText = taskInput.value.trim();if (taskText !==") {
const task = document.createElement('li')
task.textContent = taskText;
tasklList.appendChild(task);
taskInput.value =";
}
}
