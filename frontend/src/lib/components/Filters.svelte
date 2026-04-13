<script>
  import { filters } from '$lib/stores.js';
  import { Search, Filter, X, ChevronDown } from 'lucide-svelte';
</script>

<div class="flex flex-wrap gap-3 mb-4 p-4 bg-gray-900 border border-gray-800 rounded-xl">
  <!-- Search -->
  <div class="flex-1 min-w-48 relative">
    <Search class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
    <input
      type="text"
      placeholder="Search tasks..."
      value={$filters.search}
      oninput={(e) => filters.update(f => ({ ...f, search: e.target.value }))}
      class="w-full pl-9 pr-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
    />
  </div>

  <!-- Status Filter -->
  <div class="relative">
    <Filter class="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-500" />
    <select
      value={$filters.status}
      onchange={(e) => filters.update(f => ({ ...f, status: e.target.value }))}
      class="pl-8 pr-8 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500 appearance-none cursor-pointer transition-colors"
    >
      <option value="">All Status</option>
      <option value="pending">Pending</option>
      <option value="in_progress">In Progress</option>
      <option value="completed">Completed</option>
    </select>
    <ChevronDown class="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-500 pointer-events-none" />
  </div>

  <!-- Priority Filter -->
  <div class="relative">
    <Filter class="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-500" />
    <select
      value={$filters.priority}
      onchange={(e) => filters.update(f => ({ ...f, priority: e.target.value }))}
      class="pl-8 pr-8 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500 appearance-none cursor-pointer transition-colors"
    >
      <option value="">All Priority</option>
      <option value="high">High</option>
      <option value="medium">Medium</option>
      <option value="low">Low</option>
    </select>
    <ChevronDown class="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-500 pointer-events-none" />
  </div>

  <!-- Timeline Filter -->
  <div class="relative">
    <Filter class="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-500" />
    <select
      value={$filters.timeline}
      onchange={(e) => filters.update(f => ({ ...f, timeline: e.target.value }))}
      class="pl-8 pr-8 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500 appearance-none cursor-pointer transition-colors"
    >
      <option value="">All Timeline</option>
      <option value="overdue">Overdue</option>
      <option value="today">Today</option>
      <option value="later">Later</option>
    </select>
    <ChevronDown class="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-500 pointer-events-none" />
  </div>

  <!-- Clear Filters -->
  <button
    onclick={() => filters.set({ status: '', priority: '', search: '', timeline: '' })}
    class="flex items-center gap-1.5 px-3 py-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg text-sm text-gray-400 hover:text-white transition-colors"
  >
    <X class="w-3.5 h-3.5" /> Clear
  </button>
</div>