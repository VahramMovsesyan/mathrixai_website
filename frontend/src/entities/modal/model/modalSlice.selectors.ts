import { RootState } from "src/app/model/store";

export const selectModalState = (state: RootState) => {
  return state.modal.open;
};
