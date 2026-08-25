import React from 'react';

export default class ErrorBoundary extends React.Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    // In production, send this to an error-tracking service (e.g. Sentry)
    console.error('Render error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 px-6 text-center">
          <h2 className="font-display text-2xl text-ocean">Something went off course.</h2>
          <p className="text-ink-light">
            The page hit a snag. Try refreshing — if it keeps happening, let us know.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="rounded-full bg-coral px-6 py-2.5 font-semibold text-white"
          >
            Refresh page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
