<script>
  import { selectedIds } from '$lib/stores.js';
  import { isToday, isPast, parseISO } from 'date-fns';
  import { Pencil, Trash2, AlertTriangle, Clock, CheckCircle, Circle, ChevronDown } from 'lucide-svelte';

  let { tasks = [], onstatuschange, onedit, ondelete, onbulkupdate } = $props();

  let bulkStatus = $state('');

  function getRowClass(task) {
    if (task.status === 'completed') return 'opacity-40 bg-gray-900/30';
    if (task.due_date && isPast(parseISO(task.due_date)) && !isToday(parseISO(task.due_date))) {
      return 'bg-red-950/40 border-l-4 border-red-500';
    }
    if (task.due_date && isToday(parseISO(task.due_date))) {
      return 'bg-yellow-950/30 border-l-4 border-yellow-500';
    }
    return 'border-l-4 border-transparent';
  }

  function getPriorityStyle(priority) {
    if (priority === 'high') return 'bg-red-950 text-red-300 border border-red-800';
    if (priority === 'medium') return 'bg-yellow-950 text-yellow-300 border border-yellow-800';
    return 'bg-gray-800 text-gray-400 border border-gray-700';
  }

  function getStatusStyle(status) {
    if (status === 'completed') return 'bg-green-950 text-green-300 border-green-800';
    if (status === 'in_progress') return 'bg-blue-950 text-blue-300 border-blue-800';
    return 'bg-yellow-950 text-yellow-300 border-yellow-800';
  }

  function formatDate(date) {
    if (!date) return '—';
    const d = parseISO(date);
    if (isToday(d)) return 'Today';
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' });
  }

  function getDateClass(date, status) {
    if (!date || status === 'completed') return 'text-gray-500';
    const d = parseISO(date);
    if (isPast(d) && !isToday(d)) return 'text-red-400 font-bold';
    if (isToday(d)) return 'text-yellow-400 font-bold';
    return 'text-gray-400';
  }

  function isOverdue(date, status) {
    if (!date || status === 'completed') return false;
    return isPast(parseISO(date)) && !isToday(parseISO(date));
  }

  function toggleSelect(id) {
    selectedIds.update(ids =>
      ids.includes(id) ? ids.filter(i => i !== id) : [...ids, id]
    );
  }

  function toggleAll() {
    selectedIds.update(ids =>
      ids.length === tasks.length ? [] : tasks.map(t => t.id)
    );
  }

  function handleBulkUpdate() {
    if (bulkStatus) onbulkupdate?.(bulkStatus);
    bulkStatus = '';
  }
</script>

