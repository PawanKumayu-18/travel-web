import React, { useState } from "react";

import { useGetPackagesQuery } from "../features/packages/packagesApi";

import TicketCard from "../components/ui/TicketCard";

import { CardSkeletonGrid } from "../components/common/Loader";

const sortOptions = [
  { value: "", label: "Recommended" },
  { value: "price", label: "Price: Low to High" },
  { value: "-price", label: "Price: High to Low" },
  { value: "-bookings", label: "Most popular" },
];

export default function Packages() {
  const [sort, setSort] = useState("");

  const {
    data: packagesResponse,
    isLoading,
    isError,
  } = useGetPackagesQuery({ sort });

  // API response se actual packages array
  const packages = packagesResponse?.packages || [];

  return (
    <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-coral">
            Book now
          </span>

          <h1 className="mt-1 font-display text-3xl font-semibold text-ocean">
            Holiday packages
          </h1>
        </div>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="rounded-full border border-sand-dark bg-white px-4 py-2.5 text-sm outline-none focus:border-coral"
        >
          {sortOptions.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>

      {isLoading && <CardSkeletonGrid count={9} />}

      {isError && (
        <p className="text-red-500">
          Couldn&apos;t load packages. Please try again.
        </p>
      )}

      {!isLoading && !isError && packages.length === 0 && (
        <p className="text-ink-light">No packages found.</p>
      )}

      {!isLoading && !isError && packages.length > 0 && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {packages.map((p) => (
            <TicketCard
              key={p._id}
              to={`/packages/${p._id}`}
              image={p.image}
              eyebrow={`${p.duration} days`}
              title={p.title}
              meta={p.destination?.name}
              location={p.destination?.location || p.destination?.name}
              category={p.category}
              rating={p.rating}
              duration={p.duration}
              description={p.description}
              highlights={p.highlights}
              price={`₹${p.price?.toLocaleString('en-IN')}`}
              isPopular={p.isPopular}
              code={p.code || p._id.slice(-6).toUpperCase()}
            />
          ))}
        </div>
      )}
    </section>
  );
}