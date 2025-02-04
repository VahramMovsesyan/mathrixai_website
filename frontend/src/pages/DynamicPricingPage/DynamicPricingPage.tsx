import React from "react";
import { Button, Stack, Typography } from "@mui/material";
import { blueGrey, grey } from "@mui/material/colors";

import { LottieIcon, PageContainer } from "src/shared/ui";
import { LottieIconNames } from "src/shared/config";
import { ProductCard } from "src/widgets/ProductCard";

export const DynamicPricingPage: React.FC = () => {
  return (
    <PageContainer
      hidden
      mainComponent={
        <>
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
              textAlign="start"
              whiteSpace="pre-wrap"
            >
              Dynamic {"\n"}Pricing
            </Typography>

            <Typography
              variant="h5"
              color={grey[700]}
              textAlign="start"
              textTransform="uppercase"
              whiteSpace="pre-wrap"
            >
              Transform your business {"\n"}with our Pricing Toolkit
            </Typography>
          </Stack>

          <LottieIcon
            icon={LottieIconNames.DYNAMIC_PRICING_PAGE}
            autoPlay
            loop
            style={{
              position: "absolute",
              height: "calc(100% - 180px)",
              transform: "translateX(150px)",
              top: 0,
              right: 0,
            }}
          />
        </>
      }
    >
      <Stack
        direction="row"
        spacing={2}
        flexWrap="wrap"
        justifyContent="center"
        maxWidth="lg"
      >
        <ProductCard
          icon={LottieIconNames.DYNAMIC_PRICING}
          title="Pricing Optimization"
          content="A powerful toolkit for optimizing the pricing of outdoor advertisements. It analyzes pricing data patterns to determine the most optimal pricing strategy, resulting in your increased revenue."
        />
        <ProductCard
          icon={LottieIconNames.LOCATION}
          title="Location Optimization"
          content="The toolkit allows you to identify high-potential, previously undiscovered locations for new outdoor banners, further increasing your revenue."
        />
        <ProductCard
          icon={LottieIconNames.CIRCLE}
          title="Banner Optimization"
          content="The toolkit pinpoints existing banners that are not cost-effective, preventing financial losses for your company. It preserves your revenue for your company growth."
        />
      </Stack>

      <Stack width={1} maxWidth="lg" direction="column" spacing={2}>
        <LottieIcon icon={LottieIconNames.EARTH} autoPlay loop />
      </Stack>

      <Typography
        variant="h4"
        color={blueGrey[600]}
        letterSpacing={4}
        textTransform="uppercase"
        whiteSpace="pre-wrap"
        textAlign="center"
      >
        Download the detailed resentation {"\n"}on toolkit capabilities
      </Typography>

      <Stack
        width={1}
        maxWidth="lg"
        direction="row"
        spacing={2}
        alignItems="center"
        justifyContent="center"
      >
        <Button variant="contained" color="primary" size="large">
          Download in German
        </Button>
        <Button variant="contained" color="secondary" size="large">
          Download in English
        </Button>
      </Stack>
    </PageContainer>
  );
};
