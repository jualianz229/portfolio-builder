import { AdminPaymentRow } from "@/lib/domain/admin";

export function AdminPaymentsTable({
  payments,
}: Readonly<{
  payments: AdminPaymentRow[];
}>) {
  return (
    <section className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
      <p className="text-sm font-medium text-[var(--portoku-steel)]">Admin Pembayaran</p>
      <h1 className="mt-3 font-display text-3xl font-semibold text-slate-950">
        Pantau transaksi publish dan upgrade membership.
      </h1>
      <div className="mt-8 overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-slate-200 text-slate-500">
            <tr>
              <th className="px-4 py-3">Order ID</th>
              <th className="px-4 py-3">Pengguna</th>
              <th className="px-4 py-3">Provider</th>
              <th className="px-4 py-3">Amount</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((item) => (
              <tr key={item.id} className="border-b border-slate-100">
                <td className="px-4 py-4 text-slate-700">{item.order_id}</td>
                <td className="px-4 py-4 text-slate-700">
                  {item.user?.username ? `@${item.user.username}` : "-"}
                  <div className="mt-1 text-xs text-slate-500">{item.user?.email || "-"}</div>
                </td>
                <td className="px-4 py-4 uppercase text-slate-700">{item.provider}</td>
                <td className="px-4 py-4 text-slate-700">Rp{item.amount.toLocaleString("id-ID")}</td>
                <td className="px-4 py-4 capitalize text-slate-700">{item.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
