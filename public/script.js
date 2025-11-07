// const taskForm = document.getElementById("taskForm");
// const taskList = document.getElementById("taskList");

// async function fetchTasks() {
//     const res = await fetch("/api/tasks");
//     const tasks = await res.json();

//     taskList.innerHTML = "";
//     tasks.forEach(task => {
//         const li = document.createElement("li");
//         li.textContent = `${task.title} - ${task.description || ""}`;
//         taskList.appendChild(li);
//     });
// }

// taskForm.addEventListener("submit", async (e) => {
//   e.preventDefault();
  
//   const title = document.getElementsById("title").value;
//   const description = document.getElementById("description").value;

//   const res = await fetch("/api/tasks", {
//     method: "POST",
//     headers: { "Content-Type": "applicatioin/json" },
//     body: JSON.stringify({ title, description }),
//   });

//   if (res.ok) {
//     document.getElementById("title").value = "";
//     document.getElementById("description").value = "";
//     fetchTasks();
//   } else {
//     alert("Failed to add Tasl");
//   }
// });

// fetchTasks();

const taskForm = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");

// Fetch and display all tasks
async function loadTasks() {
  taskList.innerHTML = "";
  const res = await fetch("/api/tasks");
  const tasks = await res.json();

  tasks.forEach(task => {
    const li = document.createElement("li");
    li.innerHTML = `
      <div>
        <strong>${task.title}</strong><br/>
        <small>${task.description || ""}</small>
      </div>
      <button class="delete-btn" onclick="deleteTask(${task.id})">Delete</button>
    `;
    taskList.appendChild(li);
  });
}

// Add new task
taskForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const title = document.getElementById("title").value;
  const description = document.getElementById("description").value;

  await fetch("/api/tasks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, description })
  });

  taskForm.reset();
  loadTasks();
});

// Delete a task
async function deleteTask(id) {
  await fetch(`/api/tasks/${id}`, { method: "DELETE" });
  loadTasks();
}

// Load tasks when the page opens
loadTasks();
