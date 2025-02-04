import React from "react";
import { Stack } from "@mui/material";
import { blueGrey } from "@mui/material/colors";

import mapImage from "../../../shared/assets/world_map.png";

export const Footer: React.FC = () => {
  return (
    <Stack
      width={1}
      minHeight={400}
      spacing={4}
      bgcolor={blueGrey[900]}
      padding={4}
      borderRadius={2}
      sx={{
        backgroundImage: `url(${mapImage})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "contain",
        backgroundPosition: "center",
        borderBottomLeftRadius: 0,
        borderBottomRightRadius: 0,
      }}
    ></Stack>
  );
};
