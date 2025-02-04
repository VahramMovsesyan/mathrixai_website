import React from "react";
import { Stack, Typography } from "@mui/material";
import { blueGrey, grey } from "@mui/material/colors";

import { LottieIcon, PageContainer } from "../../shared/ui";
import { LottieIconNames } from "../../shared/config";

export const SearchAgentPage: React.FC = () => {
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
              Search Agent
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
          </Stack>

          <LottieIcon
            icon={LottieIconNames.SEARCH_AGENT_PAGE}
            autoPlay
            loop
            style={{
              position: "absolute",
              height: "calc(100% - 180px)",
              top: 0,
              right: 0,
            }}
          />
        </>
      }
    ></PageContainer>
  );
};
