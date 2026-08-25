import { apiSlice } from '../../api/apiSlice';

export const profileApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getProfile: builder.query({
      query: () => '/profile',
      providesTags: ['Profile'],
    }),
    updateProfile: builder.mutation({
      query: (payload) => ({ url: '/profile', method: 'PUT', body: payload }),
      invalidatesTags: ['Profile'],
    }),
    changePassword: builder.mutation({
      query: (payload) => ({ url: '/profile/change-password', method: 'PUT', body: payload }),
    }),
  }),
});

export const { useGetProfileQuery, useUpdateProfileMutation, useChangePasswordMutation } = profileApi;
