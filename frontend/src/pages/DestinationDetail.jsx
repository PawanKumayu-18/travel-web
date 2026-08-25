import React from "react";
import { useParams, Link } from "react-router-dom";
import {
  MapPin,
  Star,
  CalendarDays,
  Wallet,
  Heart,
  Compass,
  Sparkles,
  Clock,
} from "lucide-react";

import {
  useGetDestinationByIdQuery,
} from "../features/destinations/destinationsApi";

import {
  useGetPackagesQuery,
} from "../features/packages/packagesApi";

import {
  PageLoader,
  CardSkeletonGrid,
} from "../components/common/Loader";

import TicketCard from "../components/ui/TicketCard";
import LazyImage from "../components/common/LazyImage";

export default function DestinationDetail() {
  const { id } = useParams();

  // ================= DESTINATION =================

  const {
    data: destinationResponse,
    isLoading,
    isError,
  } = useGetDestinationByIdQuery(id, {
    skip: !id,
  });

  // API response:
  // { success: true, destination: {...} }

  const destination = destinationResponse?.destination;

  // ================= PACKAGES =================

  const {
    data: packagesResponse,
    isLoading: loadingPkgs,
  } = useGetPackagesQuery(
    {
      destination: id,
    },
    {
      skip: !id,
    }
  );

  const packages = packagesResponse?.packages || [];

  // ================= LOADING =================

  if (isLoading) {
    return <PageLoader />;
  }

  // ================= ERROR =================

  if (isError || !destination) {
    return (
      <section className="mx-auto max-w-4xl px-5 py-16 text-center lg:px-8">
        <h1 className="font-display text-2xl font-semibold text-ocean">
          Destination not found
        </h1>

        <p className="mt-2 text-ink-light">
          This destination could not be loaded.
        </p>

        <Link
          to="/destinations"
          className="mt-6 inline-flex rounded-full bg-coral px-5 py-2.5 text-sm font-semibold text-white"
        >
          Back to destinations
        </Link>
      </section>
    );
  }

  return (
    <>
      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="relative h-[24rem] w-full overflow-hidden sm:h-[30rem]">
        <LazyImage
          src={destination.image}
          alt={destination.name || "Destination"}
          className="h-full w-full"
          imgClassName="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-ocean via-ocean/30 to-transparent" />

        <div className="absolute bottom-0 left-0 right-0">
          <div className="mx-auto max-w-7xl px-5 pb-8 lg:px-8">
            <div className="flex flex-wrap items-center gap-3">
              {destination.category && (
                <span className="rounded-full bg-coral px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                  {destination.category}
                </span>
              )}

              {destination.isPopular && (
                <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ocean">
                  Popular
                </span>
              )}
            </div>

            <div className="mt-3 flex items-center gap-2 text-sm text-amber">
              <MapPin className="h-4 w-4" />

              <span>
                {destination.location || destination.name}
                {destination.state
                  ? `, ${destination.state}`
                  : ""}
              </span>
            </div>

            <h1 className="mt-1 font-display text-4xl font-semibold text-white sm:text-5xl">
              {destination.name}
            </h1>

            {destination.tagline && (
              <p className="mt-2 max-w-2xl text-sm text-white/80 sm:text-base">
                {destination.tagline}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* =====================================================
          QUICK INFO
      ===================================================== */}

      <section className="mx-auto max-w-7xl px-5 py-8 lg:px-8">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {/* Rating */}

          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <Star className="h-5 w-5 fill-amber text-amber" />

            <p className="mt-3 text-xs text-ink-light">
              Rating
            </p>

            <p className="mt-1 font-semibold text-ocean">
              {destination.rating
                ? Number(destination.rating).toFixed(1)
                : "4.5"}
              /5
            </p>
          </div>

          {/* Starting price */}

          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <Wallet className="h-5 w-5 text-coral" />

            <p className="mt-3 text-xs text-ink-light">
              Starting from
            </p>

            <p className="mt-1 font-semibold text-ocean">
              {destination.startPrice
                ? `₹${Number(
                    destination.startPrice
                  ).toLocaleString("en-IN")}`
                : "Contact us"}
            </p>
          </div>

          {/* Category */}

          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <Compass className="h-5 w-5 text-coral" />

            <p className="mt-3 text-xs text-ink-light">
              Experience
            </p>

            <p className="mt-1 font-semibold capitalize text-ocean">
              {destination.category || "Travel"}
            </p>
          </div>

          {/* Packages */}

          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <CalendarDays className="h-5 w-5 text-coral" />

            <p className="mt-3 text-xs text-ink-light">
              Packages
            </p>

            <p className="mt-1 font-semibold text-ocean">
              {packages.length ||
                destination.packages ||
                0}
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}

      <section className="mx-auto grid max-w-7xl gap-10 px-5 pb-12 lg:grid-cols-3 lg:px-8">
        {/* ================= LEFT ================= */}

        <div className="lg:col-span-2">
          {/* ABOUT */}

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-coral" />

              <h2 className="font-display text-2xl font-semibold text-ocean">
                About {destination.name}
              </h2>
            </div>

            <p className="mt-4 leading-7 text-ink-light">
              {destination.description ||
                `${destination.name} is a beautiful destination offering memorable travel experiences.`}
            </p>
          </div>

          {/* BEAUTY */}

          {destination.beauty && (
            <div className="mt-6 rounded-2xl bg-white p-6 shadow-sm">
              <h2 className="font-display text-xl font-semibold text-ocean">
                Why is {destination.name} special?
              </h2>

              <p className="mt-3 leading-7 text-ink-light">
                {destination.beauty}
              </p>
            </div>
          )}

          {/* IMPORTANCE */}

          {destination.importance && (
            <div className="mt-6 rounded-2xl bg-white p-6 shadow-sm">
              <h2 className="font-display text-xl font-semibold text-ocean">
                Importance of this destination
              </h2>

              <p className="mt-3 leading-7 text-ink-light">
                {destination.importance}
              </p>
            </div>
          )}

          {/* HIGHLIGHTS */}

          {Array.isArray(destination.highlights) &&
            destination.highlights.length > 0 && (
              <div className="mt-6 rounded-2xl bg-white p-6 shadow-sm">
                <h2 className="font-display text-xl font-semibold text-ocean">
                  Highlights
                </h2>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {destination.highlights.map(
                    (item, index) => (
                      <div
                        key={`${item}-${index}`}
                        className="flex items-center gap-3 rounded-xl bg-sand p-3"
                      >
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-coral text-xs font-bold text-white">
                          ✓
                        </span>

                        <span className="text-sm text-ink">
                          {item}
                        </span>
                      </div>
                    )
                  )}
                </div>
              </div>
            )}

          {/* ACTIVITIES */}

          {Array.isArray(destination.activities) &&
            destination.activities.length > 0 && (
              <div className="mt-6 rounded-2xl bg-white p-6 shadow-sm">
                <h2 className="font-display text-xl font-semibold text-ocean">
                  Things to do
                </h2>

                <div className="mt-4 flex flex-wrap gap-2">
                  {destination.activities.map(
                    (activity, index) => (
                      <span
                        key={`${activity}-${index}`}
                        className="rounded-full border border-sand-dark px-4 py-2 text-sm text-ink-light"
                      >
                        {activity}
                      </span>
                    )
                  )}
                </div>
              </div>
            )}

          {/* BEST TIME */}

          {destination.bestTime && (
            <div className="mt-6 rounded-2xl bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-coral" />

                <div>
                  <p className="text-xs text-ink-light">
                    Best time to visit
                  </p>

                  <p className="font-semibold text-ocean">
                    {destination.bestTime}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* ================= PACKAGES ================= */}

          <div className="mt-10">
            <div className="mb-6">
              <span className="font-mono text-xs uppercase tracking-widest text-coral">
                Travel packages
              </span>

              <h2 className="mt-1 font-display text-2xl font-semibold text-ocean">
                Packages for {destination.name}
              </h2>
            </div>

            {loadingPkgs ? (
              <CardSkeletonGrid count={3} />
            ) : packages.length ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {packages.map((p) => (
                  <TicketCard
                    key={p._id}
                    to={`/packages/${p._id}`}
                    image={p.image}
                    eyebrow={`${p.duration || 0} days`}
                    title={p.title}
                    meta={
                      p.destination?.name ||
                      destination.name
                    }
                    location={
                      p.destination?.location ||
                      destination.location
                    }
                    category={p.category}
                    rating={p.rating}
                    duration={p.duration}
                    description={p.description}
                    highlights={p.highlights}
                    price={
                      p.price
                        ? `₹${Number(
                            p.price
                          ).toLocaleString("en-IN")}`
                        : undefined
                    }
                    isPopular={p.isPopular}
                    code={
                      p.code ||
                      p._id?.slice(-6).toUpperCase()
                    }
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
                <p className="text-ink-light">
                  No packages listed for this destination yet.
                </p>

                <Link
                  to="/packages"
                  className="mt-4 inline-flex rounded-full bg-coral px-5 py-2.5 text-sm font-semibold text-white"
                >
                  Browse all packages
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* ================= RIGHT SIDEBAR ================= */}

        <aside className="h-fit lg:sticky lg:top-24">
          <div className="rounded-ticket bg-white p-6 shadow-ticket">
            <div className="flex items-center justify-between">
              <p className="font-mono text-xs uppercase tracking-widest text-coral">
                Plan your trip
              </p>

              <Heart className="h-5 w-5 text-coral" />
            </div>

            <h3 className="mt-3 font-display text-2xl font-semibold text-ocean">
              {destination.name}
            </h3>

            <div className="mt-4 space-y-3 text-sm">
              {destination.location && (
                <div className="flex gap-3">
                  <MapPin className="h-4 w-4 shrink-0 text-coral" />

                  <span className="text-ink-light">
                    {destination.location}
                    {destination.state
                      ? `, ${destination.state}`
                      : ""}
                  </span>
                </div>
              )}

              {destination.bestTime && (
                <div className="flex gap-3">
                  <Clock className="h-4 w-4 shrink-0 text-coral" />

                  <span className="text-ink-light">
                    Best time: {destination.bestTime}
                  </span>
                </div>
              )}

              {destination.startPrice && (
                <div className="flex gap-3">
                  <Wallet className="h-4 w-4 shrink-0 text-coral" />

                  <span className="text-ink-light">
                    From ₹
                    {Number(
                      destination.startPrice
                    ).toLocaleString("en-IN")}
                  </span>
                </div>
              )}
            </div>

            <hr className="perforated-divider my-6" />

            <Link
              to="/packages"
              className="flex w-full items-center justify-center rounded-full bg-coral px-5 py-3 font-semibold text-white transition hover:bg-coral-dark"
            >
              View travel packages
            </Link>
          </div>
        </aside>
      </section>
    </>
  );
}