<script>
  import { X, Save, ClipboardList, AlignLeft, Calendar, Tag, Flag } from 'lucide-svelte';

  let { open = false, task = null, onsave, onclose } = $props();

  let form = $state({
    name: '',
    description: '',
    due_date: '',
    status: 'pending',
    priority: 'medium'
  });

  $effect(() => {
    if (task) {
      form = {
        name: task.name ?? '',
        description: task.description ?? '',
        due_date: task.due_date ? task.due_date.slice(0, 16) : '',
        status: task.status ?? 'pending',
        priority: task.priority ?? 'medium'
      };
    } else {
      form = {
        name: '',
        description: '',
        due_date: '',
        status: 'pending',
        priority: 'medium'
      };
    }
  });

  function handleSave() {
    if (!form.name.trim()) return alert('Task name is required');
    onsave?.({ ...form, id: task?.id });
  }
</script>

{#if open}
  <!-- Overlay -->
  <button
    class="fixed inset-0 bg-black/60 z-40 w-full cursor-default"
    onclick={onclose}
    aria-label="Close drawer"
  ></button>

  <!-- Drawer -->
  <div class="fixed right-0 top-0 h-full w-full max-w-md bg-gray-900 border-l border-gray-800 z-50 flex flex-col shadow-2xl">
    <!-- Header -->
    <div class="flex items-center justify-between px-6 py-4 border-b border-gray-800 bg-gray-950/50">
      <div class="flex items-center gap-2">
        <ClipboardList class="w-5 h-5 text-blue-400" />
        <h2 class="text-base font-bold text-white">
          {task ? 'Edit Task' : 'Create Task'}
        </h2>
      </div>
      <button
        onclick={onclose}
        class="p-1.5 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-colors"
      >
        <X class="w-4 h-4" />
      </button>
    </div>

    <!-- Form -->
    <div class="flex-1 overflow-y-auto px-6 py-5 space-y-5">
      <!-- Name -->
      <div class="space-y-1.5">
        <label for="task-name" class="flex items-center gap-1.5 text-xs font-semibold text-gray-400 uppercase tracking-wider">
          <ClipboardList class="w-3.5 h-3.5" /> Task Name *
        </label>
        <input
          id="task-name"
          type="text"
          bind:value={form.name}
          placeholder="Enter task name"
          class="w-full px-3 py-2.5 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500 transition-colors placeholder-gray-600"
        />
      </div>

      <!-- Description -->
      <div class="space-y-1.5">
        <label for="task-desc" class="flex items-center gap-1.5 text-xs font-semibold text-gray-400 uppercase tracking-wider">
          <AlignLeft class="w-3.5 h-3.5" /> Description
        </label>
        <textarea
          id="task-desc"
          bind:value={form.description}
          placeholder="Enter description"
          rows="3"
          class="w-full px-3 py-2.5 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500 transition-colors resize-none placeholder-gray-600"
        ></textarea>
      </div>

      <!-- Due Date -->
      <div class="space-y-1.5">
        <label for="task-due" class="flex items-center gap-1.5 text-xs font-semibold text-gray-400 uppercase tracking-wider">
          <Calendar class="w-3.5 h-3.5" /> Due Date
        </label>
        <input
          id="task-due"
          type="datetime-local"
          bind:value={form.due_date}
          class="w-full px-3 py-2.5 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
        />
      </div>

      <!-- Status -->
      <div class="space-y-1.5">
        <label for="task-status" class="flex items-center gap-1.5 text-xs font-semibold text-gray-400 uppercase tracking-wider">
          <Tag class="w-3.5 h-3.5" /> Status
        </label>
        <select
          id="task-status"
          bind:value={form.status}
          class="w-full px-3 py-2.5 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
        >
          <option value="pending">Pending</option>
          <option value="in_progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      <!-- Priority -->
      <div class="space-y-1.5">
        <label for="task-priority" class="flex items-center gap-1.5 text-xs font-semibold text-gray-400 uppercase tracking-wider">
          <Flag class="w-3.5 h-3.5" /> Priority
        </label>
        <select
          id="task-priority"
          bind:value={form.priority}
          class="w-full px-3 py-2.5 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
        >
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </div>
    </div>

    <!-- Footer -->
    <div class="px-6 py-4 border-t border-gray-800 bg-gray-950/50 flex gap-3">
      <button
        onclick={onclose}
        class="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg text-sm font-medium transition-colors text-gray-300"
      >
        <X class="w-4 h-4" /> Cancel
      </button>
      <button
        onclick={handleSave}
        class="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-500 rounded-lg text-sm font-semibold transition-colors text-white shadow shadow-blue-900/40"
      >
        <Save class="w-4 h-4" /> {task ? 'Update Task' : 'Create Task'}
      </button>
    </div>
  </div>
{/if}