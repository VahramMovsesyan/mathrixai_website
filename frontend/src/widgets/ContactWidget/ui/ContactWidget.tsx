import React from "react";
import { Stack, Typography } from "@mui/material";
import { blueGrey } from "@mui/material/colors";

import { GoogleMap } from "src/features";

import { ContactForm } from "./ContactForm/ContactForm";

export const ContactWidget: React.FC = () => {
  return (
    <Stack
      width={1}
      direction="column"
      alignItems="center"
      justifyContent="flex-start"
      spacing={4}
    >
      <Typography
        variant="h4"
        color={blueGrey[600]}
        letterSpacing={4}
        textTransform="uppercase"
      >
        Contact us
      </Typography>
      <Stack
        width={1}
        direction="row"
        gap={4}
        sx={{
          alignItems: {
            xs: "center",
          },
          flexDirection: {
            xs: "column",
            md: "row",
          },
        }}
      >
        <GoogleMap />
        <ContactForm />
      </Stack>
    </Stack>
  );
};
