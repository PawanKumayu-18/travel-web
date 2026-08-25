import { apiSlice } from "../../api/apiSlice";

export const contactApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    sendContactMessage: builder.mutation({
      query: (payload) => ({
        url: "/contact",
        method: "POST",
        body: payload,
      }),
    }),
  }),
});

export const {
  useSendContactMessageMutation,
} = contactApi;