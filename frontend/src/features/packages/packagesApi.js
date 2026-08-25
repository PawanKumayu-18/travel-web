import { apiSlice } from "../../api/apiSlice";

export const packagesApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getPackages: builder.query({
      query: (params) => ({
        url: "/packages",
        params,
      }),

      providesTags: (result) =>
        result?.packages
          ? [
              ...result.packages.map(({ _id }) => ({
                type: "Package",
                id: _id,
              })),
              { type: "Package", id: "LIST" },
            ]
          : [{ type: "Package", id: "LIST" }],
    }),

    getPackageById: builder.query({
      query: (id) => `/packages/${id}`,

      providesTags: (result, error, id) => [
        { type: "Package", id },
      ],
    }),

    getPopularPackages: builder.query({
      query: () => "/packages?sort=-bookings&limit=8",

      providesTags: [
        { type: "Package", id: "POPULAR" },
      ],
    }),

    searchPackages: builder.query({
      query: (q) => ({
        url: "/packages/search",
        params: { q },
      }),
    }),
  }),
});

export const {
  useGetPackagesQuery,
  useGetPackageByIdQuery,
  useGetPopularPackagesQuery,
  useLazySearchPackagesQuery,
} = packagesApi;