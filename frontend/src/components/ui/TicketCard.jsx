import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Star, Clock, Heart } from 'lucide-react';
import LazyImage from '../common/LazyImage';

/**
 * TicketCard
 *
 * Used for both:
 * - Destinations
 * - Packages
 *
 * Extra props are optional, so existing cards won't break.
 */
export default function TicketCard({
  to,
  image,
  eyebrow,
  title,
  meta,
  price,
  code,

  // Extra destination/package information
  location,
  category,
  rating,
  duration,
  description,
  highlights = [],
  isPopular = false,
}) {
  return (
    <Link
      to={to}
      className="ticket-card group relative block overflow-hidden
                 focus-visible:ring-2 focus-visible:ring-coral"
    >
      {/* Popular badge */}
      {isPopular && (
        <span
          className="absolute right-3 top-3 z-20 rounded-full
                     bg-coral px-3 py-1 text-[10px] font-semibold
                     uppercase tracking-wider text-white shadow-md"
        >
          Popular
        </span>
      )}

      {/* Ticket notches */}
      <span
        className="ticket-card__notch ticket-card__notch--left"
        aria-hidden="true"
      />

      <span
        className="ticket-card__notch ticket-card__notch--right"
        aria-hidden="true"
      />

      {/* IMAGE */}
      <div className="relative overflow-hidden">
        <LazyImage
          src={image}
          alt={title || 'Travel destination'}
          className="h-48 w-full"
          imgClassName="transition-transform duration-500 group-hover:scale-105"
        />

        {/* Image overlay */}
        <div
          className="pointer-events-none absolute inset-0
                     bg-gradient-to-t from-black/60 via-transparent to-transparent"
        />

        {/* Category */}
        {category && (
          <span
            className="absolute bottom-3 left-3 rounded-full
                       bg-white/90 px-3 py-1 text-[10px]
                       font-semibold uppercase tracking-wider text-ocean"
          >
            {category}
          </span>
        )}

        {/* Rating */}
        {rating !== undefined && rating !== null && (
          <span
            className="absolute bottom-3 right-3 flex items-center
                       gap-1 rounded-full bg-black/60 px-2.5 py-1
                       text-xs font-semibold text-white backdrop-blur-sm"
          >
            <Star className="h-3.5 w-3.5 fill-amber text-amber" />
            {Number(rating).toFixed(1)}
          </span>
        )}
      </div>

      {/* MAIN CONTENT */}
      <div className="flex flex-1 flex-col gap-2 p-5">

        {/* Eyebrow */}
        {eyebrow && (
          <span
            className="font-mono text-[11px] uppercase
                       tracking-widest text-coral"
          >
            {eyebrow}
          </span>
        )}

        {/* Title */}
        <h3
          className="font-display text-lg font-semibold
                     text-ocean line-clamp-1"
        >
          {title}
        </h3>

        {/* Location */}
        {location && (
          <div className="flex items-center gap-1.5 text-sm text-ink-light">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-coral" />
            <span className="line-clamp-1">{location}</span>
          </div>
        )}

        {/* Old meta support */}
        {meta && !location && (
          <p className="text-sm text-ink-light line-clamp-1">
            {meta}
          </p>
        )}

        {/* Duration */}
        {duration && (
          <div className="flex items-center gap-1.5 text-xs text-ink-light">
            <Clock className="h-3.5 w-3.5 text-coral" />
            <span>{duration} days</span>
          </div>
        )}

        {/* Description */}
        {description && (
          <p className="mt-1 text-sm leading-relaxed text-ink-light line-clamp-2">
            {description}
          </p>
        )}

        {/* Highlights */}
        {Array.isArray(highlights) && highlights.length > 0 && (
          <div className="mt-1 flex flex-wrap gap-1.5">
            {highlights.slice(0, 3).map((item, index) => (
              <span
                key={`${item}-${index}`}
                className="rounded-full bg-sand px-2.5 py-1
                           text-[10px] text-ink-light"
              >
                {item}
              </span>
            ))}
          </div>
        )}

        {/* Price */}
        {price && (
          <p className="mt-auto pt-3 font-semibold text-ink">
            {price}

            <span className="ml-1 text-xs font-normal text-ink-light">
              onwards
            </span>
          </p>
        )}
      </div>

      {/* Ticket stub */}
      <div className="ticket-card__stub flex items-center justify-center gap-1">
        {code || 'BOARD'}
      </div>
    </Link>
  );
}