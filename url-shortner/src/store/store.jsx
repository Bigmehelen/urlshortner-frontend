import {configureStore} from '@reduxjs/toolkit'
import {authApi} from '../api/AuthApi.jsx';
import {urlApi} from '../api/urlApi.jsx'

export const store  = configureStore({
    reducer:{
        [authApi.reducerPath]: authApi.reducer,
        [urlApi.reducerPath]: urlApi.reducer
    },
    middleware:(getDefaultMiddleware)=>(
        getDefaultMiddleware().concat(authApi.middleware, urlApi.middleware)
    )
})

