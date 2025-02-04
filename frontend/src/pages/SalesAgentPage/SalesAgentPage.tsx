import React from "react";
import { Stack, Typography } from "@mui/material";
import { blueGrey, grey } from "@mui/material/colors";

import { LottieIcon, PageContainer } from "src/shared/ui";
import { LottieIconNames } from "src/shared/config";
import { ProductCard } from "src/widgets/ProductCard";
import sales_agent from "src/shared/assets/sales_agent.png";

export const SalesAgentPage: React.FC = () => {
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
              Scrapper {"\n"}AI Agent
            </Typography>

            <Typography
              variant="h5"
              color={grey[700]}
              textAlign="start"
              textTransform="uppercase"
              whiteSpace="pre-wrap"
            >
              Advance your business {"\n"}with our Scraper Agent
            </Typography>
          </Stack>

          <LottieIcon
            icon={LottieIconNames.SALES_AGENT_PAGE}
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
          icon={LottieIconNames.DOCUMENT}
          title="Data Gathering & Discovery"
          content="An advanced web scraper optimized for rapid retrieval and analysis, based on Large Language Models (LLMs) and Retrieval-Augmented Generation (RAG) technology, to efficiently gather product data and find services."
        />
        <ProductCard
          icon={LottieIconNames.LAYERS}
          title="Event Monitoring"
          content="Automatically track and summarize critical web events, from local happenings to weather forecasts, keeping you effortlessly informed by enriching your dataset with timely and relevant information."
        />
        <ProductCard
          icon={LottieIconNames.BAR_CHARTS}
          title="Boost Strategic Decisions"
          content="Gain actionable insights for your post-AI-driven analytics based on our Scraper agent’s efficient data representation, enabling informed strategic decisions and enhancing your competitive advantage exponentially."
        />
      </Stack>

      <Stack width={1} maxWidth="lg" direction="column" spacing={2}>
        <img
          width="100%"
          src={sales_agent}
          alt="sales_agent"
          style={{ borderRadius: "12px" }}
        />
      </Stack>
    </PageContainer>
  );
};
