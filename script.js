const taskInput = document.getElementById("task-input");
const addTaskButton = document.getElementById("add-task");
const taskList = document.getElementById("task-list");
const priorityInput = document.getElementById("priority");
const dueDateInput = document.getElementById("due-date");
const tagInput = document.getElementById("tag");
let taskBeingEdited = null;
addTaskButton.addEventListener("click", function(){
   const task = taskInput.value.trim();
   const priority = priorityInput.value;
   const dueDate = dueDateInput.value;
   const tag = tagInput.value;
   console.log(priority);
   console.log(dueDate);
   console.log(tag);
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
    taskBeingEdited = null;
    addTaskButton.textContent = "Add Task";
    taskInput.value = "";
    priorityInput.selectedIndex = 0;
    dueDateInput.value = "";
    tagInput.selectedIndex = 0;
    return;
   }
    const newTask = document.createElement("li");
    const taskDetails = document.createElement("div");
    taskDetails.classList.add("task-details");
    const taskName = document.createElement("span");
    taskName.classList.add("task-name");
    taskName.textContent = task;
    taskDetails.appendChild(taskName);
    const taskPriority = document.createElement("span");

    taskPriority.classList.add("task-priority");
    taskPriority.textContent = priority;

    taskDetails.appendChild(taskPriority);

    const taskDate = document.createElement("span");

    taskDate.classList.add("task-date");
    taskDate.textContent = dueDate;

    taskDetails.appendChild(taskDate);

    const taskTag = document.createElement("span");

    taskTag.classList.add("task-tag");
    taskTag.textContent = tag;

    taskDetails.appendChild(taskTag);
    const checkbox = document.createElement("input");

    checkbox.type = "checkbox";

    checkbox.addEventListener("change",function(){

        newTask.classList.toggle("completed");
    });

    newTask.appendChild(checkbox);
    newTask.appendChild(taskDetails);

    const editButton = document.createElement("button");
    editButton.textContent = "Edit";
    editButton.classList.add("edit-btn");
    const taskActions = document.createElement("div");
    taskActions.classList.add("task-actions");
    taskActions.appendChild(editButton);

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.classList.add("delete-btn");
    taskActions.appendChild(deleteButton);

    deleteButton.addEventListener("click", function(){
        
        const confirmDelete = confirm("Are you sure you want to delete this task??");
        if(confirmDelete){

            if(taskBeingEdited === newTask){
        taskBeingEdited = null;
        addTaskButton.textContent = "Add Task";
        taskInput.value = "";
    }

        newTask.remove();
        }
        
    });

    editButton.addEventListener("click", function(){
        taskInput.value = taskName.textContent;
                priorityInput.value = taskPriority.textContent;
        taskBeingEdited = newTask;
        addTaskButton.textContent = "Update Task";

    });

    newTask.appendChild(taskActions);

    taskList.appendChild(newTask);

    taskInput.value = "";
    priorityInput.selectedIndex = 0;
    dueDateInput.value = "";
    tagInput.selectedIndex = 0;
    
});
