const taskInput = document.getElementById("task-input");
const addTaskButton = document.getElementById("add-task");
const taskList = document.getElementById("task-list");
const priorityInput = document.getElementById("priority");
const dueDateInput = document.getElementById("due-date");
const tagInput = document.getElementById("tag");
const searchInput = document.getElementById("search-input");

searchInput.addEventListener("input", function() {
    const activeButton = document.querySelector(".filter-btn.active");
    const currentFilter = activeButton.dataset.filter;

    filterTasks(currentFilter);
});


let taskBeingEdited = null;
let taskDataBeingEdited = null;
let tasks = [];
const savedTasks = localStorage.getItem("tasks");

if(savedTasks !== null){
    tasks = JSON.parse(savedTasks);
}

tasks.forEach(function(taskData) {
    displayTask(taskData);
});
 
console.log(tasks);

function displayTask(taskData){
    const newTask = document.createElement("li");
    const taskDetails = document.createElement("div");
    taskDetails.classList.add("task-details");
    const taskName = document.createElement("span");
    taskName.classList.add("task-name");
    taskName.textContent = taskData.name ;
    taskDetails.appendChild(taskName);
    const taskPriority = document.createElement("span");
    taskPriority.classList.add("task-priority");
    taskPriority.textContent = taskData.priority;
    taskDetails.appendChild(taskPriority);
    const taskDate = document.createElement("span");
    taskDate.classList.add("task-date");
    taskDate.textContent = taskData.dueDate;
    taskDetails.appendChild(taskDate);
    const taskTag = document.createElement("span");
    taskTag.classList.add("task-tag");
    taskTag.textContent = taskData.tag;
    taskDetails.appendChild(taskTag);
    const checkbox = document.createElement("input");

    checkbox.type = "checkbox";

    checkbox.checked = taskData.completed || false;
    newTask.classList.toggle("completed", checkbox.checked);

    checkbox.addEventListener("change", function() {
    taskData.completed = checkbox.checked;

    newTask.classList.toggle("completed", taskData.completed);

    localStorage.setItem("tasks", JSON.stringify(tasks));
    });

    newTask.appendChild(checkbox);
    newTask.appendChild(taskDetails);

    const editButton = document.createElement("button");
    editButton.textContent = "Edit";
    editButton.classList.add("edit-btn");
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.classList.add("delete-btn");
    const taskActions = document.createElement("div");
    taskActions.classList.add("task-actions");

    taskActions.appendChild(editButton);
    taskActions.appendChild(deleteButton);

    newTask.appendChild(taskActions);

    editButton.addEventListener("click", function() {
    taskInput.value = taskName.textContent;
    priorityInput.value = taskPriority.textContent;
    dueDateInput.value = taskDate.textContent;
    tagInput.value = taskTag.textContent;

    taskBeingEdited = newTask;
    taskDataBeingEdited = taskData;
    addTaskButton.textContent = "Update Task";
    });

    deleteButton.addEventListener("click", function() {
    const confirmDelete = confirm("Are you sure you want to delete this task?");

    if (confirmDelete) {
        if (taskBeingEdited === newTask) {
            taskBeingEdited = null;
            addTaskButton.textContent = "Add Task";
            taskInput.value = "";
        }

        tasks = tasks.filter(function(item) {
            return item !== taskData;
            });

        localStorage.setItem("tasks", JSON.stringify(tasks));
       
        newTask.remove();
    }
    });

    taskList.appendChild(newTask);
}

addTaskButton.addEventListener("click", function(){
   const task = taskInput.value.trim();
   
   const taskData ={
        name: task,
        priority: priorityInput.value,
        dueDate: dueDateInput.value,
        tag: tagInput.value,
        completed: false
   };
   
   
   const priority = priorityInput.value;
   const dueDate = dueDateInput.value;
   const tag = tagInput.value;
   
   if(task == "" ){
    alert("Please enter a task! 🌱");
    return;
   }
   if(taskBeingEdited !== null){
    
    const editedTaskName = taskBeingEdited.querySelector(".task-name");
    editedTaskName.textContent = task;
    

    const editedTaskPriority = taskBeingEdited.querySelector(".task-priority");
    editedTaskPriority.textContent = priorityInput.value;
    const editedTaskDate = taskBeingEdited.querySelector(".task-date");
    editedTaskDate.textContent = dueDateInput.value;
    const editedTaskTag = taskBeingEdited.querySelector(".task-tag");
    editedTaskTag.textContent = tagInput.value;
    taskDataBeingEdited.name = task;
    taskDataBeingEdited.priority = priorityInput.value;
    taskDataBeingEdited.dueDate = dueDateInput.value;
    taskDataBeingEdited.tag = tagInput.value;

    localStorage.setItem("tasks", JSON.stringify(tasks));
    taskBeingEdited = null;
    taskDataBeingEdited = null;
    addTaskButton.textContent = "Add Task";
    taskInput.value = "";
    priorityInput.selectedIndex = 0;
    dueDateInput.value = "";
    tagInput.selectedIndex = 0;
    return;
   }
   tasks.push(taskData);
   localStorage.setItem("tasks",JSON.stringify(tasks));
   
   displayTask(taskData);
    taskInput.value = "";
    priorityInput.selectedIndex = 0;
    dueDateInput.value = "";
    tagInput.selectedIndex = 0;
    
});
const filterButtons = document.querySelectorAll(".filter-btn");
function filterTasks(filter) {
    const searchText = searchInput.value.toLowerCase();

    tasks.forEach(function(taskData, index) {
        const taskElement = taskList.children[index];

        const matchesFilter =
            filter === "all" ||
            (filter === "pending" && !taskData.completed) ||
            (filter === "completed" && taskData.completed);

        const matchesSearch =
            taskData.name.toLowerCase().includes(searchText);

        if (matchesFilter && matchesSearch) {
            taskElement.style.display = "";
        } else {
            taskElement.style.display = "none";
        }
    });
}

filterButtons.forEach(function(button) {
    button.addEventListener("click", function() {

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        filterTasks(button.dataset.filter);
    });
});