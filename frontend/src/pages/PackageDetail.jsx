import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

import {
  ArrowLeft,
  CalendarDays,
  Check,
  Clock,
  MapPin,
  Star,
  Users,
  X,
} from "lucide-react";

import { useGetPackageByIdQuery } from "../features/packages/packagesApi";
import { useGetReviewsForPackageQuery } from "../features/reviews/reviewsApi";
import { selectIsAuthenticated } from "../features/auth/authSlice";

import { PageLoader } from "../components/common/Loader";
import LazyImage from "../components/common/LazyImage";
import Button from "../components/ui/Button";

export default function PackageDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const isAuthenticated = useSelector(selectIsAuthenticated);

  // =====================================================
  // PACKAGE DETAILS
  // =====================================================

  const {
    data: packageResponse,
    isLoading,
    isError,
  } = useGetPackageByIdQuery(id, {
    skip: !id,
  });

  const pkg = packageResponse?.package;

  // =====================================================
  // REVIEWS
  // =====================================================

  const { data: reviewsResponse } = useGetReviewsForPackageQuery(id, {
    skip: !id,
  });

  const reviews = Array.isArray(reviewsResponse)
    ? reviewsResponse
    : reviewsResponse?.reviews || [];

  // =====================================================
  // LOADING
  // =====================================================

  if (isLoading) {
    return <PageLoader />;
  }

  // =====================================================
  // ERROR / NOT FOUND
  // =====================================================

  if (isError || !pkg) {
    return (
      <section className="mx-auto max-w-4xl px-5 py-16 text-center lg:px-8">
        <h1 className="font-display text-2xl font-semibold text-ocean">
          Package not found
        </h1>

        <p className="mt-2 text-ink-light">
          This package could not be loaded.
        </p>

        <button
          onClick={() => navigate("/packages")}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-coral px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to packages
        </button>
      </section>
    );
  }

  // =====================================================
  // SAFE DESTINATION
  // =====================================================

  const destinationName =
    typeof pkg.destination === "object"
      ? pkg.destination?.name
      : pkg.destination;

  const destinationLocation =
    typeof pkg.destination === "object"
      ? pkg.destination?.location
      : "";

  const destinationState =
    typeof pkg.destination === "object"
      ? pkg.destination?.state
      : "";

  // =====================================================
  // SAFE ARRAYS
  // =====================================================

  const highlights = Array.isArray(pkg.highlights)
    ? pkg.highlights
    : [];

  const includes = Array.isArray(pkg.includes)
    ? pkg.includes
    : [];

  const excludes = Array.isArray(pkg.excludes)
    ? pkg.excludes
    : [];

  const activities = Array.isArray(pkg.activities)
    ? pkg.activities
    : [];

  const itinerary = Array.isArray(pkg.itinerary)
    ? pkg.itinerary
    : [];

  // =====================================================
  // BOOKING
  // =====================================================

  const handleBook = () => {
    if (!isAuthenticated) {
      navigate("/login", {
        state: {
          from: {
            pathname: `/packages/${id}/book`,
          },
        },
      });

      return;
    }

    navigate(`/packages/${id}/book`);
  };

  // =====================================================
  // RENDER
  // =====================================================

  return (
    <>
      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="relative h-80 w-full overflow-hidden sm:h-[30rem]">
        <LazyImage
          src={pkg.image}
          alt={pkg.name || pkg.title || "Travel package"}
          className="h-full w-full"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-ocean/90 via-ocean/30 to-transparent" />

        <div className="absolute bottom-0 left-0 right-0">
          <div className="mx-auto max-w-7xl px-5 pb-8 lg:px-8">
            <div className="max-w-3xl text-white">
              {/* CATEGORY */}

              <span className="font-mono text-xs uppercase tracking-[0.2em] text-amber">
                {pkg.category || "Travel package"}
              </span>

              {/* TITLE */}

              <h1 className="mt-2 font-display text-3xl font-semibold leading-tight sm:text-5xl">
                {pkg.name || pkg.title || "Travel Package"}
              </h1>

              {/* DESTINATION */}

              <div className="mt-3 flex items-center gap-2 text-sm text-white/85">
                <MapPin className="h-4 w-4 text-amber" />

                {destinationName || "Destination"}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}

      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-10 lg:grid-cols-3 lg:px-8">
        {/* =================================================
            LEFT CONTENT
        ================================================= */}

        <div className="lg:col-span-2">
          {/* =================================================
              QUICK INFO
          ================================================= */}

          <div className="grid grid-cols-2 gap-3 border-b border-sand-dark pb-6 sm:grid-cols-4">
            {/* DURATION */}

            <div className="rounded-xl bg-white p-4 shadow-sm">
              <CalendarDays className="h-5 w-5 text-coral" />

              <p className="mt-2 text-xs text-ink-light">
                Duration
              </p>

              <p className="mt-1 text-sm font-semibold text-ocean">
                {pkg.duration || "Not specified"}
              </p>
            </div>

            {/* GROUP */}

            <div className="rounded-xl bg-white p-4 shadow-sm">
              <Users className="h-5 w-5 text-coral" />

              <p className="mt-2 text-xs text-ink-light">
                Group
              </p>

              <p className="mt-1 text-sm font-semibold text-ocean">
                {pkg.groupSize || "Flexible"}
              </p>
            </div>

            {/* RATING */}

            <div className="rounded-xl bg-white p-4 shadow-sm">
              <Star className="h-5 w-5 fill-amber text-amber" />

              <p className="mt-2 text-xs text-ink-light">
                Rating
              </p>

              <p className="mt-1 text-sm font-semibold text-ocean">
                {Number(pkg.rating || 0).toFixed(1)} / 5
              </p>
            </div>

            {/* REVIEWS */}

            <div className="rounded-xl bg-white p-4 shadow-sm">
              <Clock className="h-5 w-5 text-coral" />

              <p className="mt-2 text-xs text-ink-light">
                Reviews
              </p>

              <p className="mt-1 text-sm font-semibold text-ocean">
                {pkg.reviewsCount || reviews.length || 0}
              </p>
            </div>
          </div>

          {/* =================================================
              SHORT DESCRIPTION
          ================================================= */}

          {pkg.shortDescription && (
            <p className="mt-8 text-lg leading-8 text-ink">
              {pkg.shortDescription}
            </p>
          )}

          {/* =================================================
              OVERVIEW
          ================================================= */}

          <div className="mt-8">
            <h2 className="font-display text-2xl font-semibold text-ocean">
              About this package
            </h2>

            <p className="mt-3 leading-7 text-ink-light">
              {pkg.description || "No description available."}
            </p>
          </div>

          {/* =================================================
              DESTINATION INFORMATION
          ================================================= */}

          {(destinationLocation || destinationState) && (
            <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm">
              <h2 className="font-display text-2xl font-semibold text-ocean">
                Destination
              </h2>

              <div className="mt-4 space-y-2 text-sm text-ink-light">
                {destinationName && (
                  <p>
                    <span className="font-semibold text-ink">
                      Place:
                    </span>{" "}
                    {destinationName}
                  </p>
                )}

                {destinationLocation && (
                  <p>
                    <span className="font-semibold text-ink">
                      Location:
                    </span>{" "}
                    {destinationLocation}
                  </p>
                )}

                {destinationState && (
                  <p>
                    <span className="font-semibold text-ink">
                      State/Country:
                    </span>{" "}
                    {destinationState}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* =================================================
              HIGHLIGHTS
          ================================================= */}

          {highlights.length > 0 && (
            <div className="mt-10">
              <h2 className="font-display text-2xl font-semibold text-ocean">
                Trip highlights
              </h2>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {highlights.map((item, index) => (
                  <div
                    key={`${item}-${index}`}
                    className="flex items-start gap-3 rounded-xl bg-white p-4 shadow-sm"
                  >
                    <span className="mt-0.5 rounded-full bg-coral/10 p-1.5">
                      <Check className="h-4 w-4 text-coral" />
                    </span>

                    <span className="text-sm text-ink">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* =================================================
              ACTIVITIES
          ================================================= */}

          {activities.length > 0 && (
            <div className="mt-10">
              <h2 className="font-display text-2xl font-semibold text-ocean">
                Things to do
              </h2>

              <div className="mt-4 flex flex-wrap gap-2">
                {activities.map((activity, index) => (
                  <span
                    key={`${activity}-${index}`}
                    className="rounded-full border border-sand-dark bg-white px-4 py-2 text-sm text-ink"
                  >
                    {activity}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* =================================================
              ITINERARY
          ================================================= */}

          {itinerary.length > 0 && (
            <div className="mt-10">
              <h2 className="font-display text-2xl font-semibold text-ocean">
                Day-by-day itinerary
              </h2>

              <ol className="mt-6 space-y-6 border-l-2 border-sand-dark pl-7">
                {itinerary.map((day, index) => (
                  <li
                    key={`${day.title || "day"}-${index}`}
                    className="relative"
                  >
                    <span className="absolute -left-[39px] flex h-7 w-7 items-center justify-center rounded-full bg-coral font-mono text-xs font-semibold text-white">
                      {day.day || index + 1}
                    </span>

                    <div className="rounded-2xl bg-white p-5 shadow-sm">
                      <p className="font-semibold text-ocean">
                        {day.title || `Day ${index + 1}`}
                      </p>

                      <p className="mt-2 text-sm leading-6 text-ink-light">
                        {day.description || "Details coming soon."}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* =================================================
              INCLUSIONS / EXCLUSIONS
          ================================================= */}

          {(includes.length > 0 || excludes.length > 0) && (
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {/* INCLUDED */}

              {includes.length > 0 && (
                <div className="rounded-2xl bg-white p-6 shadow-sm">
                  <h2 className="font-display text-xl font-semibold text-ocean">
                    What's included
                  </h2>

                  <ul className="mt-4 space-y-3">
                    {includes.map((item, index) => (
                      <li
                        key={`${item}-${index}`}
                        className="flex items-start gap-3 text-sm text-ink-light"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />

                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* EXCLUDED */}

              {excludes.length > 0 && (
                <div className="rounded-2xl bg-white p-6 shadow-sm">
                  <h2 className="font-display text-xl font-semibold text-ocean">
                    What's not included
                  </h2>

                  <ul className="mt-4 space-y-3">
                    {excludes.map((item, index) => (
                      <li
                        key={`${item}-${index}`}
                        className="flex items-start gap-3 text-sm text-ink-light"
                      >
                        <X className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />

                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* =================================================
              REVIEWS
          ================================================= */}

          <div className="mt-10">
            <h2 className="font-display text-2xl font-semibold text-ocean">
              Traveller reviews
            </h2>

            <div className="mt-5 space-y-4">
              {reviews.length > 0 ? (
                reviews.map((review) => (
                  <div
                    key={review._id}
                    className="rounded-2xl bg-white p-5 shadow-sm"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="font-semibold text-ink">
                          {review.name ||
                            review.user?.name ||
                            "Traveller"}
                        </p>

                        {review.title && (
                          <p className="mt-1 text-sm font-medium text-ocean">
                            {review.title}
                          </p>
                        )}
                      </div>

                      <span className="flex shrink-0 items-center gap-1 rounded-full bg-amber/10 px-3 py-1 text-sm text-amber">
                        <Star className="h-3.5 w-3.5 fill-amber" />
                        {review.rating || 0}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-6 text-ink-light">
                      {review.review || review.comment || "No comment."}
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-sm text-ink-light">
                  No reviews yet — be the first to travel and tell us.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* =================================================
            BOOKING SIDEBAR
        ================================================= */}

        <aside className="h-fit rounded-ticket bg-white p-6 shadow-ticket lg:sticky lg:top-24">
          <p className="font-mono text-xs uppercase tracking-widest text-coral">
            Starting from
          </p>

          <div className="mt-1 flex items-end gap-2">
            <p className="font-display text-3xl font-semibold text-ocean">
              ₹{Number(pkg.price || 0).toLocaleString("en-IN")}
            </p>

            <span className="pb-1 text-sm text-ink-light">
              / person
            </span>
          </div>

          {/* ORIGINAL PRICE */}

          {pkg.originalPrice &&
            Number(pkg.originalPrice) > Number(pkg.price) && (
              <p className="mt-1 text-sm text-ink-light">
                <span className="line-through">
                  ₹
                  {Number(pkg.originalPrice).toLocaleString(
                    "en-IN"
                  )}
                </span>

                <span className="ml-2 font-semibold text-green-600">
                  Save ₹
                  {(
                    Number(pkg.originalPrice) -
                    Number(pkg.price)
                  ).toLocaleString("en-IN")}
                </span>
              </p>
            )}

          <hr className="my-5 border-sand-dark" />

          <ul className="space-y-3 text-sm text-ink-light">
            {/* DESTINATION */}

            <li className="flex justify-between gap-4">
              <span>Destination</span>

              <span className="text-right font-medium text-ink">
                {destinationName || "Not specified"}
              </span>
            </li>

            {/* LOCATION */}

            {destinationLocation && (
              <li className="flex justify-between gap-4">
                <span>Location</span>

                <span className="text-right font-medium text-ink">
                  {destinationLocation}
                </span>
              </li>
            )}

            {/* DURATION */}

            <li className="flex justify-between gap-4">
              <span>Duration</span>

              <span className="text-right font-medium text-ink">
                {pkg.duration || "Not specified"}
              </span>
            </li>

            {/* CATEGORY */}

            <li className="flex justify-between gap-4">
              <span>Category</span>

              <span className="font-medium capitalize text-ink">
                {pkg.category || "Standard"}
              </span>
            </li>

            {/* GROUP SIZE */}

            {pkg.groupSize && (
              <li className="flex justify-between gap-4">
                <span>Group size</span>

                <span className="font-medium text-ink">
                  {pkg.groupSize}
                </span>
              </li>
            )}

            {/* RATING */}

            <li className="flex justify-between gap-4">
              <span>Rating</span>

              <span className="flex items-center gap-1 font-medium text-ink">
                <Star className="h-4 w-4 fill-amber text-amber" />

                {Number(pkg.rating || 0).toFixed(1)}
              </span>
            </li>
          </ul>

          <Button
            onClick={handleBook}
            className="mt-6 w-full"
          >
            Book this package
          </Button>

          <p className="mt-3 text-center text-xs text-ink-light">
            Secure booking • No hidden charges
          </p>
        </aside>
      </section>
    </>
  );
}