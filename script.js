document.addEventListener("DOMContentLoaded", function() {
    const taskInput = document.getElementById("task-input");
    const addButton = document.getElementById("add-button");
    const taskList = document.getElementById("task-list");
    const themeButton = document.getElementById("theme-button");
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    
    renderTasks();

    addButton.addEventListener("click", addTask);
    themeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark");
}); 

    function addTask() {
        const text = taskInput.value.trim();
        if (!text) return alert("tolong masukkan kegiatan!");
        tasks.push(text);
        saveTasks();
        renderTasks();
        taskInput.value = "";
    }

    function editTask(index) {
        const newText = prompt("Edit kegiatan:", tasks[index]);
        if (newText) {
            tasks[index] = newText.trim();
            saveTasks();
            renderTasks();
        }
    }

    function deleteTask(index) {
        tasks.splice(index, 1);
        saveTasks();
        renderTasks();
    }

    function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach(function (task, i) {  
    const li = document.createElement("li");
    li.textContent = task;

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.onclick = function () {
        editTask(i);
    };

    const delBtn = document.createElement("button");
    delBtn.textContent = "Hapus";
    delBtn.onclick = function () {
        deleteTask(i);
    };

    li.append(editBtn, delBtn);
    taskList.appendChild(li);
  });
}
    // simpan ke localStorage 
    function saveTasks() {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }
});
