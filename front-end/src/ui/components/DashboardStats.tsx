// src/ui/components/DashboardStats.tsx
export function DashboardStats() {
  const stats = [
    { label: 'Total Tasks', value: '124', color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Pending', value: '45', color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Completed', value: '79', color: 'text-emerald-600', bg: 'bg-emerald-50' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
      {stats.map((stat) => (
        <div key={stat.label} className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
          <p className="text-sm font-medium text-slate-500">{stat.label}</p>
          <p className={`text-3xl font-black mt-2 ${stat.color}`}>{stat.value}</p>
        </div>
      ))}
    </div>
  );
}