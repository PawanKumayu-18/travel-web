import { apiSlice } from "../../api/apiSlice";

export const bookingsApi =
  apiSlice.injectEndpoints({
    endpoints: (builder) => ({

      // CREATE
      createBooking: builder.mutation({
        query: (payload) => ({
          url: "/booking",
          method: "POST",
          body: payload,
        }),

        invalidatesTags: [
          { type: "Booking", id: "LIST" },
        ],
      }),

      // MY BOOKINGS
      getMyBookings: builder.query({
        query: () => "/booking/my-bookings",

        providesTags: (result) =>
          result?.bookings
            ? [
                ...result.bookings.map(
                  ({ _id }) => ({
                    type: "Booking",
                    id: _id,
                  })
                ),
                {
                  type: "Booking",
                  id: "LIST",
                },
              ]
            : [
                {
                  type: "Booking",
                  id: "LIST",
                },
              ],
      }),

      // SINGLE BOOKING
      getBookingById: builder.query({
        query: (id) => `/booking/${id}`,

        providesTags: (
          result,
          error,
          id
        ) => [
          {
            type: "Booking",
            id,
          },
        ],
      }),

      // CANCEL
      cancelBooking: builder.mutation({
        query: (id) => ({
          url: `/booking/${id}/cancel`,
          method: "PATCH",
        }),

        invalidatesTags: (
          result,
          error,
          id
        ) => [
          {
            type: "Booking",
            id,
          },
          {
            type: "Booking",
            id: "LIST",
          },
        ],
      }),
    }),
  });

export const {
  useCreateBookingMutation,
  useGetMyBookingsQuery,
  useGetBookingByIdQuery,
  useCancelBookingMutation,
} = bookingsApi;