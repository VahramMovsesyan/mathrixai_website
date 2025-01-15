import React from "react";
import { Container, Stack, Typography } from "@mui/material";
import { blueGrey, grey } from "@mui/material/colors";

import { LottieIcon } from "src/shared/ui";
import { LottieIconNames } from "src/shared/config";
import { ScrollArrow } from "src/features";
import { ContactCard } from "src/widgets/ContactCard";
import executiveImg from "src/shared/assets/officers/executive_officer.png";
import marketingImg from "src/shared/assets/officers/marketing_officer.png";
import technologyImg from "src/shared/assets/officers/technology_officer.png";

export const ContactPage: React.FC = () => {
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
            Contact us
          </Typography>
          <Typography
            variant="h5"
            color={grey[700]}
            textAlign="center"
            textTransform="uppercase"
          >
            We are MathrixAI
          </Typography>
        </Stack>

        <LottieIcon
          icon={LottieIconNames.CONTACT}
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

      <Stack direction="row" spacing={2}>
        <ContactCard
          image={technologyImg}
          fullName="Nerses Wolf"
          position="Chief Technology Officer"
          phoneNumber="+3749999999"
          email="nerses.wolf@gmail.com"
          linkedinURL="linkedin.com/in/nerses-wolf"
        />
        <ContactCard
          image={executiveImg}
          fullName="Sven Badalyan"
          position="Chief Executive Officer"
          phoneNumber="+3749999999"
          email="sven.badalyan@gmail.com"
          linkedinURL="linkedin.com/in/sven-badalyan"
        />
        <ContactCard
          image={marketingImg}
          fullName="Ani Tovmasyan"
          position="Chief Marketing Officer"
          phoneNumber="+3749999999"
          email="ani.tovmasyan@gmail.com"
          linkedinURL="linkedin.com/in/ani-tovmasyan"
        />
      </Stack>
    </Container>
  );
};
