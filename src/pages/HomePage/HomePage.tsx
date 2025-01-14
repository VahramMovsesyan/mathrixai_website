import React from "react";
import { Button, Stack, Typography } from "@mui/material";
import { blueGrey, grey } from "@mui/material/colors";

import { LottieIcon } from "src/shared/ui";
import { LottieIconNames } from "src/shared/config";
import { PartnersMarquee } from "src/widgets/PartnersMarquee";

export const HomePage: React.FC = () => {
  return (
    <Stack
      position="relative"
      direction="column"
      justifyContent="center"
      alignItems="center"
      spacing={8}
    >
      <Stack
        position="absolute"
        top={0}
        left={0}
        right={0}
        bottom={0}
        direction="column"
        justifyContent="center"
        alignItems="center"
        spacing={2}
      >
        <Typography
          variant="h2"
          fontWeight="bold"
          color={blueGrey[700]}
          whiteSpace="pre-wrap"
          textAlign="center"
        >
          Empower your business {"\n"} with our AI solutions
        </Typography>
        <Typography
          variant="h5"
          color={grey[900]}
          whiteSpace="pre-wrap"
          textAlign="center"
        >
          Get a personalized, business-ready solution {"\n"} in no time with our
          leading AI experts.
        </Typography>
      </Stack>
      <Stack
        sx={{
          filter: "blur(10px)",
        }}
      >
        <LottieIcon
          icon={LottieIconNames.CIRCULAR_GRADIENT}
          autoPlay
          loop
          size={500}
        />
      </Stack>

      <PartnersMarquee />

      <Button variant="contained" color="secondary">
        Contact us
      </Button>
    </Stack>
  );
};
