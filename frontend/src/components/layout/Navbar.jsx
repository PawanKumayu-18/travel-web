import React from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Menu, X, User, LogOut, Compass } from 'lucide-react';
import { selectIsAuthenticated, selectCurrentUser, logout } from '../../features/auth/authSlice';
import { toggleMobileNav, closeMobileNav } from '../../features/uiSlice';
import { useLogoutServerMutation } from '../../features/auth/authApi';

const links = [
  { to: '/destinations', label: 'Destinations' },
  { to: '/packages', label: 'Packages' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const user = useSelector(selectCurrentUser);
  const mobileNavOpen = useSelector((s) => s.ui.mobileNavOpen);
  const [logoutServer] = useLogoutServerMutation();

  const handleLogout = async () => {
    try {
      await logoutServer().unwrap();
    } catch {
      // even if the server call fails, clear local session
    }
    dispatch(logout());
    dispatch(closeMobileNav());
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-sand-dark/60 bg-sand/90 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <Link to="/" className="flex items-center gap-2 font-display text-xl font-semibold text-ocean">
          <Compass className="h-6 w-6 text-coral" aria-hidden="true" />
          TravelMate
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive ? 'text-coral' : 'text-ink hover:text-coral'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          {isAuthenticated ? (
            <>
              <Link
                to="/profile"
                className="flex items-center gap-1.5 text-sm font-medium text-ink hover:text-coral"
              >
                <User className="h-4 w-4" /> {user?.name?.split(' ')[0] || 'Profile'}
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 rounded-full border border-ocean px-4 py-2 text-sm font-medium text-ocean hover:bg-ocean hover:text-white"
              >
                <LogOut className="h-4 w-4" /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm font-medium text-ink hover:text-coral">
                Login
              </Link>
              <Link
                to="/register"
                className="rounded-full bg-coral px-5 py-2 text-sm font-semibold text-white hover:bg-coral-dark"
              >
                Sign up
              </Link>
            </>
          )}
        </div>

        <button
          className="md:hidden"
          aria-label="Toggle menu"
          onClick={() => dispatch(toggleMobileNav())}
        >
          {mobileNavOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {mobileNavOpen && (
        <div className="border-t border-sand-dark/60 bg-sand px-5 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} onClick={() => dispatch(closeMobileNav())} className="text-ink">
                {l.label}
              </NavLink>
            ))}
            <hr className="perforated-divider" />
            {isAuthenticated ? (
              <>
                <Link to="/profile" onClick={() => dispatch(closeMobileNav())} className="text-ink">
                  Profile
                </Link>
                <button onClick={handleLogout} className="text-left text-coral">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => dispatch(closeMobileNav())} className="text-ink">
                  Login
                </Link>
                <Link to="/register" onClick={() => dispatch(closeMobileNav())} className="text-coral">
                  Sign up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
