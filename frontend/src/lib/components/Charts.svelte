<script>
  import { onMount, onDestroy } from 'svelte';
  import { Chart, registerables } from 'chart.js';
  import { isToday, isPast, isFuture, parseISO } from 'date-fns';

  Chart.register(...registerables);

  let { stats = {}, tasks = [] } = $props();

  let statusCanvas, priorityCanvas, timelineCanvas;
  let statusChart, priorityChart, timelineChart;

  function destroyCharts() {
    statusChart?.destroy();
    priorityChart?.destroy();
    timelineChart?.destroy();
  }

  function buildCharts() {
    destroyCharts();

    // Status Doughnut
    statusChart = new Chart(statusCanvas, {
      type: 'doughnut',
      data: {
        labels: ['Pending', 'In Progress', 'Completed'],
        datasets: [{
          data: [
            stats.byStatus?.pending ?? 0,
            stats.byStatus?.in_progress ?? 0,
            stats.byStatus?.completed ?? 0
          ],
          backgroundColor: [
            'rgba(234,179,8,0.25)',
            'rgba(59,130,246,0.25)',
            'rgba(34,197,94,0.25)'
          ],
          borderColor: ['#ca8a04', '#3b82f6', '#22c55e'],
          borderWidth: 2,
          hoverOffset: 6
        }]
      },
      options: {
        responsive: true,
        cutout: '70%',
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              color: '#9ca3af',
              font: { size: 11 },
              padding: 12,
              usePointStyle: true,
              pointStyleWidth: 8
            }
          },
          title: {
            display: true,
            text: 'Status Distribution',
            color: '#e5e7eb',
            font: { size: 13, weight: '600' },
            padding: { bottom: 12 }
          }
        }
      }
    });

    // Priority Bar
    priorityChart = new Chart(priorityCanvas, {
      type: 'bar',
      data: {
        labels: ['High', 'Medium', 'Low'],
        datasets: [{
          label: 'Tasks',
          data: [
            stats.byPriority?.high ?? 0,
            stats.byPriority?.medium ?? 0,
            stats.byPriority?.low ?? 0
          ],
          backgroundColor: [
            'rgba(239,68,68,0.25)',
            'rgba(234,179,8,0.25)',
            'rgba(107,114,128,0.25)'
          ],
          borderColor: ['#ef4444', '#eab308', '#6b7280'],
          borderWidth: 2,
          borderRadius: 6,
          borderSkipped: false
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: false },
          title: {
            display: true,
            text: 'Priority Breakdown',
            color: '#e5e7eb',
            font: { size: 13, weight: '600' },
            padding: { bottom: 12 }
          }
        },
        scales: {
          x: {
            ticks: { color: '#6b7280', font: { size: 11 } },
            grid: { display: false },
            border: { color: '#374151' }
          },
          y: {
            ticks: { color: '#6b7280', stepSize: 1, font: { size: 11 } },
            grid: { color: 'rgba(255,255,255,0.04)' },
            border: { color: '#374151' },
            beginAtZero: true
          }
        }
      }
    });

    // Timeline Bar
    const overdue = tasks.filter(t =>
      t.due_date && isPast(parseISO(t.due_date)) &&
      !isToday(parseISO(t.due_date)) && t.status !== 'completed'
    ).length;

    const today = tasks.filter(t =>
      t.due_date && isToday(parseISO(t.due_date))
    ).length;

    const later = tasks.filter(t =>
      t.due_date && isFuture(parseISO(t.due_date)) &&
      !isToday(parseISO(t.due_date))
    ).length;

    timelineChart = new Chart(timelineCanvas, {
      type: 'bar',
      data: {
        labels: ['Overdue', 'Due Today', 'Upcoming'],
        datasets: [{
          label: 'Tasks',
          data: [overdue, today, later],
          backgroundColor: [
            'rgba(239,68,68,0.25)',
            'rgba(234,179,8,0.25)',
            'rgba(59,130,246,0.25)'
          ],
          borderColor: ['#ef4444', '#eab308', '#3b82f6'],
          borderWidth: 2,
          borderRadius: 6,
          borderSkipped: false
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: false },
          title: {
            display: true,
            text: 'Timeline Overview',
            color: '#e5e7eb',
            font: { size: 13, weight: '600' },
            padding: { bottom: 12 }
          }
        },
        scales: {
          x: {
            ticks: { color: '#6b7280', font: { size: 11 } },
            grid: { display: false },
            border: { color: '#374151' }
          },
          y: {
            ticks: { color: '#6b7280', stepSize: 1, font: { size: 11 } },
            grid: { color: 'rgba(255,255,255,0.04)' },
            border: { color: '#374151' },
            beginAtZero: true
          }
        }
      }
    });
  }

  onMount(() => buildCharts());
  onDestroy(() => destroyCharts());

  $effect(() => {
    if (stats && tasks && statusCanvas) buildCharts();
  });
</script>

<div class="space-y-5">
  <!-- Header -->
  <div class="flex items-center justify-between">
    <div>
      <h2 class="text-lg font-bold text-white">Analytics</h2>
      <p class="text-xs text-gray-500 mt-0.5">Real-time task insights for faster decisions</p>
    </div>
  </div>

  <!-- Charts Row -->
  <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
    <div class="bg-gray-900 border border-gray-800 rounded-xl p-5">
      <canvas bind:this={statusCanvas}></canvas>
      <p class="text-xs text-gray-600 text-center mt-3 border-t border-gray-800 pt-3">
        Too many pending tasks? Reassign or escalate.
      </p>
    </div>

    <div class="bg-gray-900 border border-gray-800 rounded-xl p-5">
      <canvas bind:this={priorityCanvas}></canvas>
      <p class="text-xs text-gray-600 text-center mt-3 border-t border-gray-800 pt-3">
        High priority tasks need immediate attention.
      </p>
    </div>

    <div class="bg-gray-900 border border-gray-800 rounded-xl p-5">
      <canvas bind:this={timelineCanvas}></canvas>
      <p class="text-xs text-gray-600 text-center mt-3 border-t border-gray-800 pt-3">
        Clear overdue tasks before starting new ones.
      </p>
    </div>
  </div>

  <!-- KPI Summary -->
  <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
    {#each [
      { label: 'Pending', value: stats.byStatus?.pending ?? 0, color: 'text-yellow-400', border: 'border-yellow-900/40', bg: 'bg-yellow-950/20', note: 'Awaiting action' },
      { label: 'In Progress', value: stats.byStatus?.in_progress ?? 0, color: 'text-blue-400', border: 'border-blue-900/40', bg: 'bg-blue-950/20', note: 'Active work' },
      { label: 'High Priority', value: stats.byPriority?.high ?? 0, color: 'text-red-400', border: 'border-red-900/40', bg: 'bg-red-950/20', note: 'Urgent' },
      { label: 'Completed', value: stats.byStatus?.completed ?? 0, color: 'text-green-400', border: 'border-green-900/40', bg: 'bg-green-950/20', note: 'Done' },
    ] as item}
      <div class="border {item.border} {item.bg} rounded-xl p-4">
        <div class="text-2xl font-bold {item.color}">{item.value}</div>
        <div class="text-sm text-gray-300 font-medium mt-1">{item.label}</div>
        <div class="text-xs text-gray-600 mt-0.5">{item.note}</div>
      </div>
    {/each}
  </div>
</div>