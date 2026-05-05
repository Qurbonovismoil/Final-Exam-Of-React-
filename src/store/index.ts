import { configureStore } from "@reduxjs/toolkit";
import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";
import authReducer from "./authSlice";
import organizationUIReducer from "./organizationUISlice";
import profileUIReducer from "./profileUISlice";
import aiReducer from "./aiSlice";
import conversationReducer from "./conversationSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    organizationUI: organizationUIReducer,
    profileUI: profileUIReducer,
    ai: aiReducer,
    conversation: conversationReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// Typed hooks
export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
