import React from "react";
import { Button, Container, Divider, Stack, Typography } from "@mui/material";
import { blueGrey, grey } from "@mui/material/colors";

import { LottieIcon } from "src/shared/ui";
import { LottieIconNames } from "src/shared/config";
import { ScrollArrow } from "src/features";
import { VacancyItem } from "src/widgets/VacancionItem";

export const AboutPage: React.FC = () => {
  return (
    <Container
      maxWidth="lg"
      sx={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-start",
        alignItems: "center",
        gap: 8,
      }}
    >
      <Stack
        width={1}
        height="calc(100vh - 124px)"
        position="relative"
        direction="column"
        justifyContent="space-between"
        alignItems="center"
      >
        <Stack
          width={1}
          height={1}
          direction="column"
          justifyContent="center"
          alignItems="flex-start"
          spacing={2}
          zIndex={99}
        >
          <Typography
            variant="h1"
            fontWeight="bold"
            color={blueGrey[700]}
            textTransform="uppercase"
            textAlign="center"
          >
            About Us
          </Typography>

          <Typography
            variant="h5"
            color={grey[700]}
            textAlign="start"
            textTransform="uppercase"
            whiteSpace="pre-wrap"
          >
            Your success {"\n"}is our success
          </Typography>

          <Button variant="contained" size="large">
            Contact us
          </Button>
        </Stack>

        <LottieIcon
          icon={LottieIconNames.ABOUT_US}
          autoPlay
          loop
          style={{
            position: "absolute",
            height: "calc(100% - 180px)",
            top: 0,
            right: 0,
          }}
        />

        <ScrollArrow />
      </Stack>
    </Container>
  );
};
