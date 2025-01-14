import React from "react";
import Marquee from "react-fast-marquee";
import { Box } from "@mui/material";

import { partnersMarqueeData } from "../model/constants";

export const PartnersMarquee: React.FC = () => {
  return (
    <Marquee
      style={{ width: "100vw", background: "white", padding: "12px 0" }}
      gradient
      pauseOnHover
    >
      {partnersMarqueeData.map((data) => {
        return (
          <img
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
