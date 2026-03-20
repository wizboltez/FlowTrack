const API = "http://localhost:5000";

let currentProjectId = null;
let chartInstance = null;

let currentView = "workspace";

// ================= PROJECT =================

// CREATE PROJECT
async function createProject() {
  const name = document.getElementById("projectName").value;

  if (!name) return alert("Workspace name required");

  try {
    const res = await fetch(API + "/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name })
    });

    await res.json();

    document.getElementById("projectName").value = "";
    await loadProjects();

  } catch (err) {
    console.error(err);
    alert("Error creating workspace");
  }
}

// LOAD PROJECTS
async function loadProjects() {
  const res = await fetch(API + "/projects");
  const projects = await res.json();

  const div = document.getElementById("projects");
  div.innerHTML = "";

  projects.forEach(p => {
    const el = document.createElement("div");
    el.className = "project";
    
    const titleSpan = document.createElement("span");
    titleSpan.className = "task-project-name";
    titleSpan.innerText = p.name;
    
    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-project-btn";
    deleteBtn.innerHTML = "🗑️";
    deleteBtn.title = "delete workspace";
    deleteBtn.onclick = async (e) => {
      e.stopPropagation();
      if (confirm("Are you sure you want to delete this workspace and all its tasks?")) {
        try {
          const response = await fetch(API + "/projects/" + p._id, { method: "DELETE" });
          if (!response.ok) throw new Error("Server returned " + response.status);
          loadProjects();
        } catch (err) {
          alert("Error deleting workspace. Did you restart the backend server?");
        }
      }
    };

    const editBtn = document.createElement("button");
    editBtn.className = "edit-project-btn";
    editBtn.innerHTML = "✏️";
    editBtn.title = "edit workspace";
    editBtn.onclick = async (e) => {
      e.stopPropagation();
      const newName = prompt("Rename workspace to:", p.name);
      if (newName && newName.trim() !== "" && newName !== p.name) {
        try {
          const response = await fetch(API + "/projects/" + p._id, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name: newName.trim() })
          });
          if (!response.ok) throw new Error("Server returned " + response.status);
          loadProjects();
        } catch (err) {
          alert("Error renaming workspace. Did you restart the backend server?");
        }
      }
    };

    const actionsDiv = document.createElement("div");
    actionsDiv.className = "project-actions";
    actionsDiv.appendChild(editBtn);
    actionsDiv.appendChild(deleteBtn);

    el.onclick = () => {
      currentProjectId = p._id;

      document.getElementById("currentProject").innerText =
        "Workspace: " + p.name;

      document.getElementById("workspaceView").style.display = "none";
      document.getElementById("taskView").style.display = "block";

      loadTasks();
    };

    el.appendChild(titleSpan);
    el.appendChild(actionsDiv);
    div.appendChild(el);
  });
}

function goBack() {
  document.getElementById("workspaceView").style.display = "block";
  document.getElementById("taskView").style.display = "none";

  currentProjectId = null;
  currentView = "workspace";
}

// ================= TASK =================

// ADD TASK
document.getElementById("addBtn").addEventListener("click", async () => {
  const title = document.getElementById("title").value;
  const deadline = document.getElementById("deadline").value;
  const note = document.getElementById("note").value;

  if (!title || !deadline) {
    return alert("Task & deadline are required!");
  }

  if (!currentProjectId) {
    return alert("Select a workspace first!");
  }

  await fetch(API + "/tasks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title,
      deadline,
      note,
      projectId: currentProjectId
    })
  });

  // clear inputs
  document.getElementById("title").value = "";
  document.getElementById("deadline").value = "";
  document.getElementById("note").value = "";

  loadTasks();
});

