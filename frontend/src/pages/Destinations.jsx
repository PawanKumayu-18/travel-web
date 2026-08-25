import React, { useState, useMemo } from "react";

import { Search } from "lucide-react";

import {
  useGetDestinationsQuery,
} from "../features/destinations/destinationsApi";

import TicketCard from "../components/ui/TicketCard";

import { CardSkeletonGrid } from "../components/common/Loader";

export default function Destinations() {
  const [query, setQuery] = useState("");

  const {
    data: destinationsResponse,
    isLoading,
    isError,
  } = useGetDestinationsQuery();

  // API response se actual destinations array
  const destinations = destinationsResponse?.destinations || [];

  const filtered = useMemo(() => {
    if (!query.trim()) {
      return destinations;
    }

    const q = query.toLowerCase();

    return destinations.filter(
      (d) =>
        d.name?.toLowerCase().includes(q) ||
        d.country?.toLowerCase().includes(q)
    );
  }, [destinations, query]);

  return (
    <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-coral">
            Explore
          </span>

          <h1 className="mt-1 font-display text-3xl font-semibold text-ocean">
            All destinations
          </h1>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-light" />

          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by city or country"
            className="w-full rounded-full border border-sand-dark bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-coral"
          />
        </div>
      </div>

      {isLoading && <CardSkeletonGrid count={9} />}

      {isError && (
        <p className="text-red-500">
          Couldn&apos;t load destinations. Please try again.
        </p>
      )}

      {!isLoading && !isError && filtered.length === 0 && (
        <p className="text-ink-light">
          No destinations match &ldquo;{query}&rdquo;.
        </p>
      )}

      {!isLoading && !isError && filtered.length > 0 && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((d) => (
            <TicketCard
              key={d._id}
              to={`/destinations/${d._id}`}
              image={d.image}
              eyebrow={d.state || d.country}
              title={d.name}
              meta={d.description}
              location={d.location}
              category={d.category}
              rating={d.rating}
              description={d.description}
              highlights={d.highlights}
              isPopular={d.isPopular}
              code={d.code || d._id.slice(-6).toUpperCase()}
            />
          ))}
        </div>
      )}
    </section>
  );
}