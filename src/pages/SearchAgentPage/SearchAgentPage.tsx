import React from "react";
import { Button, Stack, Typography } from "@mui/material";
import { blueGrey, grey } from "@mui/material/colors";

import { LottieIcon, PageContainer } from "src/shared/ui";
import { LottieIconNames } from "src/shared/config";
import { ProductCard } from "src/widgets/ProductCard";
import search_agent1 from "src/shared/assets/search_agent/search_agent1.png";
import search_agent2 from "src/shared/assets/search_agent/search_agent2.png";

export const SearchAgentPage: React.FC = () => {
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
              Search {"\n"}Agent
            </Typography>

            <Typography
              variant="h5"
              color={grey[700]}
              textAlign="start"
              textTransform="uppercase"
              whiteSpace="pre-wrap"
            >
              Scale your business {"\n"}with our Search Agent
            </Typography>

            <Button variant="contained" size="large">
              Request a demo
            </Button>
          </Stack>

          <LottieIcon
            icon={LottieIconNames.SEARCH_AGENT_PAGE}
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
          icon={LottieIconNames.SEARCH_AGENT}
          title="Conversational Search"
          content="By simply describing the product, our search engine utilizes modern Large Language Models (LLMs) and Retrieval-Augmented Generation (RAG) methods, to accurately identify and present the desired product to you."
        />
        <ProductCard
          icon={LottieIconNames.TROLLEY}
          title="Enhanced Shopping"
          content="The advanced search engine designed will enhance the shopping experience, especially when the user is unsure of the exact name of the product they’re looking for."
        />
        <ProductCard
          icon={LottieIconNames.COINS}
          title="Product Discovery"
          content="This integration of cutting-edge search agent ensures effective optimization of your product discovery, making shopping efficient and satisfying."
        />
      </Stack>

      <Stack width={1} maxWidth="lg" direction="column" spacing={2}>
        <img
          width="100%"
          src={search_agent1}
          alt="search_agent1"
          style={{ borderRadius: "12px" }}
        />
        <img
          width="100%"
          src={search_agent2}
          alt="search_agent2"
          style={{ borderRadius: "12px" }}
        />
      </Stack>
    </PageContainer>
  );
};
