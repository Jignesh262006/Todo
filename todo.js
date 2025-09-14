const taskInput = document.getElementById("taskInput");
const addTaskButton = document.getElementById("taskAdd");
const dropdownMenu = document.getElementById("dropdown-menu");

addTaskButton.addEventListener("click", AddTask);
showTodoTasks();

// Allow Enter key to add a task
taskInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        AddTask();
    }
});


function filterTasks(filter) {
    var tasksList = localStorage.getItem("Tasks");
    let taskList = document.getElementById("taskList");
    taskList.innerHTML = "";
    if (tasksList) {
        let tasks = JSON.parse(tasksList) || [];
        if (!Array.isArray(tasks)) tasks = [tasks];

        let filteredTasks = [];
        if (filter === "Remaining") {
            filteredTasks = tasks.filter(task => !task.completed);
        } else if (filter === "Completed") {
            filteredTasks = tasks.filter(task => task.completed);
        } else {
            filteredTasks = tasks;
        }

        filteredTasks.forEach((task, index) => createTaskElement(task, tasks, index));
    }
}

dropdownMenu.addEventListener("change", function () {
    filterTasks(this.value);
});

function showTodoTasks() {
    var tasksList = localStorage.getItem("Tasks");
    let taskList = document.getElementById("taskList");
    taskList.innerHTML = "";
    if (tasksList) {
        let tasks = JSON.parse(tasksList) || [];
        if (!Array.isArray(tasks)) tasks = [tasks];

        tasks.forEach((task, index) => createTaskElement(task, tasks, index));
    }
}

function createTaskElement(task, tasks, index) {
    const li = document.createElement("li");
    li.classList.add('border', 'p-2', 'mb-2', 'rounded', 'bg-light', 'd-flex', 'align-items-center', 'justify-content-between');

    // Task text with checkbox
    const leftDiv = document.createElement("div");
    leftDiv.classList.add("d-flex", "align-items-center");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.classList.add('form-check-input', 'me-2');
    checkbox.checked = task.completed;

    const span = document.createElement("span");
    span.textContent = task.taskName;
    if (task.completed) {
        span.classList.add('text-decoration-line-through');
    }

    checkbox.addEventListener("change", function () {
        task.completed = this.checked;
        localStorage.setItem("Tasks", JSON.stringify(tasks));
        if (this.checked) {
            span.classList.add('text-decoration-line-through');
        } else {
            span.classList.remove('text-decoration-line-through');
        }
    });

    leftDiv.appendChild(checkbox);
    leftDiv.appendChild(span);

    // Buttons (icons)
    const rightDiv = document.createElement("div");

    const editButton = document.createElement("button");
    editButton.classList.add('btn', 'btn-warning', 'btn-sm', 'me-2');
    editButton.innerHTML = '<i class="bi bi-pencil"></i>';
    editButton.addEventListener("click", function () {
        editTask(task, tasks, index);
    });

    const delButton = document.createElement("button");
    delButton.classList.add('btn', 'btn-danger', 'btn-sm');
    delButton.innerHTML = '<i class="bi bi-trash"></i>';
    delButton.addEventListener("click", function () {
        let updatedTasks = tasks.filter((_, i) => i !== index);
        localStorage.setItem("Tasks", JSON.stringify(updatedTasks));
        showTodoTasks();
    });

    rightDiv.appendChild(editButton);
    rightDiv.appendChild(delButton);

    li.appendChild(leftDiv);
    li.appendChild(rightDiv);

    document.getElementById("taskList").appendChild(li);
}

function editTask(task, tasks, index) {
    const taskList = document.getElementById("taskList");
    const li = taskList.children[index];

    const input = document.createElement("input");
    input.type = "text";
    input.value = task.taskName;
    input.classList.add("form-control", "me-2");

    const saveButton = document.createElement("button");
    saveButton.classList.add("btn", "btn-success", "btn-sm", "me-2");
    saveButton.textContent = "Save";

    saveButton.addEventListener("click", function () {
        task.taskName = input.value;
        localStorage.setItem("Tasks", JSON.stringify(tasks));
        showTodoTasks();
    });

    const cancelButton = document.createElement("button");
    cancelButton.classList.add("btn", "btn-secondary", "btn-sm");
    cancelButton.textContent = "Cancel";
    cancelButton.addEventListener("click", function () {
        showTodoTasks();
    });

    li.innerHTML = "";
    li.appendChild(input);
    li.appendChild(saveButton);
    li.appendChild(cancelButton);
}

function AddTask() {
    var tasksList = localStorage.getItem("Tasks");
    let tasks = [];
    if (tasksList) {
        try {
            tasks = JSON.parse(tasksList);
            if (!Array.isArray(tasks)) tasks = [tasks];
        } catch (e) {
            tasks = [];
        }
    }

    const select = document.getElementById("todos");
    const selectedOption = select.options[select.selectedIndex].text;
    let isCompleted = (selectedOption === "Completed");
    let itemTask = { taskName: taskInput.value.trim(), completed: isCompleted };

    if (itemTask.taskName !== "") {
        tasks.unshift(itemTask);
        localStorage.setItem("Tasks", JSON.stringify(tasks));
        showTodoTasks();
    }

    taskInput.value = "";
}
