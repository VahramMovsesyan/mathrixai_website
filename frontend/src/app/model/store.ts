import { AnyAction, combineReducers, configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/dist/query";

import localesReducer from "src/entities/locales/model/localesSlice";
import careersReducer from "src/entities/careers/model/careersSlice";
import blogsReducer from "src/entities/blogs/model/blogsSlice";

const appReducer = combineReducers({
  locales: localesReducer,
  careers: careersReducer,
  blogs: blogsReducer,
});

const rootReducer = (
  state: ReturnType<typeof appReducer>,
  action: AnyAction,
) => {
  if (action.type === "store/reset") {
    return appReducer(undefined, action);
  }
  return appReducer(state, action);
};

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
