import { RootState } from "src/app/model/store";

export const socket = (state: RootState) => {
  return state.socket.socket;
};