// LOAD TASKS
async function loadTasks() {
  
  const res = await fetch(API + "/tasks");
  const tasks = await res.json();

  const filtered = tasks.filter(
    t => t.projectId && t.projectId.toString() === currentProjectId
  );

  const list = document.getElementById("taskList");
  list.innerHTML = "";

  let completed = 0;

  filtered.forEach(t => {
    if (t.completed) completed++;
    console.log(t);
    const div = document.createElement("div");
    div.className = "task";

    // 🔥 MAIN CONTENT (UPDATED STRUCTURE)
    div.innerHTML = `
        <div class="task-row">

            <input class="task-checkbox" type="checkbox" ${t.completed ? "checked" : ""}>

            <span class="task-title ${t.completed ? "done" : ""}">
            ${t.title}
            </span>

            <span class="task-date">
            ${new Date(t.deadline).toLocaleDateString()}
            </span>

            <div class="task-actions">
              <button class="icon-btn edit-btn" title="Edit task">✏️</button>
              <button class="icon-btn delete-btn" title="Delete task">🗑️</button>
            </div>
        </div>

        <div class="task-note">
            <div class="note-display">${t.note && t.note.trim() !== "" ? t.note : "No note added 📝"}</div>
            <div class="edit-form" style="display: none; margin-top: 10px;">
              <input type="text" class="task-edit-input edit-title" value="${t.title}" placeholder="Task title">
              <input type="text" class="task-edit-input edit-note" value="${t.note || ''}" placeholder="Note">
              <button class="icon-btn save-btn" style="background:#5a4bdc;color:white;width:100%;margin-top:6px;padding:8px;border-radius:6px;">Save Changes</button>
            </div>
        </div>
        `;

    // ✅ TOGGLE NOTE ON CLICK
    div.addEventListener("click", (e) => {
      if (e.target.closest('.task-actions') || e.target.closest('.edit-form') || e.target.tagName === 'INPUT') return;
      const noteEl = div.querySelector(".task-note");
      noteEl.classList.toggle("show");
    });

    // Delete task logic
    const deleteBtn = div.querySelector(".delete-btn");
    deleteBtn.addEventListener("click", async (e) => {
      e.stopPropagation();
      if (confirm("Delete this task?")) {
        await fetch(API + "/tasks/" + t._id, { method: "DELETE" });
        loadTasks();
      }
    });

    // Edit task logic
    const editBtn = div.querySelector(".edit-btn");
    const displayEl = div.querySelector(".note-display");
    const editForm = div.querySelector(".edit-form");
    const noteEl = div.querySelector(".task-note");
    
    editBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      noteEl.classList.add("show");
      displayEl.style.display = "none";
      editForm.style.display = "block";
    });

    const saveBtn = div.querySelector(".save-btn");
    saveBtn.addEventListener("click", async (e) => {
      e.stopPropagation();
      const newTitle = div.querySelector(".edit-title").value;
      const newNote = div.querySelector(".edit-note").value;
      
      if (!newTitle) return alert("Title required");
      
      await fetch(API + "/tasks/" + t._id, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: newTitle, note: newNote })
      });
      loadTasks();
    });

    // ✅ TOGGLE TASK STATUS
    const checkbox = div.querySelector(".task-checkbox");
    checkbox.addEventListener("change", () => {
      toggle(t._id, t.completed);
    });

    list.appendChild(div);
  });

  renderProgress(completed, filtered.length);
}

// TOGGLE TASK
async function toggle(id, current) {
  await fetch(API + "/tasks/" + id, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ completed: !current })
  });

  loadTasks();
}

// ================= PROGRESS BAR =================

function renderProgress(done, total) {
  const fill = document.getElementById("progressBarFill");
  const text = document.getElementById("progressText");
  const percentEl = document.getElementById("progressPercent");

  if (!fill || !text || !percentEl) return;

  const percent = total === 0 ? 0 : Math.round((done / total) * 100);
  
  fill.style.width = percent + "%";
  text.innerText = `${done}/${total} tasks`;
  percentEl.innerText = `${percent}%`;
}

// ================= INIT =================
loadProjects();

document.getElementById("addWorkspaceBtn").addEventListener("click", createProject);
document.getElementById("backBtn").addEventListener("click", goBack);