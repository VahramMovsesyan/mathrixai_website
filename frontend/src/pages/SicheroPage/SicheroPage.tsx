import React from "react";
import { Button, Stack, Typography } from "@mui/material";
import { blueGrey, grey } from "@mui/material/colors";

import { PageContainer } from "../../shared/ui";
import { AnimatedSichero } from "../../widgets/AnimatedSichero";
import { SicheroVideo } from "../../features";
import { StickyScroll } from "../../features/StickyScroll";
import { SicheroSections } from "../../widgets/SicheroSections";
import { SicheroFooter } from "../../widgets/SicheroFooter";

export const SicheroPage: React.FC = () => {
  return (
    <PageContainer
      mainComponent={
        <Stack
          width={1}
          height={1}
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          position="relative"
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
              Sichero
            </Typography>

            <Typography
              variant="h5"
              color={grey[700]}
              textAlign="start"
              textTransform="uppercase"
              whiteSpace="pre-wrap"
            >
              Safe Living {"\n"}With AI Driven Care
            </Typography>

            <Button variant="contained" size="large">
              Contact us
            </Button>
          </Stack>

          <AnimatedSichero />
        </Stack>
      }
    >
      <Stack width={1} maxWidth="lg">
        <SicheroVideo />
      </Stack>

      <StickyScroll childComponents={<SicheroSections />} count={8} />

      <SicheroFooter />
    </PageContainer>
  );
};
