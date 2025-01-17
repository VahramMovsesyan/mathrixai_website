import React from "react";
import { Stack, Typography } from "@mui/material";
import { blueGrey, grey } from "@mui/material/colors";

import { LottieIcon, PageContainer } from "src/shared/ui";
import { LottieIconNames } from "src/shared/config";

export const BlogPage: React.FC = () => {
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
              textAlign="center"
            >
              Blog
            </Typography>

            <Typography
              variant="h5"
              color={grey[700]}
              textAlign="start"
              textTransform="uppercase"
              whiteSpace="pre-wrap"
            >
              Calendar of MathrixAI {"\n"}Major Upcoming Events {"\n"}2025
            </Typography>
          </Stack>

          <LottieIcon
            icon={LottieIconNames.BLOG}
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
    ></PageContainer>
  );
};
