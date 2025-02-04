import React from "react";

import { LottieIcon } from "../../../shared/ui";
import { LottieIconNames } from "../../../shared/config";

export const ScrollArrow: React.FC = () => {
  const scrollDown = () => {
    window.scrollBy({
      top: window.innerHeight - 92,
      behavior: "smooth",
    });
  };

  return (
    <LottieIcon
      icon={LottieIconNames.ARROW_DOWN}
      autoPlay
      loop
      size={180}
      style={{ cursor: "pointer" }}
      onClick={scrollDown}
    />
  );
};
