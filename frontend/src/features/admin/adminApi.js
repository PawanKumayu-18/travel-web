import { apiSlice } from '../../api/apiSlice';

export const adminApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getDashboardStats: builder.query({
      query: () => '/admin/stats',
      providesTags: ['AdminStats'],
    }),
    getAllBookingsAdmin: builder.query({
      query: (params) => ({ url: '/admin/bookings', params }),
      providesTags: [{ type: 'Booking', id: 'LIST' }],
    }),
    getAllUsersAdmin: builder.query({
      query: (params) => ({ url: '/admin/users', params }),
    }),
    createDestinationAdmin: builder.mutation({
      query: (payload) => ({ url: '/admin/destinations', method: 'POST', body: payload }),
      invalidatesTags: [{ type: 'Destination', id: 'LIST' }],
    }),
    updateDestinationAdmin: builder.mutation({
      query: ({ id, ...body }) => ({ url: `/admin/destinations/${id}`, method: 'PUT', body }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Destination', id }],
    }),
    deleteDestinationAdmin: builder.mutation({
      query: (id) => ({ url: `/admin/destinations/${id}`, method: 'DELETE' }),
      invalidatesTags: [{ type: 'Destination', id: 'LIST' }],
    }),
    createPackageAdmin: builder.mutation({
      query: (payload) => ({ url: '/admin/packages', method: 'POST', body: payload }),
      invalidatesTags: [{ type: 'Package', id: 'LIST' }],
    }),
    updatePackageAdmin: builder.mutation({
      query: ({ id, ...body }) => ({ url: `/admin/packages/${id}`, method: 'PUT', body }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Package', id }],
    }),
    deletePackageAdmin: builder.mutation({
      query: (id) => ({ url: `/admin/packages/${id}`, method: 'DELETE' }),
      invalidatesTags: [{ type: 'Package', id: 'LIST' }],
    }),
  }),
});

export const {
  useGetDashboardStatsQuery,
  useGetAllBookingsAdminQuery,
  useGetAllUsersAdminQuery,
  useCreateDestinationAdminMutation,
  useUpdateDestinationAdminMutation,
  useDeleteDestinationAdminMutation,
  useCreatePackageAdminMutation,
  useUpdatePackageAdminMutation,
  useDeletePackageAdminMutation,
} = adminApi;
