import { AdminDomainRow } from "@/lib/domain/admin";

export function AdminDomainsTable({
  domains,
}: Readonly<{
  domains: AdminDomainRow[];
}>) {
  return (
    <section className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
      <p className="text-sm font-medium text-[var(--portoku-steel)]">Admin Domain</p>
      <h1 className="mt-3 font-display text-3xl font-semibold text-slate-950">
        Pantau custom domain pengguna.
      </h1>
      <div className="mt-8 overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-slate-200 text-slate-500">
            <tr>
              <th className="px-4 py-3">Domain</th>
              <th className="px-4 py-3">Pemilik</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Target DNS</th>
            </tr>
          </thead>
          <tbody>
            {domains.map((item) => (
              <tr key={item.id} className="border-b border-slate-100">
                <td className="px-4 py-4 font-medium text-slate-900">{item.domain}</td>
                <td className="px-4 py-4 text-slate-700">
                  {item.user?.username ? `@${item.user.username}` : "-"}
                  <div className="mt-1 text-xs text-slate-500">{item.user?.email || "-"}</div>
                </td>
                <td className="px-4 py-4 capitalize text-slate-700">{item.status}</td>
                <td className="px-4 py-4 text-slate-700">{item.dns_target}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
