import React from "react";
import { Button, Container, Divider, Stack, Typography } from "@mui/material";
import { blueGrey, grey } from "@mui/material/colors";

import { LottieIcon } from "src/shared/ui";
import { LottieIconNames } from "src/shared/config";
import { ScrollArrow } from "src/features";
import { VacancyItem } from "src/widgets/VacancionItem";

export const CareerPage: React.FC = () => {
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
            Career
          </Typography>
          <Typography
            variant="h5"
            color={grey[700]}
            textAlign="center"
            textTransform="uppercase"
          >
            Start your career with us
          </Typography>

          <Button variant="contained" size="large">
            Contact us
          </Button>
        </Stack>

        <LottieIcon
          icon={LottieIconNames.CAREER}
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

      <Typography
        variant="subtitle1"
        whiteSpace="pre-wrap"
        color={blueGrey[800]}
      >
        Come and join MathrixAI’s fast-growing IT team and learn how it is to
        have that dream job, at a very fresh and innovative company. {"\n"}
        {"\n"}Our employees are our most valued assets, so if you have what it
        takes and want to work in a relaxed and friendly environment, where
        colleagues hang out together and enjoy company-provided meals and drinks
        while discussing existing projects, then complete the application form
        below and let us know about your skills and desires to Join Digitain
        today. Also make sure to check-in regularly for the latest positions, as
        we are always expanding and are on the look-out for new talented IT
        professionals.
      </Typography>

      <Typography
        variant="h4"
        color={blueGrey[600]}
        letterSpacing={4}
        textTransform="uppercase"
      >
        Vacancies
      </Typography>

      <Container
        maxWidth="lg"
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 2,
        }}
      >
        <VacancyItem />
        <Divider component="div" />
        <VacancyItem />
        <Divider component="div" />
        <VacancyItem />
        <Divider component="div" />
        <VacancyItem />
        <Divider component="div" />
        <VacancyItem />
        <Divider component="div" />
        <VacancyItem />
      </Container>
    </Container>
  );
};
