import { configureStore } from "@reduxjs/toolkit";
import taskReducer from "./taskSlice";

type RootState = {
    tasks: ReturnType<typeof taskReducer>;
};

const savedState = sessionStorage.getItem("tasks");

const preloadedState: RootState | undefined = savedState
    ? JSON.parse(savedState) as RootState
    : undefined;

const store = configureStore({
    reducer: {
        tasks: taskReducer
    },
    preloadedState
});

store.subscribe(() => {
    const state = store.getState();
    sessionStorage.setItem("tasks", JSON.stringify(state));
});

export type { RootState };
export type AppDispatch = typeof store.dispatch;

export default store;