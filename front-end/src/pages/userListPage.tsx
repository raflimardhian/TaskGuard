// src/ui/pages/UserListPage.tsx


export function UserListPage() {
  const dummyUsers = [
    { id: 1, name: "Admin Utama", email: "admin@taskguard.com", role: "Super Admin", joinDate: "2026-01-01" },
    { id: 2, name: "Budi Santoso", email: "budi@mail.com", role: "User", joinDate: "2026-01-02" },
    { id: 3, name: "Siti Aminah", email: "siti@mail.com", role: "User", joinDate: "2026-01-02" },
  ];

  return (
    <div className="animate-in fade-in duration-500 space-y-6">
      <div className="bg-white dark:bg-slate-900 rounded-4xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50/50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800">
            <tr>
              <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-400">User ID</th>
              <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-400">Full Name</th>
              <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-400">Email Address</th>
              <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-400 text-center">Role</th>
              <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-400">Join Date</th>
              <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-400 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
            {dummyUsers.map((user) => (
              <tr key={user.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all">
                <td className="px-6 py-4 text-sm font-bold text-slate-400">#{user.id}</td>
                <td className="px-6 py-4">
                  <p className="font-bold text-slate-800 dark:text-slate-100 text-sm">{user.name}</p>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">
                  {user.email}
                </td>
                <td className="px-6 py-4 text-center">
                  <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider ${
                    user.role === 'Super Admin' 
                    ? 'bg-indigo-50 text-indigo-600 border border-indigo-100' 
                    : 'bg-slate-100 text-slate-600'
                  }`}>
                    {user.role}
                  </span>
                </td>
                <td className="px-6 py-4 text-xs font-medium text-slate-500">
                  {user.joinDate}
                </td>
                <td className="px-6 py-4 text-right">
                    <button className="text-slate-400 hover:text-indigo-600 p-2 cursor-pointer transition-all">Ubah</button>
                    <button className="text-slate-400 hover:text-red-600 p-2 cursor-pointer transition-all">Hapus</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}