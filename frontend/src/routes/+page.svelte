<script>
  import { onMount } from 'svelte';
  import { tasks, loading, filteredTasks, stats, selectedIds } from '$lib/stores.js';
  import { getTasks, createTask, updateTask, deleteTasks, bulkUpdateTasks } from '$lib/api.js';
  import Dashboard from '$lib/components/Dashboard.svelte';
  import TaskTable from '$lib/components/TaskTable.svelte';
  import Charts from '$lib/components/Charts.svelte';
  import Filters from '$lib/components/Filters.svelte';
  import TaskDrawer from '$lib/components/TaskDrawer.svelte';
  import { Settings, RefreshCw, Plus, Loader, Circle, LayoutDashboard, ListTodo, BarChart2 } from 'lucide-svelte';

  let drawerOpen = $state(false);
  let editingTask = $state(null);
  let activeTab = $state('dashboard');

  async function loadTasks() {
    loading.set(true);
    const data = await getTasks();
    tasks.set(data);
    loading.set(false);
  }

  async function handleSave(task) {
    if (task.id) {
      await updateTask(task.id, task);
    } else {
      await createTask(task);
    }
    await loadTasks();
    drawerOpen = false;
    editingTask = null;
  }

  async function handleStatusChange(id, status) {
    await updateTask(id, { status });
    await loadTasks();
  }

  async function handleBulkUpdate(status) {
    await bulkUpdateTasks($selectedIds, { status });
    selectedIds.set([]);
    await loadTasks();
  }

  async function handleDelete(ids) {
    await deleteTasks(ids);
    selectedIds.set([]);
    await loadTasks();
  }

  function openCreate() {
    editingTask = null;
    drawerOpen = true;
  }

  function openEdit(task) {
    editingTask = task;
    drawerOpen = true;
  }

  onMount(loadTasks);
</script>

<div class="min-h-screen bg-gray-950 text-gray-100 flex flex-col">
  <!-- Header -->
 <header class="bg-gray-900 border-b border-gray-800 px-6 py-3 flex items-center justify-between sticky top-0 z-30">
    <div class="flex items-center gap-3">
      <div class="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-900/40">
        <Settings class="w-5 h-5 text-white" />
      </div>
      <div>
        <h1 class="text-base font-bold text-white leading-tight">Factory Task Control</h1>
        <p class="text-xs text-gray-500 leading-tight">Production Supervisor Panel</p>
      </div>
    </div>
    <div class="flex items-center gap-2">
      {#if $loading}
        <span class="text-xs text-blue-400 animate-pulse flex items-center gap-1 px-2">
          <Loader class="w-3 h-3 animate-spin" /> Syncing...
        </span>
      {:else}
        <span class="text-xs text-green-400 flex items-center gap-1 px-2">
          <Circle class="w-2 h-2 fill-green-400" /> Live
        </span>
      {/if}
      <button
        onclick={loadTasks}
        class="flex items-center gap-1.5 px-3 py-1.5 text-xs bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg transition-colors text-gray-300"
      >
        <RefreshCw class="w-3 h-3" /> Refresh
      </button>
      <button
        onclick={openCreate}
        class="flex items-center gap-1.5 px-4 py-1.5 text-xs bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors font-semibold text-white shadow shadow-blue-900/40"
      >
        <Plus class="w-3 h-3" /> New Task
      </button>
    </div>
  </header>

  <!-- Tabs -->
  <div class="bg-gray-900 border-b border-gray-800 px-6">
    <div class="flex gap-0">
{#each [['dashboard', 'Dashboard'], ['tasks', 'Tasks'], ['charts', 'Charts']] as [tab, label]}
        <button
          onclick={() => activeTab = tab}
          class="flex items-center gap-1.5 px-5 py-3 text-sm font-medium transition-all border-b-2 {activeTab === tab
            ? 'border-blue-500 text-blue-400 bg-blue-950/30'
            : 'border-transparent text-gray-500 hover:text-gray-300 hover:bg-gray-800/50'}"
        >
          {#if tab === 'dashboard'}
            <LayoutDashboard class="w-4 h-4" />
          {:else if tab === 'tasks'}
            <ListTodo class="w-4 h-4" />
          {:else}
            <BarChart2 class="w-4 h-4" />
          {/if}
          <span>{label}</span>
          {#if tab === 'tasks'}
            <span class="ml-1 px-1.5 py-0.5 text-xs bg-gray-800 text-gray-400 rounded-full">{$filteredTasks.length}</span>
          {/if}
        </button>
      {/each}    </div>
  </div>

  <!-- Main Content -->
  <main class="flex-1 p-6 max-w-screen-2xl mx-auto w-full">
    {#if activeTab === 'dashboard'}
      <Dashboard stats={$stats} onnewtask={openCreate} />
    {:else if activeTab === 'tasks'}
      <Filters />
      <TaskTable
        tasks={$filteredTasks}
        onstatuschange={handleStatusChange}
        onedit={openEdit}
        ondelete={handleDelete}
        onbulkupdate={handleBulkUpdate}
      />
    {:else if activeTab === 'charts'}
      <Charts stats={$stats} tasks={$tasks} />
    {/if}
  </main>
</div>

<TaskDrawer
  open={drawerOpen}
  task={editingTask}
  onsave={handleSave}
  onclose={() => { drawerOpen = false; editingTask = null; }}
/>