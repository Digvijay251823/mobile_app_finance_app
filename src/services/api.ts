import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const FinanceApi = createApi({
    reducerPath: 'FinanceApi',
    baseQuery: fetchBaseQuery({
        baseUrl: 'http://13.126.185.77:8080/api/',
        prepareHeaders: (headers) => {
            headers.set('Content-Type', 'application/json');
            // headers.set('Authorization', `Bearer ${token}`);
            return headers;
        },
    }),
    endpoints: (builder) => ({
        getLevels: builder.query({ query: (userid: string) => `levels` }),
        getLevelDetails: builder.query({ query: (levelid: string) => `levels/id/${levelid}` }),
        getUsers: builder.query({ query: () => 'users' }),
    }),
});

export const {
    useGetLevelsQuery,
    useGetLevelDetailsQuery,
    useGetUsersQuery,
} = FinanceApi;
