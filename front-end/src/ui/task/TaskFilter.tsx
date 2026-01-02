export function TaskFilter() {
  return (
    <div className="flex gap-2">
      {['All', 'Active', 'Completed'].map(f => (
        <button
          key={f}
          className="rounded-md border px-3 py-1 text-sm"
        >
          {f}
        </button>
      ))}
    </div>
  )
}
