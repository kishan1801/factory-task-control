const BASE_URL = "http://localhost:8055";

export async function getTasks(filters = {}) {
  const params = new URLSearchParams();
  params.append("limit", "500");
  params.append("sort", "due_date");

  if (filters.status) params.append("filter[status][_eq]", filters.status);
  if (filters.priority)
    params.append("filter[priority][_eq]", filters.priority);
  if (filters.search) params.append("search", filters.search);

  const res = await fetch(`${BASE_URL}/items/tasks?${params}`);
  const data = await res.json();
  return data.data || [];
}

export async function createTask(task) {
  const res = await fetch(`${BASE_URL}/items/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(task),
  });
  const data = await res.json();
  return data.data;
}

export async function updateTask(id, updates) {
  const res = await fetch(`${BASE_URL}/items/tasks/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updates),
  });
  const data = await res.json();
  return data.data;
}

export async function deleteTasks(ids) {
  await fetch(`${BASE_URL}/items/tasks`, {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(ids),
  });
}

export async function bulkUpdateTasks(ids, updates) {
  const promises = ids.map((id) => updateTask(id, updates));
  return Promise.all(promises);
}
