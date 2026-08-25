import React from 'react';
import toast from 'react-hot-toast';
import { Trash2 } from 'lucide-react';
import { useGetPackagesQuery } from '../../features/packages/packagesApi';
import { useDeletePackageAdminMutation } from '../../features/admin/adminApi';
import { PageLoader } from '../../components/common/Loader';

export default function AdminPackages() {
  const { data: packages, isLoading } = useGetPackagesQuery();
  const [deletePackage] = useDeletePackageAdminMutation();

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this package?')) return;
    try {
      await deletePackage(id).unwrap();
      toast.success('Package deleted');
    } catch (err) {
      toast.error(err?.data?.message || 'Could not delete package');
    }
  };

  if (isLoading) return <PageLoader />;

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-semibold text-ocean">Packages</h1>
        {/* Hook this up to a create/edit form or modal as the next iteration */}
      </div>
      <div className="mt-6 overflow-x-auto rounded-2xl bg-white shadow-sm">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-sand-dark/40 text-ink-light">
            <tr>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Destination</th>
              <th className="px-4 py-3">Duration</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {packages?.map((p) => (
              <tr key={p._id} className="border-t border-sand-dark/40">
                <td className="px-4 py-3 font-medium text-ocean">{p.title}</td>
                <td className="px-4 py-3">{p.destination?.name}</td>
                <td className="px-4 py-3">{p.duration} days</td>
                <td className="px-4 py-3">₹{p.price?.toLocaleString('en-IN')}</td>
                <td className="px-4 py-3 text-right">
                  <button onClick={() => handleDelete(p._id)} aria-label={`Delete ${p.title}`}>
                    <Trash2 className="h-4 w-4 text-red-500" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
