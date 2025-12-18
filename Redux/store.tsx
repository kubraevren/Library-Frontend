import { configureStore } from "@reduxjs/toolkit";
import IsAuthReducer from "../Slices/IsAuthSlice";
import BookReducer from "../Slices/BookSlice";

export const store = configureStore({
    reducer: {
        IsAuth: IsAuthReducer,
        Book: BookReducer,

    }
})


export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;


