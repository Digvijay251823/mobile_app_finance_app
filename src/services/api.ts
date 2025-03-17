import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const FinanceApi = createApi({
    reducerPath: 'FinanceApi',
    baseQuery: fetchBaseQuery({
        baseUrl: 'http://46.202.162.7:8080/api/',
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
        // ... more queries/mutations here
    }),
});

export const {
    useGetLevelsQuery,
    useGetLevelDetailsQuery,
    useGetUsersQuery,
} = FinanceApi;
