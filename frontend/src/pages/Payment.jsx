import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { ShieldCheck, CreditCard, CalendarDays, Users } from "lucide-react";

import { useGetBookingByIdQuery } from "../features/bookings/bookingsApi";
import {
  useCreatePaymentOrderMutation,
  useVerifyPaymentMutation,
} from "../features/payment/paymentApi";

import { PageLoader } from "../components/common/Loader";
import Button from "../components/ui/Button";

export default function Payment() {
  const { bookingId } = useParams();
  const navigate = useNavigate();

  const {
    data: bookingResponse,
    isLoading,
    isError,
  } = useGetBookingByIdQuery(bookingId, {
    skip: !bookingId,
  });

  const [createOrder, { isLoading: creatingOrder }] =
    useCreatePaymentOrderMutation();

  const [verifyPayment, { isLoading: verifying }] =
    useVerifyPaymentMutation();

  const [processing, setProcessing] = useState(false);

  // API wrapped response / direct response dono handle
  const booking =
    bookingResponse?.booking || bookingResponse?.data || bookingResponse;

  const handlePay = async () => {
    if (!bookingId) {
      toast.error("Invalid booking.");
      return;
    }

    setProcessing(true);

    try {
      // ============================================
      // CREATE PAYMENT ORDER
      // ============================================
      const order = await createOrder(bookingId).unwrap();

      if (!order?.orderId) {
        throw new Error("Payment order could not be created.");
      }

      // ============================================
      // DEMO PAYMENT
      // Real Razorpay/Stripe later add kar sakte ho
      // ============================================
      const paymentId = `PAY_${Date.now()}`;

      // ============================================
      // VERIFY PAYMENT
      // ============================================
      await verifyPayment({
        orderId: order.orderId,
        paymentId,
        bookingId,
      }).unwrap();

      toast.success("Payment successful!");

      navigate(`/payment/success/${bookingId}`);
    } catch (err) {
      console.error("Payment error:", err);

      toast.error(
        err?.data?.message ||
          err?.message ||
          "Payment failed. Please try again."
      );
    } finally {
      setProcessing(false);
    }
  };

  // ============================================
  // LOADING
  // ============================================
  if (isLoading) {
    return <PageLoader />;
  }

  // ============================================
  // ERROR / NOT FOUND
  // ============================================
  if (isError || !booking) {
    return (
      <section className="mx-auto max-w-2xl px-5 py-16 text-center lg:px-8">
        <h1 className="font-display text-2xl font-semibold text-ocean">
          Booking not found
        </h1>

        <p className="mt-2 text-ink-light">
          We could not load this booking.
        </p>

        <Button
          onClick={() => navigate("/packages")}
          className="mt-6"
        >
          Explore packages
        </Button>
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

  const isBusy =
    processing ||
    creatingOrder ||
    verifying;

  return (
    <section className="mx-auto max-w-2xl px-5 py-12 lg:px-8">
      {/* ============================================
          HEADER
      ============================================ */}
      <span className="font-mono text-xs uppercase tracking-widest text-coral">
        Step 2 of 2
      </span>

      <h1 className="mt-1 font-display text-3xl font-semibold text-ocean">
        Confirm & pay
      </h1>

      <p className="mt-2 text-ink-light">
        Review your booking details before payment.
      </p>

      {/* ============================================
          BOOKING TICKET
      ============================================ */}
      <div className="ticket-card mt-8">
        <span
          className="ticket-card__notch ticket-card__notch--left"
          aria-hidden="true"
        />

        <span
          className="ticket-card__notch ticket-card__notch--right"
          aria-hidden="true"
        />

        <div className="p-6">
          {/* Package */}
          <div>
            <p className="font-semibold text-ocean">
              {packageName}
            </p>

            <p className="mt-1 text-sm text-ink-light">
              {destinationName}
            </p>
          </div>

          <hr className="perforated-divider my-5" />

          {/* Details */}
          <div className="space-y-4 text-sm">
            {/* Travellers */}
            <div className="flex items-center justify-between gap-4">
              <span className="flex items-center gap-2 text-ink-light">
                <Users className="h-4 w-4 text-coral" />
                Travellers
              </span>

              <span className="font-medium text-ink">
                {travellers}
              </span>
            </div>

            {/* Travel date */}
            <div className="flex items-center justify-between gap-4">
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

            {/* Category */}
            {booking.package?.category && (
              <div className="flex justify-between gap-4">
                <span className="text-ink-light">
                  Category
                </span>

                <span className="font-medium capitalize text-ink">
                  {booking.package.category}
                </span>
              </div>
            )}

            {/* Amount */}
            <div className="flex items-center justify-between border-t border-sand-dark pt-4 text-base font-semibold text-ocean">
              <span>Total amount</span>

              <span>
                ₹{totalAmount.toLocaleString("en-IN")}
              </span>
            </div>
          </div>
        </div>

        {/* Ticket stub */}
        <div className="ticket-card__stub">
          {bookingCode || "BOOKING"}
        </div>
      </div>

      {/* ============================================
          PAYMENT BUTTON
      ============================================ */}
      <Button
        type="button"
        onClick={handlePay}
        loading={isBusy}
        disabled={isBusy}
        className="mt-6 w-full"
      >
        <ShieldCheck className="h-4 w-4" />
        {isBusy ? "Processing payment..." : "Pay securely"}
      </Button>

      {/* Demo notice */}
      <div className="mt-4 flex items-center justify-center gap-2 text-xs text-ink-light">
        <CreditCard className="h-3.5 w-3.5" />

        <span>
          Demo payment mode — no real money will be charged.
        </span>
      </div>

      <p className="mt-2 text-center text-xs text-ink-light">
        Secure payment processing. Real Razorpay/Stripe
        integration can be added later.
      </p>
    </section>
  );
}