import { apiSlice } from '../../api/apiSlice';

export const reviewsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getReviewsForPackage: builder.query({
      query: (packageId) => `/packages/${packageId}/reviews`,
      providesTags: (result, error, packageId) => [{ type: 'Review', id: packageId }],
    }),
    addReview: builder.mutation({
      query: ({ packageId, ...body }) => ({
        url: `/packages/${packageId}/reviews`,
        method: 'POST',
        body,
      }),
      invalidatesTags: (result, error, { packageId }) => [{ type: 'Review', id: packageId }],
    }),
  }),
});

export const { useGetReviewsForPackageQuery, useAddReviewMutation } = reviewsApi;
