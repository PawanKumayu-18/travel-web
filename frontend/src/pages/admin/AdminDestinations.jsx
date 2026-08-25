import React from 'react';
import toast from 'react-hot-toast';
import { Trash2 } from 'lucide-react';
import { useGetDestinationsQuery } from '../../features/destinations/destinationsApi';
import { useDeleteDestinationAdminMutation } from '../../features/admin/adminApi';
import { PageLoader } from '../../components/common/Loader';

export default function AdminDestinations() {
  const { data: destinations, isLoading } = useGetDestinationsQuery();
  const [deleteDestination] = useDeleteDestinationAdminMutation();

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this destination?')) return;
    try {
      await deleteDestination(id).unwrap();
      toast.success('Destination deleted');
    } catch (err) {
      toast.error(err?.data?.message || 'Could not delete destination');
    }
  };

  if (isLoading) return <PageLoader />;

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-semibold text-ocean">Destinations</h1>
        {/* Hook this up to a create form / modal as the next iteration */}
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {destinations?.map((d) => (
          <div key={d._id} className="flex items-center justify-between rounded-xl bg-white p-4 shadow-sm">
            <div>
              <p className="font-semibold text-ocean">{d.name}</p>
              <p className="text-xs text-ink-light">{d.country}</p>
            </div>
            <button onClick={() => handleDelete(d._id)} aria-label={`Delete ${d.name}`}>
              <Trash2 className="h-4 w-4 text-red-500" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
