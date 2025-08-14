// Get tasks from localStorage OR start with an empty array
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Save tasks to localStorage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Show all tasks on the screen
function showTasks() {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = ""; // clear old list

    tasks.forEach((task, index) => {
        // Create task item
        const li = document.createElement("li");
        if (task.completed) {
            li.classList.add("completed");
        }

        // Task text
        const text = document.createElement("span");
        text.textContent = task.text;
        text.onclick = () => toggleTask(index);

        // Edit button
        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.onclick = () => editTask(index);

        // Delete button
        const delBtn = document.createElement("button");
        delBtn.textContent = "Delete";
        delBtn.onclick = () => deleteTask(index);

        // Add everything to the list item
        li.appendChild(text);
        li.appendChild(editBtn);
        li.appendChild(delBtn);

        // Add list item to the task list
        taskList.appendChild(li);
    });
}

// Add a new task
function addTask() {
    const input = document.getElementById("taskInput");
    const taskText = input.value.trim();

    if (taskText !== "") {
        tasks.push({ text: taskText, completed: false });
        saveTasks();
        showTasks();
        input.value = ""; // clear input box
    }
}

// Delete a task
function deleteTask(index) {
    tasks.splice(index, 1); // remove 1 task at position 'index'
    saveTasks();
    showTasks();
}

// Edit a task
function editTask(index) {
    const newText = prompt("Edit your task:", tasks[index].text);
    if (newText && newText.trim() !== "") {
        tasks[index].text = newText.trim();
        saveTasks();
        showTasks();
    }
}

// Mark a task as complete/incomplete
function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    showTasks();
}

// Event listeners
document.getElementById("addBtn").onclick = addTask;
document.getElementById("taskInput").addEventListener("keypress", (e) => {
    if (e.key === "Enter") addTask();
});

// Show tasks when page loads
showTasks();

