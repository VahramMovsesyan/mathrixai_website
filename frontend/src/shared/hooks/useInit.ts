import { useLayoutEffect } from "react";

import { socketModel } from "../../entities/socket";

import { useAppDispatch, useAppSelector } from "./store";

export const useInit = () => {
  const dispatch = useAppDispatch();
  const io = useAppSelector(socketModel.selectors.socket);

  const onMessage = (event: any) => {
    const data = JSON.parse(event.data);
  };

  useLayoutEffect(() => {
    io.onmessage = onMessage;

    return () => {
      io.onclose = () => {
      };
    };
  }, []);
};
