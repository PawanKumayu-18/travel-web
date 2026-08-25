import React from "react";

import { useParams, useNavigate } from "react-router-dom";

import { useForm } from "react-hook-form";

import toast from "react-hot-toast";

import { useGetPackageByIdQuery } from "../features/packages/packagesApi";

import { useCreateBookingMutation } from "../features/bookings/bookingsApi";

import { PageLoader } from "../components/common/Loader";

import Input from "../components/ui/Input";

import Button from "../components/ui/Button";

export default function Booking() {
  const { id } = useParams();

  const navigate = useNavigate();

  const {
    data: packageResponse,
    isLoading,
  } = useGetPackageByIdQuery(id);

  const pkg = packageResponse?.package;

  const [
    createBooking,
    { isLoading: submitting },
  ] = useCreateBookingMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      travelers: 1,
      travelDate: "",
    },
  });

  const onSubmit = async (formValues) => {
    try {
      const response =
        await createBooking({
          packageId: id,
          ...formValues,
        }).unwrap();

      toast.success(
        "Booking created successfully!"
      );

      navigate(
        `/payment/${response.booking._id}`
      );
    } catch (err) {
      console.error(
        "Booking submit error:",
        err
      );

      toast.error(
        err?.data?.message ||
          "Could not create booking."
      );
    }
  };

  if (isLoading) {
    return <PageLoader />;
  }

  if (!pkg) {
    return (
      <section className="mx-auto max-w-3xl px-5 py-16 text-center">
        <h1 className="font-display text-2xl font-semibold text-ocean">
          Package not found
        </h1>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-3xl px-5 py-12 lg:px-8">

      <span className="font-mono text-xs uppercase tracking-widest text-coral">
        Step 1 of 2
      </span>

      <h1 className="mt-1 font-display text-3xl font-semibold text-ocean">
        Traveller details
      </h1>

      <p className="mt-2 text-ink-light">
        Booking:{" "}
        <span className="font-semibold text-ink">
          {pkg.name || pkg.title}
        </span>
      </p>

      <div className="mt-6 rounded-xl bg-sand-light p-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-ink-light">
            Package price
          </span>

          <span className="font-semibold text-ocean">
            ₹{pkg.price?.toLocaleString("en-IN")}
          </span>
        </div>

        <div className="mt-2 flex items-center justify-between">
          <span className="text-sm text-ink-light">
            Duration
          </span>

          <span className="text-sm font-medium text-ink">
            {pkg.duration}
          </span>
        </div>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="mt-8 grid gap-5 rounded-ticket bg-white p-6 shadow-ticket sm:grid-cols-2"
      >

        {/* NAME */}

        <Input
          id="fullName"
          label="Full name"
          placeholder="As per government ID"
          autoComplete="name"
          error={errors.fullName?.message}
          {...register("fullName", {
            required: "Full name is required",
            minLength: {
              value: 2,
              message:
                "Name must be at least 2 characters",
            },
          })}
        />

        {/* EMAIL */}

        <Input
          id="email"
          type="email"
          label="Email"
          placeholder="you@example.com"
          autoComplete="email"
          error={errors.email?.message}
          {...register("email", {
            required: "Email is required",
          })}
        />

        {/* PHONE */}

        <Input
          id="phone"
          type="tel"
          label="Phone number"
          placeholder="+91 9876543210"
          autoComplete="tel"
          error={errors.phone?.message}
          {...register("phone", {
            required: "Phone number is required",
          })}
        />

        {/* DATE */}

        <Input
          id="travelDate"
          type="date"
          label="Preferred travel date"
          error={errors.travelDate?.message}
          {...register("travelDate", {
            required:
              "Travel date is required",
          })}
        />

        {/* TRAVELLERS */}

        <Input
          id="travelers"
          type="number"
          min={1}
          label="Number of travellers"
          error={errors.travelers?.message}
          {...register("travelers", {
            required:
              "Number of travellers is required",

            valueAsNumber: true,

            min: {
              value: 1,
              message:
                "At least 1 traveller is required",
            },
          })}
        />

        {/* NOTES */}

        <div className="sm:col-span-2">

          <label
            htmlFor="notes"
            className="text-sm font-medium text-ink-light"
          >
            Special requests
            <span className="ml-1 text-xs">
              (optional)
            </span>
          </label>

          <textarea
            id="notes"
            rows={4}
            placeholder="Any special requirements..."
            className="mt-1.5 w-full rounded-lg border border-sand-dark px-4 py-2.5 text-ink outline-none focus:border-coral"
            {...register("notes")}
          />

        </div>

        {/* SUBMIT */}

        <Button
          type="submit"
          loading={submitting}
          disabled={submitting}
          className="sm:col-span-2"
        >
          {submitting
            ? "Creating booking..."
            : "Continue to payment"}
        </Button>

      </form>
    </section>
  );
}