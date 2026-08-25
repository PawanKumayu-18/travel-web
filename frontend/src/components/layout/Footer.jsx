import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-20 bg-ocean text-sand">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="flex items-center gap-2 font-display text-xl font-semibold text-white">
            <Compass className="h-6 w-6 text-amber" /> travelmatePass
          </div>
          <p className="mt-3 text-sm text-sand/70">
            Curated holiday packages and hand-picked destinations, booked in minutes.
          </p>
          <div className="mt-4 flex gap-3">
            <Instagram className="h-5 w-5 text-sand/70 hover:text-amber" />
            <Facebook className="h-5 w-5 text-sand/70 hover:text-amber" />
            <Twitter className="h-5 w-5 text-sand/70 hover:text-amber" />
          </div>
        </div>

        <div>
          <h4 className="font-mono text-xs uppercase tracking-widest text-amber">Explore</h4>
          <ul className="mt-4 space-y-2 text-sm text-sand/80">
            <li><Link to="/destinations">Destinations</Link></li>
            <li><Link to="/packages">Packages</Link></li>
            <li><Link to="/contact">Contact us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-mono text-xs uppercase tracking-widest text-amber">Account</h4>
          <ul className="mt-4 space-y-2 text-sm text-sand/80">
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/register">Create account</Link></li>
            <li><Link to="/profile/bookings">My bookings</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-mono text-xs uppercase tracking-widest text-amber">Company</h4>
          <ul className="mt-4 space-y-2 text-sm text-sand/80">
            <li>support@travelmate.travel</li>
            <li>+91 9685678883</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center font-mono text-xs text-sand/50">
        © {new Date().getFullYear()} TRAVELMATE. All rights reserved.
      </div>
    </footer>
  );
}
