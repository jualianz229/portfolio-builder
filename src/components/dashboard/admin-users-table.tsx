"use client";

import { useState } from "react";
import { AppUser } from "@/types/domain";
import { StatusBadge } from "@/components/dashboard/status-badge";

export function AdminUsersTable({ users }: Readonly<{ users: AppUser[] }>) {
  const [rows, setRows] = useState(users);

  async function updateStatus(userId: string, status: AppUser["status"]) {
    const response = await fetch(`/api/admin/users/${userId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });

    if (!response.ok) {
      return;
    }

    setRows((current) =>
      current.map((user) => (user.id === userId ? { ...user, status } : user)),
    );
  }

  return (
    <section className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
      <p className="text-sm font-medium text-emerald-600">Admin Panel</p>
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
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((user) => (
              <tr key={user.id} className="border-b border-slate-100">
                <td className="px-4 py-4 text-slate-700">{user.email}</td>
                <td className="px-4 py-4 text-slate-700">@{user.username}</td>
                <td className="px-4 py-4 capitalize text-slate-700">{user.role}</td>
                <td className="px-4 py-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <StatusBadge status={user.status} />
                    <select
                      value={user.status}
                      onChange={(event) =>
                        void updateStatus(user.id, event.target.value as AppUser["status"])
                      }
                      className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600"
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
