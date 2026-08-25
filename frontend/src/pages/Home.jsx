import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, ShieldCheck, Wallet } from "lucide-react";

import { useGetFeaturedDestinationsQuery } from "../features/destinations/destinationsApi";
import { useGetPopularPackagesQuery } from "../features/packages/packagesApi";

import TicketCard from "../components/ui/TicketCard";
import { CardSkeletonGrid } from "../components/common/Loader";

export default function Home() {
  const {
    data: destinationsResponse,
    isLoading: loadingDest,
    isError: destinationsError,
  } = useGetFeaturedDestinationsQuery();

  const {
    data: packagesResponse,
    isLoading: loadingPkg,
    isError: packagesError,
  } = useGetPopularPackagesQuery();

  // API response se actual arrays nikalo
  const destinations = destinationsResponse?.destinations || [];
  const packages = packagesResponse?.packages || [];

  return (
    <>
      {/* HERO — the thesis: a boarding pass being "issued" for the reader's next trip */}
      <section className="relative overflow-hidden bg-ocean px-5 py-20 text-sand lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-amber">
              Boarding Pass Issued
            </span>

            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight sm:text-5xl">
              Your next trip,
              <br />
              already packed.
            </h1>

            <p className="mt-5 max-w-md text-sand/80">
              Handpicked destinations, transparent pricing, and holiday
              packages you can book in minutes — not weeks of tab-hopping.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/packages"
                className="inline-flex items-center gap-2 rounded-full bg-coral px-6 py-3 font-semibold text-white hover:bg-coral-dark"
              >
                Browse packages
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                to="/destinations"
                className="inline-flex items-center gap-2 rounded-full border border-sand/40 px-6 py-3 font-semibold hover:bg-white/10"
              >
                Explore destinations
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="ticket-card mx-auto w-full max-w-sm text-ink"
          >
            <span
              className="ticket-card__notch ticket-card__notch--left"
              aria-hidden="true"
            />

            <span
              className="ticket-card__notch ticket-card__notch--right"
              aria-hidden="true"
            />

            <div className="p-6">
              <p className="font-mono text-[11px] uppercase tracking-widest text-coral">
                Destination
              </p>

              <p className="mt-1 font-display text-2xl font-semibold text-ocean">
                Bali, Indonesia
              </p>

              <div className="mt-4 flex justify-between text-sm text-ink-light">
                <span>Departs</span>
                <span>Returns</span>
              </div>

              <div className="flex justify-between font-mono text-sm">
                <span>12 SEP</span>
                <span>19 SEP</span>
              </div>

              <hr className="perforated-divider" />

              <div className="flex justify-between text-sm">
                <span className="text-ink-light">Travellers</span>
                <span className="font-semibold">2 Adults</span>
              </div>
            </div>

            <div className="ticket-card__stub">WNDR-2201</div>
          </motion.div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-5 py-10 sm:grid-cols-3 lg:px-8">
        {[
          {
            icon: ShieldCheck,
            title: "Secure payments",
            text: "Encrypted checkout on every booking.",
          },
          {
            icon: Wallet,
            title: "Best price promise",
            text: "Transparent pricing, zero hidden fees.",
          },
          {
            icon: MapPin,
            title: "150+ destinations",
            text: "Curated and vetted by local experts.",
          },
        ].map(({ icon: Icon, title, text }) => (
          <div
            key={title}
            className="flex gap-4 rounded-2xl bg-white p-5 shadow-sm"
          >
            <Icon className="h-8 w-8 shrink-0 text-coral" />

            <div>
              <p className="font-semibold text-ocean">{title}</p>
              <p className="text-sm text-ink-light">{text}</p>
            </div>
          </div>
        ))}
      </section>

      {/* FEATURED DESTINATIONS */}
      <section className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="font-display text-2xl font-semibold text-ocean sm:text-3xl">
            Featured destinations
          </h2>

          <Link
            to="/destinations"
            className="text-sm font-medium text-coral hover:underline"
          >
            View all
          </Link>
        </div>

        {loadingDest ? (
          <CardSkeletonGrid count={3} />
        ) : destinationsError ? (
          <p className="rounded-xl bg-red-50 p-4 text-sm text-red-600">
            Failed to load destinations.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {destinations.map((d) => (
              <TicketCard
                key={d._id}
                to={`/destinations/${d._id}`}
                image={d.image}
                eyebrow={d.country}
                title={d.name}
                meta={d.tagline}
                code={d.code || d._id?.slice(-6).toUpperCase()}
              />
            ))}
          </div>
        )}
      </section>

      {/* POPULAR PACKAGES */}
      <section className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="font-display text-2xl font-semibold text-ocean sm:text-3xl">
            Popular packages
          </h2>

          <Link
            to="/packages"
            className="text-sm font-medium text-coral hover:underline"
          >
            View all
          </Link>
        </div>

        {loadingPkg ? (
          <CardSkeletonGrid count={3} />
        ) : packagesError ? (
          <p className="rounded-xl bg-red-50 p-4 text-sm text-red-600">
            Failed to load packages.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {packages.map((p) => (
              <TicketCard
                key={p._id}
                to={`/packages/${p._id}`}
                image={p.image}
                eyebrow={`${p.duration} days`}
                title={p.title}
                meta={p.destination?.name}
                price={`₹${p.price?.toLocaleString("en-IN")}`}
                code={p.code || p._id?.slice(-6).toUpperCase()}
              />
            ))}
          </div>
        )}
      </section>
    </>
  );
}