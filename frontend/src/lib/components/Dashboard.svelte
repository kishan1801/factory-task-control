<script>
  import { ClipboardList, AlertTriangle, Clock, CheckCircle, TrendingUp, Plus, BarChart2 } from 'lucide-svelte';

  let { stats = {}, onnewtask } = $props();
</script>

<div class="space-y-5">
  <!-- Stat Cards -->
  <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
    <div class="rounded-xl border border-blue-900/50 bg-blue-950/20 p-4 flex flex-col gap-2 hover:scale-[1.02] transition-transform">
      <div class="flex items-center justify-between">
        <span class="text-xs text-gray-500 font-medium uppercase tracking-wider">Total Tasks</span>
        <ClipboardList class="w-4 h-4 text-blue-400" />
      </div>
      <div class="text-3xl font-bold text-blue-400">{stats.total ?? 0}</div>
    </div>

    <div class="rounded-xl border border-red-900/50 bg-red-950/20 p-4 flex flex-col gap-2 hover:scale-[1.02] transition-transform">
      <div class="flex items-center justify-between">
        <span class="text-xs text-gray-500 font-medium uppercase tracking-wider">Overdue</span>
        <AlertTriangle class="w-4 h-4 text-red-400" />
      </div>
      <div class="text-3xl font-bold text-red-400">{stats.overdue ?? 0}</div>
    </div>

    <div class="rounded-xl border border-yellow-900/50 bg-yellow-950/20 p-4 flex flex-col gap-2 hover:scale-[1.02] transition-transform">
      <div class="flex items-center justify-between">
        <span class="text-xs text-gray-500 font-medium uppercase tracking-wider">Due Soon</span>
        <Clock class="w-4 h-4 text-yellow-400" />
      </div>
      <div class="text-3xl font-bold text-yellow-400">{stats.dueSoon ?? 0}</div>
    </div>

    <div class="rounded-xl border border-green-900/50 bg-green-950/20 p-4 flex flex-col gap-2 hover:scale-[1.02] transition-transform">
      <div class="flex items-center justify-between">
        <span class="text-xs text-gray-500 font-medium uppercase tracking-wider">Completed</span>
        <CheckCircle class="w-4 h-4 text-green-400" />
      </div>
      <div class="text-3xl font-bold text-green-400">{stats.completed ?? 0}</div>
    </div>

    <div class="rounded-xl border border-purple-900/50 bg-purple-950/20 p-4 flex flex-col gap-2 hover:scale-[1.02] transition-transform">
      <div class="flex items-center justify-between">
        <span class="text-xs text-gray-500 font-medium uppercase tracking-wider">Completion</span>
        <TrendingUp class="w-4 h-4 text-purple-400" />
      </div>
      <div class="text-3xl font-bold text-purple-400">{stats.completionPct ?? 0}%</div>
    </div>
  </div>

  <!-- Progress Bar -->
  <div class="bg-gray-900 border border-gray-800 rounded-xl p-5">
    <div class="flex justify-between items-center mb-3">
      <div class="flex items-center gap-2">
        <BarChart2 class="w-4 h-4 text-gray-400" />
        <span class="text-sm font-semibold text-gray-300">Overall Progress</span>
      </div>
      <span class="text-sm font-bold text-blue-400">{stats.completionPct ?? 0}% complete</span>
    </div>
    <div class="w-full bg-gray-800 rounded-full h-2.5 overflow-hidden">
      <div
        class="h-2.5 rounded-full transition-all duration-700 bg-gradient-to-r from-blue-600 to-blue-400"
        style="width: {stats.completionPct ?? 0}%"
      ></div>
    </div>
    <div class="flex justify-between mt-2 text-xs text-gray-600">
      <span>0%</span>
      <span>100%</span>
    </div>
  </div>

  <!-- Bottom Row -->
  <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
    <!-- By Status -->
    <div class="bg-gray-900 border border-gray-800 rounded-xl p-5">
      <h3 class="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">By Status</h3>
      <div class="space-y-3">
        {#each [
          { label: 'Pending', value: stats.byStatus?.pending ?? 0, color: 'bg-yellow-500', text: 'text-yellow-400' },
          { label: 'In Progress', value: stats.byStatus?.in_progress ?? 0, color: 'bg-blue-500', text: 'text-blue-400' },
          { label: 'Completed', value: stats.byStatus?.completed ?? 0, color: 'bg-green-500', text: 'text-green-400' },
        ] as row}
          <div class="flex items-center gap-3">
            <div class="w-2 h-2 rounded-full {row.color} shrink-0"></div>
            <span class="text-sm text-gray-400 flex-1">{row.label}</span>
            <span class="text-sm font-bold {row.text}">{row.value}</span>
          </div>
          <div class="w-full bg-gray-800 rounded-full h-1 ml-5">
            <div class="h-1 rounded-full {row.color} opacity-70 transition-all duration-500"
              style="width: {(stats.total ?? 0) > 0 ? Math.round((row.value / (stats.total ?? 1)) * 100) : 0}%">
            </div>
          </div>
        {/each}
      </div>
    </div>

    <!-- By Priority -->
    <div class="bg-gray-900 border border-gray-800 rounded-xl p-5">
      <h3 class="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">By Priority</h3>
      <div class="space-y-3">
        {#each [
          { label: 'High', value: stats.byPriority?.high ?? 0, color: 'bg-red-500', text: 'text-red-400' },
          { label: 'Medium', value: stats.byPriority?.medium ?? 0, color: 'bg-yellow-500', text: 'text-yellow-400' },
          { label: 'Low', value: stats.byPriority?.low ?? 0, color: 'bg-gray-500', text: 'text-gray-400' },
        ] as row}
          <div class="flex items-center gap-3">
            <div class="w-2 h-2 rounded-full {row.color} shrink-0"></div>
            <span class="text-sm text-gray-400 flex-1">{row.label}</span>
            <span class="text-sm font-bold {row.text}">{row.value}</span>
          </div>
          <div class="w-full bg-gray-800 rounded-full h-1 ml-5">
            <div class="h-1 rounded-full {row.color} opacity-70 transition-all duration-500"
              style="width: {(stats.total ?? 0) > 0 ? Math.round((row.value / (stats.total ?? 1)) * 100) : 0}%">
            </div>
          </div>
        {/each}
      </div>
    </div>

    <!-- Quick Actions -->
    <div class="bg-gray-900 border border-gray-800 rounded-xl p-5 flex flex-col gap-3">
      <h3 class="text-xs font-semibold text-gray-400 uppercase tracking-wider">Quick Actions</h3>
      <button
        onclick={() => onnewtask?.()}
        class="w-full flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 hover:bg-blue-500 rounded-xl text-sm font-semibold transition-all shadow shadow-blue-900/40 hover:scale-[1.02]"
      >
        <Plus class="w-4 h-4" /> Create New Task
      </button>
      <div class="grid grid-cols-2 gap-2">
        <div class="bg-gray-800 rounded-lg p-3 flex flex-col items-center gap-1">
          <AlertTriangle class="w-4 h-4 text-red-400" />
          <div class="text-red-400 font-bold text-lg">{stats.overdue ?? 0}</div>
          <div class="text-xs text-gray-500">Overdue</div>
        </div>
        <div class="bg-gray-800 rounded-lg p-3 flex flex-col items-center gap-1">
          <Clock class="w-4 h-4 text-yellow-400" />
          <div class="text-yellow-400 font-bold text-lg">{stats.dueSoon ?? 0}</div>
          <div class="text-xs text-gray-500">Due Soon</div>
        </div>
      </div>
    </div>
  </div>
</div>