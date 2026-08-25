import React from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useGetMyBookingsQuery, useCancelBookingMutation } from '../features/bookings/bookingsApi';
import { PageLoader } from '../components/common/Loader';

const statusStyles = {
  confirmed: 'bg-sage/20 text-sage',
  pending: 'bg-amber/20 text-amber',
  cancelled: 'bg-red-100 text-red-500',
};

export default function MyBookings() {
  const { data: bookings, isLoading } = useGetMyBookingsQuery();
  const [cancelBooking, { isLoading: cancelling }] = useCancelBookingMutation();

  const handleCancel = async (id) => {
    if (!window.confirm('Cancel this booking?')) return;
    try {
      await cancelBooking(id).unwrap();
      toast.success('Booking cancelled');
    } catch (err) {
      toast.error(err?.data?.message || 'Could not cancel booking');
    }
  };

  if (isLoading) return <PageLoader />;

  return (
    <section className="mx-auto max-w-4xl px-5 py-12 lg:px-8">
      <h1 className="font-display text-3xl font-semibold text-ocean">My bookings</h1>

      {!bookings?.length ? (
        <p className="mt-6 text-ink-light">
          No bookings yet. <Link to="/packages" className="text-coral">Browse packages</Link> to get started.
        </p>
      ) : (
        <div className="mt-8 space-y-5">
          {bookings.map((b) => (
            <div key={b._id} className="ticket-card">
              <span className="ticket-card__notch ticket-card__notch--left" aria-hidden="true" />
              <span className="ticket-card__notch ticket-card__notch--right" aria-hidden="true" />
              <div className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
                <div>
                  <p className="font-display text-lg font-semibold text-ocean">{b.package?.title}</p>
                  <p className="text-sm text-ink-light">
                    {new Date(b.travelDate).toLocaleDateString('en-IN')} · {b.travelers} traveller(s)
                  </p>
                  <span
                    className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                      statusStyles[b.status] || 'bg-sand-dark text-ink-light'
                    }`}
                  >
                    {b.status}
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-semibold text-ocean">₹{b.totalAmount?.toLocaleString('en-IN')}</span>
                  {b.status !== 'cancelled' && (
                    <button
                      onClick={() => handleCancel(b._id)}
                      disabled={cancelling}
                      className="text-sm font-medium text-red-500 hover:underline"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>
              <div className="ticket-card__stub">{b.bookingCode || b._id.slice(-6).toUpperCase()}</div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
