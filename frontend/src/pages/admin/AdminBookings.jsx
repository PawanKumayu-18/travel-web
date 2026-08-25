import React from 'react';
import { useGetAllBookingsAdminQuery } from '../../features/admin/adminApi';
import { PageLoader } from '../../components/common/Loader';

export default function AdminBookings() {
  const { data: bookings, isLoading } = useGetAllBookingsAdminQuery();

  if (isLoading) return <PageLoader />;

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-ocean">Bookings</h1>
      <div className="mt-6 overflow-x-auto rounded-2xl bg-white shadow-sm">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-sand-dark/40 text-ink-light">
            <tr>
              <th className="px-4 py-3">Code</th>
              <th className="px-4 py-3">User</th>
              <th className="px-4 py-3">Package</th>
              <th className="px-4 py-3">Amount</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {bookings?.map((b) => (
              <tr key={b._id} className="border-t border-sand-dark/40">
                <td className="px-4 py-3 font-mono text-xs">{b.bookingCode || b._id.slice(-6).toUpperCase()}</td>
                <td className="px-4 py-3">{b.user?.name}</td>
                <td className="px-4 py-3">{b.package?.title}</td>
                <td className="px-4 py-3">₹{b.totalAmount?.toLocaleString('en-IN')}</td>
                <td className="px-4 py-3 capitalize">{b.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
