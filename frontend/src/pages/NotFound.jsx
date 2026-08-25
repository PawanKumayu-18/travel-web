import React from 'react';
import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-5 text-center">
      <Compass className="h-14 w-14 text-coral" />
      <h1 className="mt-4 font-display text-4xl font-semibold text-ocean">Off the map</h1>
      <p className="mt-2 text-ink-light">This page doesn&apos;t exist — let&apos;s get you back on route.</p>
      <Link to="/" className="mt-6 rounded-full bg-coral px-6 py-3 font-semibold text-white hover:bg-coral-dark">
        Back to home
      </Link>
    </section>
  );
}
