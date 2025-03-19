import { RootState } from "src/app/model/store";

export const selectFullName = (state: RootState) => {
  return state.contact.fullName;
};

export const selectEmail = (state: RootState) => {
  return state.contact.email;
};

export const selectMessage = (state: RootState) => {
  return state.contact.message;
};

export const selectIsLoading = (state: RootState) => {
  return state.contact.isLoading;
};
