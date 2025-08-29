import { configureStore } from "@reduxjs/toolkit";
import { authApi } from "./features/auth/auth";
import { setupListeners } from "@reduxjs/toolkit/query";
import userReducer from "@/features/auth/userSlice";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage"; // Defaults to localStorage for web
import { combineReducers } from "redux";
import { filesApi } from "./features/files/files";
import { userApi } from "./features/user/user";

// Combine reducers
const rootReducer = combineReducers({
  [authApi.reducerPath]: authApi.reducer,
  [filesApi.reducerPath]: filesApi.reducer,
  [userApi.reducerPath]: userApi.reducer,
  user: userReducer,
});

// Persist configuration
const persistConfig = {
  key: "root",
  storage,
  whitelist: ["user"], // Specify which reducers to persist
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // Required for redux-persist
    })
      .concat(authApi.middleware)
      .concat(filesApi.middleware)
      .concat(userApi.middleware),
});

export const persistor = persistStore(store);

setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
