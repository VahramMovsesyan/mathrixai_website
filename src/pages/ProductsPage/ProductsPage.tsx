import React from "react";
import { Button, Stack, Typography } from "@mui/material";
import { blueGrey } from "@mui/material/colors";
import { useNavigate } from "react-router-dom";

import { LottieIcon, PageContainer } from "src/shared/ui";
import { LottieIconNames } from "src/shared/config";
import { ProductCard } from "src/widgets/ProductCard";
import { RoutePaths } from "src/app/model";

export const ProductsPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <PageContainer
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
              textAlign="center"
            >
              Products
            </Typography>

            <Button variant="contained" size="large">
              Contact us
            </Button>
          </Stack>

          <LottieIcon
            icon={LottieIconNames.PRODUCTS}
            autoPlay
            style={{
              position: "absolute",
              height: "calc(100% - 180px)",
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
          icon={LottieIconNames.SICHERO}
          content="SICHERO is a smart vision assistant that helps the elderly live independently and safely in their own flats. It is a mini-computer equipped with cameras and artificial intelligence that monitors users’ activity, predicts falls, and sends an SOS to a nurse if needed. It's non-invasive, using only camera sensors without saving any user data. With SICHERO, the elderly can live safely in their own flats, save on nursing costs, and gain independence. Additionally, our preventive algorithms use machine learning techniques to prevent upcoming diseases."
          title="SICHERO"
          moreClick={() => navigate(RoutePaths.SICHERO)}
          shareClick={() => navigate(RoutePaths.SICHERO)}
        />

        <ProductCard
          icon={LottieIconNames.SEARCH_AGENT}
          content="An advanced search engine designed to enhance the shopping experience, especially when the user is unsure of the exact name of the product they’re looking for. By simply describing the product, our search engine utilizes modern Large Language Models (LLMs) and Retrieval-Augmented Generation (RAG) methods, to accurately identify and present the desired product to you. This integration of cutting-edge search agent ensures effective optimization of your product discovery, making shopping efficient and satisfying."
          title="Search agent"
          moreClick={() => navigate(RoutePaths.SEARCH_AGENT)}
          shareClick={() => navigate(RoutePaths.SEARCH_AGENT)}
        />

        <ProductCard
          icon={LottieIconNames.DYNAMIC_PRICING}
          content="A sophisticated toolkit for optimizing the pricing of outdoor advertisements. It analyzes pricing data patterns to determine the most optimal pricing strategy, resulting in your increased revenue. The toolkit allows you to identify high-potential, previously undiscovered locations for new outdoor banners. Additionally, it pinpoints existing banners that are not cost-effective, preventing financial losses for your company. Thus, our toolkit contributes to both enhanced pricing and placement of your ads."
          title="Dynamic pricing"
          moreClick={() => navigate(RoutePaths.DYNAMIC_PRICING)}
          shareClick={() => navigate(RoutePaths.DYNAMIC_PRICING)}
        />

        <ProductCard
          icon={LottieIconNames.SCRAPER_AGENT}
          content="An advanced web scraper, based on Large Language Models (LLMs) and Retrieval-Augmented Generation (RAG) technology, efficiently collects desired product information, analyzes relevant web pages, and finds relevant services from internet data, optimized for rapid retrieval and analysis. The scraper also summarizes key web events — ranging from local happenings to weather updates. This efficient representation is tailor-made for further AI-driven analytics, enabling deep insights and facilitating strategic decisions."
          title="Scraper agent"
          moreClick={() => navigate(RoutePaths.SALES_AGENT)}
          shareClick={() => navigate(RoutePaths.SALES_AGENT)}
        />
      </Stack>
    </PageContainer>
  );
};
