import React from 'react';
import { IndianRupee, CalendarCheck, Users, Package } from 'lucide-react';
import { useGetDashboardStatsQuery } from '../../features/admin/adminApi';
import { PageLoader } from '../../components/common/Loader';

export default function AdminDashboard() {
  const { data: stats, isLoading } = useGetDashboardStatsQuery();

  if (isLoading) return <PageLoader />;

  const cards = [
    { label: 'Total revenue', value: `₹${(stats?.revenue || 0).toLocaleString('en-IN')}`, icon: IndianRupee },
    { label: 'Bookings', value: stats?.bookingsCount ?? 0, icon: CalendarCheck },
    { label: 'Active users', value: stats?.usersCount ?? 0, icon: Users },
    { label: 'Packages listed', value: stats?.packagesCount ?? 0, icon: Package },
  ];

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-ocean">Dashboard</h1>
      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(({ label, value, icon: Icon }) => (
          <div key={label} className="rounded-2xl bg-white p-5 shadow-sm">
            <Icon className="h-6 w-6 text-coral" />
            <p className="mt-3 font-display text-2xl font-semibold text-ocean">{value}</p>
            <p className="text-sm text-ink-light">{label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
