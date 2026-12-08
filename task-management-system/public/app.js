const API = "/api/tasks";
const $ = (id) => document.getElementById(id);
let searchTimer;

function showMessage(text, isError = false) {
  $("message").textContent = text;
  $("message").style.color = isError ? "#b91c1c" : "#0f766e";
}

async function request(url, options = {}) {
  const response = await fetch(url, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.message || "Request failed");
  return result;
}

async function loadStats() {
  try {
    const result = await request(`${API}/stats`);
    $("totalCount").textContent = result.data.total;
    $("pendingCount").textContent = result.data.pending;
    $("progressCount").textContent = result.data.inProgress;
    $("completedCount").textContent = result.data.completed;
  } catch (error) {
    showMessage(error.message, true);
  }
}

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function statusClass(status) {
  return status.toLowerCase().replace(/\s+/g, "-");
}

function renderTasks(tasks) {
  const list = $("taskList");
  if (!tasks.length) {
    list.innerHTML = '<p class="empty">No tasks found. Create your first task above.</p>';
    return;
  }

  list.innerHTML = tasks.map((task) => `
    <article class="task-card">
      <div class="task-main">
        <h3 class="task-title">${escapeHTML(task.title)}</h3>
        ${task.description ? `<p class="task-description">${escapeHTML(task.description)}</p>` : ""}
        <div class="meta">
          <span class="tag status-${statusClass(task.status)}">${escapeHTML(task.status)}</span>
          <span class="tag priority-${task.priority.toLowerCase()}">${escapeHTML(task.priority)} priority</span>
          <span>Due: ${task.dueDate ? new Date(task.dueDate).toLocaleDateString() : "Not set"}</span>
        </div>
      </div>
      <div class="task-actions">
        <button class="secondary" data-edit="${task._id}">Edit</button>
        <button class="delete" data-delete="${task._id}">Delete</button>
      </div>
    </article>
  `).join("");
}

async function loadTasks() {
  const params = new URLSearchParams();
  if ($("search").value.trim()) params.set("search", $("search").value.trim());
  if ($("filterStatus").value) params.set("status", $("filterStatus").value);
  if ($("filterPriority").value) params.set("priority", $("filterPriority").value);
  if ($("sort").value) params.set("sort", $("sort").value);

  $("taskList").innerHTML = '<p class="empty">Loading tasks...</p>';
  try {
    const result = await request(`${API}?${params.toString()}`);
    renderTasks(result.data);
  } catch (error) {
    $("taskList").innerHTML = `<p class="empty">${escapeHTML(error.message)}</p>`;
  }
  await loadStats();
}

function resetForm() {
  $("taskForm").reset();
  $("taskId").value = "";
  $("formHeading").textContent = "Create a task";
  $("saveButton").textContent = "Add task";
  $("cancelEdit").classList.add("hidden");
}

$("taskForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const id = $("taskId").value;
  const payload = {
    title: $("title").value.trim(),
    description: $("description").value.trim(),
    status: $("status").value,
    priority: $("priority").value,
    dueDate: $("dueDate").value || null
  };

  try {
    if (id) {
      await request(`${API}/${id}`, { method: "PATCH", body: JSON.stringify(payload) });
      showMessage("Task updated successfully.");
    } else {
      await request(API, { method: "POST", body: JSON.stringify(payload) });
      showMessage("Task created successfully.");
    }
    resetForm();
    await loadTasks();
  } catch (error) {
    showMessage(error.message, true);
  }
});

$("taskList").addEventListener("click", async (event) => {
  const editId = event.target.dataset.edit;
  const deleteId = event.target.dataset.delete;

  if (editId) {
    try {
      const result = await request(`${API}/${editId}`);
      const task = result.data;
      $("taskId").value = task._id;
      $("title").value = task.title;
      $("description").value = task.description || "";
      $("status").value = task.status;
      $("priority").value = task.priority;
      $("dueDate").value = task.dueDate ? new Date(task.dueDate).toISOString().slice(0, 10) : "";
      $("formHeading").textContent = "Update task";
      $("saveButton").textContent = "Save changes";
      $("cancelEdit").classList.remove("hidden");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      showMessage(error.message, true);
    }
  }

  if (deleteId) {
    if (!window.confirm("Delete this task?")) return;
    try {
      await request(`${API}/${deleteId}`, { method: "DELETE" });
      showMessage("Task deleted successfully.");
      await loadTasks();
    } catch (error) {
      showMessage(error.message, true);
    }
  }
});

$("cancelEdit").addEventListener("click", resetForm);
$("refreshButton").addEventListener("click", loadTasks);
["filterStatus", "filterPriority", "sort"].forEach((id) => {
  $(id).addEventListener("change", loadTasks);
});
$("search").addEventListener("input", () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(loadTasks, 300);
});

loadTasks();
