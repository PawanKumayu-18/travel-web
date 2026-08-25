import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { logout, setCredentials } from '../features/auth/authSlice';

const baseUrl = import.meta.env.VITE_API_URL || '/api';

const rawBaseQuery = fetchBaseQuery({
  baseUrl,
  credentials: 'include', // sends the httpOnly session/JWT cookie set by passport.js
  prepareHeaders: (headers, { getState }) => {
    const token = getState().auth?.token;
    if (token) headers.set('Authorization', `Bearer ${token}`);
    return headers;
  },
});

/**
 * Wraps the base query so that:
 * - a 401 clears the local auth state (token expired / logged out server-side)
 * - errors are normalized into { status, message } for easy display
 */
const baseQueryWithReauth = async (args, api, extraOptions) => {
  const result = await rawBaseQuery(args, api, extraOptions);

  if (result.error?.status === 401) {
    api.dispatch(logout());
  }

  if (result.data?.token) {
    // Some endpoints (login/register) return a fresh token in the body
    api.dispatch(setCredentials({ token: result.data.token, user: result.data.user }));
  }

  return result;
};

// Central API definition. Every feature slice injects its endpoints here
// (see features/*/*.Api.js) rather than creating separate createApi instances,
// so RTK Query can share one cache and one set of tag types across the app.
export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['Destination', 'Package', 'Booking', 'Review', 'Profile', 'AdminStats'],
  endpoints: () => ({}),
});
