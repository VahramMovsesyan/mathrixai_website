import { RootState } from "../../../app/model/store";

export const socket = (state: RootState) => {
  return state.socket.socket;
};
