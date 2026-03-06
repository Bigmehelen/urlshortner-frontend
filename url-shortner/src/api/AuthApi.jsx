import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const authApi = createApi({
  reducerPath: "authorizationApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://node-js-2qfe.onrender.com"
  }),

  endpoints: (builder) => ({
    registerUser: builder.mutation({
      query: (data) => ({
        url: "/api/register",
        method: "POST",
        body: data
      }),
    }),

    loginUser: builder.mutation({
      query: (data) => ({
        url: "/api/login",
        method: "POST",
        body: data
      }),
    }),
  })
});

export const { useRegisterUserMutation, useLoginUserMutation } = authApi;