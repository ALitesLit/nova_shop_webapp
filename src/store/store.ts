import { configureStore } from "@reduxjs/toolkit";

import dataReducer from "./slices/dataSlice";


const store = configureStore({
    reducer: {
        data: dataReducer
    }
});


export type RootState = ReturnType<typeof store.getState>;
export type StoreType = typeof store;
export type DispatchType = typeof store.dispatch;

export default store;