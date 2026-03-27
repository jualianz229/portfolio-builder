"use client";

import { useState } from "react";
import { canEditTargetRole, canEditTargetUser } from "@/lib/domain/access";
import { formatMembership, formatRole } from "@/lib/domain/labels";
import { AppUser } from "@/types/domain";
import { StatusBadge } from "@/components/dashboard/status-badge";

export function AdminUsersTable({
  users,
  currentUser,
}: Readonly<{ users: AppUser[]; currentUser: AppUser }>) {
  const [rows, setRows] = useState(users);

  async function updateUser(
    userId: string,
    payload: Partial<Pick<AppUser, "role" | "membership" | "status">>,
  ) {
    const response = await fetch(`/api/admin/users/${userId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      return;
    }

    setRows((current) =>
      current.map((user) => (user.id === userId ? { ...user, ...payload } : user)),
    );
  }

  return (
    <section className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
      <p className="text-sm font-medium text-[var(--portoku-steel)]">Admin Panel</p>
      <h1 className="mt-3 font-display text-3xl font-semibold text-slate-950">
        Kelola pengguna dan status publish.
      </h1>
      <div className="mt-8 overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-slate-200 text-slate-500">
            <tr>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Username</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">Membership</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((user) => (
              <tr key={user.id} className="border-b border-slate-100">
                <td className="px-4 py-4 text-slate-700">{user.email}</td>
                <td className="px-4 py-4 text-slate-700">@{user.username}</td>
                <td className="px-4 py-4 text-slate-700">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-slate-700">{formatRole(user.role)}</span>
                    <select
                      value={user.role}
                      disabled={!canEditTargetRole(currentUser, user)}
                      onChange={(event) =>
                        void updateUser(user.id, {
                          role: event.target.value as AppUser["role"],
                        })
                      }
                      className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 disabled:opacity-50"
                    >
                      <option value="super_admin">super_admin</option>
                      <option value="admin">admin</option>
                      <option value="member">member</option>
                    </select>
                  </div>
                </td>
                <td className="px-4 py-4 text-slate-700">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-slate-700">{formatMembership(user.membership)}</span>
                    <select
                      value={user.membership}
                      disabled={!canEditTargetUser(currentUser, user)}
                      onChange={(event) =>
                        void updateUser(user.id, {
                          membership: event.target.value as AppUser["membership"],
                        })
                      }
                      className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 disabled:opacity-50"
                    >
                      <option value="free">free</option>
                      <option value="paid">paid</option>
                    </select>
                  </div>
                </td>
                <td className="px-4 py-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <StatusBadge status={user.status} />
                    <select
                      value={user.status}
                      disabled={!canEditTargetUser(currentUser, user)}
                      onChange={(event) =>
                        void updateUser(user.id, {
                          status: event.target.value as AppUser["status"],
                        })
                      }
                      className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 disabled:opacity-50"
                    >
                      <option value="draft">draft</option>
                      <option value="active">active</option>
                      <option value="expired">expired / disable</option>
                    </select>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
