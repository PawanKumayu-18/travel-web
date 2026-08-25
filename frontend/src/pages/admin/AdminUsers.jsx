import React from 'react';
import { useGetAllUsersAdminQuery } from '../../features/admin/adminApi';
import { PageLoader } from '../../components/common/Loader';

export default function AdminUsers() {
  const { data: users, isLoading } = useGetAllUsersAdminQuery();

  if (isLoading) return <PageLoader />;

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-ocean">Users</h1>
      <div className="mt-6 overflow-x-auto rounded-2xl bg-white shadow-sm">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead className="bg-sand-dark/40 text-ink-light">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">Joined</th>
            </tr>
          </thead>
          <tbody>
            {users?.map((u) => (
              <tr key={u._id} className="border-t border-sand-dark/40">
                <td className="px-4 py-3 font-medium text-ocean">{u.name}</td>
                <td className="px-4 py-3">{u.email}</td>
                <td className="px-4 py-3 capitalize">{u.role || 'user'}</td>
                <td className="px-4 py-3">{new Date(u.createdAt).toLocaleDateString('en-IN')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
