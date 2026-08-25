import { apiSlice } from "../../api/apiSlice";

export const destinationsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getDestinations: builder.query({
      query: (params) => ({
        url: "/destinations",
        params,
      }),

      providesTags: (result) =>
        result?.destinations
          ? [
              ...result.destinations.map(({ _id }) => ({
                type: "Destination",
                id: _id,
              })),
              { type: "Destination", id: "LIST" },
            ]
          : [{ type: "Destination", id: "LIST" }],
    }),

    getDestinationById: builder.query({
      query: (id) => `/destinations/${id}`,

      providesTags: (result, error, id) => [
        { type: "Destination", id },
      ],
    }),

    getFeaturedDestinations: builder.query({
      query: () => "/destinations?featured=true&limit=6",

      providesTags: [
        { type: "Destination", id: "FEATURED" },
      ],
    }),
  }),
});

export const {
  useGetDestinationsQuery,
  useGetDestinationByIdQuery,
  useGetFeaturedDestinationsQuery,
} = destinationsApi;