import { apiSlice } from "../../api/apiSlice";

export const paymentApi =
  apiSlice.injectEndpoints({
    endpoints: (builder) => ({

      createPaymentOrder: builder.mutation({
        query: (bookingId) => ({
          url: "/payment/create-order",
          method: "POST",
          body: {
            bookingId,
          },
        }),
      }),

      verifyPayment: builder.mutation({
        query: (payload) => ({
          url: "/payment/verify",
          method: "POST",
          body: payload,
        }),
      }),
    }),
  });

export const {
  useCreatePaymentOrderMutation,
  useVerifyPaymentMutation,
} = paymentApi;