import React from "react";
import { Link, useParams } from "react-router-dom";
import {
  CheckCircle2,
  CalendarDays,
  MapPin,
  Users,
} from "lucide-react";

import { useGetBookingByIdQuery } from "../features/bookings/bookingsApi";

import { PageLoader } from "../components/common/Loader";
import Button from "../components/ui/Button";

export default function PaymentSuccess() {
  const { bookingId } = useParams();

  const {
    data: bookingResponse,
    isLoading,
    isError,
  } = useGetBookingByIdQuery(bookingId, {
    skip: !bookingId,
  });

  // API wrapped/direct response dono handle
  const booking =
    bookingResponse?.booking ||
    bookingResponse?.data ||
    bookingResponse;

  if (isLoading) {
    return <PageLoader />;
  }

  if (isError || !booking) {
    return (
      <section className="mx-auto max-w-lg px-5 py-20 text-center lg:px-8">
        <h1 className="font-display text-2xl font-semibold text-ocean">
          Booking not found
        </h1>

        <p className="mt-2 text-sm text-ink-light">
          We could not load your booking details.
        </p>

        <Link to="/packages">
          <Button className="mt-6">
            Explore packages
          </Button>
        </Link>
      </section>
    );
  }

  const packageName =
    booking.package?.name ||
    booking.package?.title ||
    "Travel Package";

  const destinationName =
    booking.package?.destination?.name ||
    booking.package?.destination ||
    booking.destination ||
    "Destination";

  const travellers =
    booking.adults ||
    booking.travelers ||
    1;

  const travelDate =
    booking.checkin ||
    booking.travelDate;

  const totalAmount =
    Number(booking.totalAmount) || 0;

  const bookingCode =
    booking.bookingCode ||
    booking._id?.slice(-6).toUpperCase();

  return (
    <section className="mx-auto flex max-w-lg flex-col items-center px-5 py-16 text-center lg:px-8">
      {/* ============================================
          SUCCESS ICON
      ============================================ */}
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-sage/10">
        <CheckCircle2 className="h-14 w-14 text-sage" />
      </div>

      {/* ============================================
          TITLE
      ============================================ */}
      <h1 className="mt-6 font-display text-3xl font-semibold text-ocean">
        Trip confirmed!
      </h1>

      <p className="mt-2 text-ink-light">
        Your payment was successful and your booking
        has been confirmed.
      </p>

      {/* ============================================
          BOOKING CARD
      ============================================ */}
      <div className="mt-8 w-full rounded-ticket bg-white p-6 text-left shadow-ticket">
        <div>
          <p className="text-xs font-mono uppercase tracking-widest text-coral">
            Booking confirmed
          </p>

          <h2 className="mt-1 font-display text-xl font-semibold text-ocean">
            {packageName}
          </h2>

          <p className="mt-1 flex items-center gap-2 text-sm text-ink-light">
            <MapPin className="h-4 w-4 text-coral" />
            {destinationName}
          </p>
        </div>

        <hr className="perforated-divider my-5" />

        {/* Details */}
        <div className="space-y-3 text-sm">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-ink-light">
              <Users className="h-4 w-4 text-coral" />
              Travellers
            </span>

            <span className="font-medium text-ink">
              {travellers}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-ink-light">
              <CalendarDays className="h-4 w-4 text-coral" />
              Travel date
            </span>

            <span className="font-medium text-ink">
              {travelDate
                ? new Date(travelDate).toLocaleDateString(
                    "en-IN",
                    {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    }
                  )
                : "Not specified"}
            </span>
          </div>

          <div className="flex items-center justify-between border-t border-sand-dark pt-3">
            <span className="text-ink-light">
              Amount paid
            </span>

            <span className="font-semibold text-ocean">
              ₹{totalAmount.toLocaleString("en-IN")}
            </span>
          </div>
        </div>
      </div>

      {/* ============================================
          BOOKING CODE
      ============================================ */}
      <div className="mt-6 rounded-full bg-white px-6 py-2.5 font-mono text-sm text-ocean shadow-sm">
        Booking code: {bookingCode}
      </div>

      {/* ============================================
          STATUS
      ============================================ */}
      <span className="mt-4 rounded-full bg-sage/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-sage">
        {booking.status || "Confirmed"}
      </span>

      {/* ============================================
          ACTIONS
      ============================================ */}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link to="/profile/bookings">
          <Button
            variant="secondary"
            className="w-full sm:w-auto"
          >
            View my bookings
          </Button>
        </Link>

        <Link to="/packages">
          <Button
            variant="outline"
            className="w-full sm:w-auto"
          >
            Explore more
          </Button>
        </Link>
      </div>

      {/* ============================================
          CONFIRMATION MESSAGE
      ============================================ */}
      <p className="mt-6 max-w-md text-xs leading-5 text-ink-light">
        Your booking has been successfully recorded.
        Keep your booking code safe for future reference.
      </p>
    </section>
  );
}