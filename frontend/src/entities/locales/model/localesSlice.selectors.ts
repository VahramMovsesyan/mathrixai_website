import { RootState } from "src/app/model/store";

export const selectLocale = (state: RootState) => {
  return state.locales.locale;
};