<div class="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden shadow-xl">

  <!-- Bulk Actions Bar -->
  {#if $selectedIds.length > 0}
    <div class="flex flex-wrap items-center gap-3 px-5 py-3 bg-blue-950/60 border-b border-blue-800/50">
      <span class="text-sm text-blue-300 font-semibold flex items-center gap-1.5">
        <CheckCircle class="w-4 h-4" />
        {$selectedIds.length} selected
      </span>
      <select
        bind:value={bulkStatus}
        class="px-3 py-1.5 bg-gray-800 border border-gray-700 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"
      >
        <option value="">Change status...</option>
        <option value="pending">Pending</option>
        <option value="in_progress">In Progress</option>
        <option value="completed">Completed</option>
      </select>
      <button
        onclick={handleBulkUpdate}
        class="px-4 py-1.5 bg-blue-600 hover:bg-blue-500 rounded-lg text-sm font-semibold transition-colors"
      >
        Apply
      </button>
      <button
        onclick={() => ondelete?.($selectedIds)}
        class="flex items-center gap-1.5 px-4 py-1.5 bg-red-900/70 hover:bg-red-800 border border-red-800 rounded-lg text-sm font-semibold transition-colors text-red-300"
      >
        <Trash2 class="w-3.5 h-3.5" /> Delete
      </button>
      <button
        onclick={() => selectedIds.set([])}
        class="px-3 py-1.5 bg-gray-800 hover:bg-gray-700 rounded-lg text-sm transition-colors text-gray-400"
      >
        Clear
      </button>
    </div>
  {/if}

  <!-- Table -->
  <div class="overflow-x-auto">
    <table class="w-full text-sm">
      <thead>
        <tr class="border-b border-gray-800 bg-gray-950/50">
          <th class="px-4 py-3 w-10">
            <input
              type="checkbox"
              checked={$selectedIds.length === tasks.length && tasks.length > 0}
              onchange={toggleAll}
              class="w-4 h-4 rounded accent-blue-500 cursor-pointer"
            />
          </th>
          <th class="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Task</th>
          <th class="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider w-36">Status</th>
          <th class="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider w-28">Priority</th>
          <th class="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider w-28">Due Date</th>
          <th class="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider w-20">Actions</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-gray-800/50">
        {#each tasks as task (task.id)}
          <tr class="hover:bg-gray-800/40 transition-colors {getRowClass(task)}">

            <!-- Checkbox -->
            <td class="px-4 py-3">
              <input
                type="checkbox"
                checked={$selectedIds.includes(task.id)}
                onchange={() => toggleSelect(task.id)}
                class="w-4 h-4 rounded accent-blue-500 cursor-pointer"
              />
            </td>

            <!-- Name -->
            <td class="px-4 py-3">
              <div class="flex items-center gap-2">
                {#if task.status === 'completed'}
                  <CheckCircle class="w-4 h-4 text-green-500 shrink-0" />
                {:else if isOverdue(task.due_date, task.status)}
                  <AlertTriangle class="w-4 h-4 text-red-500 shrink-0" />
                {:else if task.due_date && isToday(parseISO(task.due_date))}
                  <Clock class="w-4 h-4 text-yellow-500 shrink-0" />
                {:else}
                  <Circle class="w-4 h-4 text-gray-600 shrink-0" />
                {/if}
                <div>
                  <div class="font-semibold text-white truncate max-w-xs {task.status === 'completed' ? 'line-through text-gray-500' : ''}">{task.name}</div>
                  {#if task.description}
                    <div class="text-xs text-gray-500 truncate max-w-xs mt-0.5">{task.description}</div>
                  {/if}
                </div>
              </div>
            </td>

            <!-- Status Inline Dropdown -->
            <td class="px-4 py-3">
              <select
                value={task.status}
                onchange={(e) => onstatuschange?.(task.id, e.target.value)}
                class="px-2 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer focus:outline-none {getStatusStyle(task.status)}"
              >
                <option value="pending">Pending</option>
                <option value="in_progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </td>

            <!-- Priority -->
            <td class="px-4 py-3">
              <span class="px-2.5 py-1 rounded-full text-xs font-semibold capitalize {getPriorityStyle(task.priority)}">
                {task.priority}
              </span>
            </td>

            <!-- Due Date -->
            <td class="px-4 py-3">
              <div class="flex items-center gap-1.5 {getDateClass(task.due_date, task.status)}">
                {#if isOverdue(task.due_date, task.status)}
                  <AlertTriangle class="w-3 h-3" />
                {:else if task.due_date && isToday(parseISO(task.due_date))}
                  <Clock class="w-3 h-3" />
                {/if}
                <span class="text-xs">{formatDate(task.due_date)}</span>
              </div>
            </td>

            <!-- Actions -->
            <td class="px-4 py-3">
              <button
                onclick={() => onedit?.(task)}
                class="flex items-center gap-1.5 px-3 py-1.5 text-xs bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg transition-colors text-gray-300 hover:text-white"
              >
                <Pencil class="w-3 h-3" /> Edit
              </button>
            </td>
          </tr>
        {/each}

        {#if tasks.length === 0}
          <tr>
            <td colspan="6" class="px-4 py-16 text-center">
              <div class="flex flex-col items-center gap-3 text-gray-600">
                <Circle class="w-12 h-12 text-gray-700" />
                <span class="text-sm">No tasks found</span>
              </div>
            </td>
          </tr>
        {/if}
      </tbody>
    </table>
  </div>

  <!-- Footer -->
  <div class="px-5 py-3 border-t border-gray-800 bg-gray-950/30 flex items-center justify-between">
    <span class="text-xs text-gray-500">Showing <span class="text-gray-300 font-semibold">{tasks.length}</span> tasks</span>
    <div class="flex gap-4 text-xs text-gray-600">
      <span class="flex items-center gap-1.5"><AlertTriangle class="w-3 h-3 text-red-500" /> Overdue</span>
      <span class="flex items-center gap-1.5"><Clock class="w-3 h-3 text-yellow-500" /> Due Today</span>
      <span class="flex items-center gap-1.5"><CheckCircle class="w-3 h-3 text-green-500" /> Completed</span>
    </div>
  </div>
</div>