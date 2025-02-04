import React from "react";
import Marquee from "react-fast-marquee";

import { partnersMarqueeData } from "../model/constants";

export const PartnersMarquee: React.FC = () => {
  return (
    <Marquee
      style={{
        background: "white",
        padding: "12px 0",
        flexShrink: 0,
        overflowY: "hidden",
      }}
      gradient
      pauseOnHover
    >
      {partnersMarqueeData.map((data) => {
        return (
          <img
            key={data.alt}
            src={data.image}
            alt={data.alt}
            height={50}
            style={{
              objectFit: "contain",
              mixBlendMode: "multiply",
              margin: "0 16px",
            }}
          />
        );
      })}
    </Marquee>
  );
};
