import { SOCKET_URL } from "../../../shared/model";

export const initialState: {
  socket: WebSocket;
} = {
  socket: new WebSocket(SOCKET_URL),
};
