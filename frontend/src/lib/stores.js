import { writable, derived } from "svelte/store";
import { isToday, isPast, isFuture, parseISO } from "date-fns";

export const tasks = writable([]);
export const loading = writable(false);
export const selectedIds = writable([]);

export const filters = writable({
  status: "",
  priority: "",
  search: "",
  timeline: "",
});

export const filteredTasks = derived([tasks, filters], ([$tasks, $filters]) => {
  return $tasks.filter((task) => {
    if ($filters.status && task.status !== $filters.status) return false;
    if ($filters.priority && task.priority !== $filters.priority) return false;
    if ($filters.search) {
      const q = $filters.search.toLowerCase();
      if (
        !task.name?.toLowerCase().includes(q) &&
        !task.description?.toLowerCase().includes(q)
      )
        return false;
    }
    if ($filters.timeline) {
      const due = task.due_date ? parseISO(task.due_date) : null;
      if (!due) return false;
      if ($filters.timeline === "overdue" && !isPast(due)) return false;
      if ($filters.timeline === "today" && !isToday(due)) return false;
      if ($filters.timeline === "later" && !isFuture(due)) return false;
    }
    return true;
  });
});

export const stats = derived(tasks, ($tasks) => {
  const now = new Date();
  const todayTasks = $tasks.filter(
    (t) => t.due_date && isToday(parseISO(t.due_date)),
  );
  const overdue = $tasks.filter((t) => {
    if (!t.due_date || t.status === "completed") return false;
    return isPast(parseISO(t.due_date)) && !isToday(parseISO(t.due_date));
  });
  const completed = $tasks.filter((t) => t.status === "completed");
  const dueSoon = $tasks.filter((t) => {
    if (!t.due_date || t.status === "completed") return false;
    const due = parseISO(t.due_date);
    const diff = (due - now) / (1000 * 60 * 60);
    return diff > 0 && diff <= 3;
  });

  return {
    total: $tasks.length,
    todayTotal: todayTasks.length,
    overdue: overdue.length,
    completed: completed.length,
    dueSoon: dueSoon.length,
    completionPct: $tasks.length
      ? Math.round((completed.length / $tasks.length) * 100)
      : 0,
    byStatus: {
      pending: $tasks.filter((t) => t.status === "pending").length,
      in_progress: $tasks.filter((t) => t.status === "in_progress").length,
      completed: completed.length,
    },
    byPriority: {
      low: $tasks.filter((t) => t.priority === "low").length,
      medium: $tasks.filter((t) => t.priority === "medium").length,
      high: $tasks.filter((t) => t.priority === "high").length,
    },
  };
});
