import {createApi, fetchBaseQuery} from "@reduxjs/toolkit/query/react";

export const urlApi = createApi({
    reducerPath: "createShortApi",
    baseQuery: fetchBaseQuery({
        baseUrl: "https://node-js-2qfe.onrender.com"
    }),
    endpoints: (builder) => ({
        createShortUrl: builder.mutation({
        query: (data)=>({
            url: "/api/createShortUrl",
            method: "POST",
            body: data,
            headers: {
            "Content-Type": "application/json",
            },
        }),
        }),
        createShortCode: builder.mutation({
           query: (data)=>({
            url: "/api/redirectUrl",
            method: "Get"
           }) 
        })
    })
})

export const {useCreateShortUrlMutation, useCreateShortCodeMutation} = urlApi