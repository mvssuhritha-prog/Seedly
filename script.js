const taskInput = document.getElementById("task-input");
const addTaskButton = document.getElementById("add-task");
const taskList = document.getElementById("task-list");
const priorityInput = document.getElementById("priority");
const dueDateInput = document.getElementById("due-date");
const tagInput = document.getElementById("tag");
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
    taskList.appendChild(newTask);

    taskInput.value = "";
    
});
