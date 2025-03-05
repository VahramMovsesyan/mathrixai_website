import React from "react";
import { Stack, Typography } from "@mui/material";
import { blueGrey, grey } from "@mui/material/colors";
import { useNavigate } from "react-router-dom";
import { FormattedMessage } from "react-intl";

import { LottieIcon, PageContainer } from "src/shared/ui";
import { LottieIconNames } from "src/shared/config";
import { PartnersMarquee } from "src/widgets/PartnersMarquee";
import { ProductCard } from "src/widgets/ProductCard";
import { RoutePaths } from "src/app/model";

export const HomePage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <PageContainer
      mainComponent={
        <>
          <Stack
            height={1}
            direction="column"
            justifyContent="center"
            alignItems="center"
            spacing={2}
            zIndex={99}
          >
            <Typography
              variant="h2"
              fontWeight="bold"
              color={blueGrey[700]}
              whiteSpace="pre-wrap"
              textAlign="center"
            >
              <FormattedMessage
                id="home.bigText"
                defaultMessage="Empower your business {nl} with our AI solutions"
                values={{ nl: "\n" }}
              />
            </Typography>

            <Typography
              variant="h5"
              color={grey[900]}
              whiteSpace="pre-wrap"
              textAlign="center"
            >
              <FormattedMessage
                id="home.subText"
                defaultMessage="Get a personalized, business-ready solution {nl} in no time with
              our leading AI experts."
                values={{ nl: "\n" }}
              />
            </Typography>
          </Stack>

          <LottieIcon
            icon={LottieIconNames.CIRCULAR_GRADIENT}
            autoPlay
            loop
            style={{
              position: "absolute",
              top: 0,
              height: "calc(100% - 258px)",
              filter: "blur(10px)",
            }}
          />

          <PartnersMarquee />
        </>
      }
    >
      <Stack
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
          <FormattedMessage
            id="global.ourProducts"
            defaultMessage="Our products"
          />
        </Typography>

        <Stack
          direction="row"
          spacing={2}
          useFlexGap
          flexWrap="wrap"
          justifyContent="center"
          maxWidth="lg"
          sx={{
            flex: 4,
            "& > *": {
              minWidth: {
                md: "",
              },
              flex: 2,
            },
          }}
        >
          <ProductCard
            icon={LottieIconNames.SICHERO}
            content={
              <FormattedMessage
                id="productCard.about.sichero"
                defaultMessage="SICHERO is a smart vision assistant that helps the elderly live independently and safely in their own flats. It is a mini-computer equipped with cameras and artificial intelligence that monitors users’ activity, predicts falls, and sends an SOS to a nurse if needed. It's non-invasive, using only camera sensors without saving any user data. With SICHERO, the elderly can live safely in their own flats, save on nursing costs, and gain independence. Additionally, our preventive algorithms use machine learning techniques to prevent upcoming diseases."
              />
            }
            title={
              <FormattedMessage id="global.sichero" defaultMessage="SICHERO" />
            }
            moreClick={() => navigate(RoutePaths.SICHERO)}
            shareContent={RoutePaths.SICHERO}
          />

          <ProductCard
            icon={LottieIconNames.SEARCH_AGENT}
            content={
              <FormattedMessage
                id="productCard.about.searchAgent"
                defaultMessage="An advanced search engine designed to enhance the shopping experience, especially when the user is unsure of the exact name of the product they’re looking for. By simply describing the product, our search engine utilizes modern Large Language Models (LLMs) and Retrieval-Augmented Generation (RAG) methods, to accurately identify and present the desired product to you. This integration of cutting-edge search agent ensures effective optimization of your product discovery, making shopping efficient and satisfying."
              />
            }
            title={
              <FormattedMessage
                id="global.searchAgent"
                defaultMessage="Search agent"
                values={{ nl: "" }}
              />
            }
            moreClick={() => navigate(RoutePaths.SEARCH_AGENT)}
            shareContent={RoutePaths.SEARCH_AGENT}
          />

          <ProductCard
            icon={LottieIconNames.DYNAMIC_PRICING}
            content={
              <FormattedMessage
                id="productCard.about.dynamicPricing"
                defaultMessage="A sophisticated toolkit for optimizing the pricing of outdoor advertisements. It analyzes pricing data patterns to determine the most optimal pricing strategy, resulting in your increased revenue. The toolkit allows you to identify high-potential, previously undiscovered locations for new outdoor banners. Additionally, it pinpoints existing banners that are not cost-effective, preventing financial losses for your company. Thus, our toolkit contributes to both enhanced pricing and placement of your ads."
              />
            }
            title={
              <FormattedMessage
                id="global.dynamicPricing"
                defaultMessage="Dynamic pricing"
                values={{ nl: "" }}
              />
            }
            moreClick={() => navigate(RoutePaths.DYNAMIC_PRICING)}
            shareContent={RoutePaths.DYNAMIC_PRICING}
          />

          <ProductCard
            icon={LottieIconNames.SCRAPER_AGENT}
            content={
              <FormattedMessage
                id="productCard.about.scraperAgent"
                defaultMessage="An advanced web scraper, based on Large Language Models (LLMs) and Retrieval-Augmented Generation (RAG) technology, efficiently collects desired product information, analyzes relevant web pages, and finds relevant services from internet data, optimized for rapid retrieval and analysis. The scraper also summarizes key web events — ranging from local happenings to weather updates. This efficient representation is tailor-made for further AI-driven analytics, enabling deep insights and facilitating strategic decisions."
              />
            }
            title={
              <FormattedMessage
                id="global.scraperAgent"
                defaultMessage="Scraper agent"
                values={{ nl: "" }}
              />
            }
            moreClick={() => navigate(RoutePaths.SALES_AGENT)}
            shareContent={RoutePaths.SALES_AGENT}
          />
        </Stack>
      </Stack>
    </PageContainer>
  );
};
