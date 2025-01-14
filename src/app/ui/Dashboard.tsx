import React from "react";
import { Container, Stack, Tab, Tabs } from "@mui/material";
import { Link, Outlet, useLocation } from "react-router-dom";
import { blueGrey } from "@mui/material/colors";

import { RoutePaths } from "src/app/model";
import { Logo } from "src/shared/ui";

export const Dashboard: React.FC = () => {
  const location = useLocation();

  return (
    <Container
      maxWidth={false}
      sx={{
        paddingY: 4,
        height: "100vh",
        minHeight: "100vh",
        background: "#fafafa",
        overflow: "auto",
      }}
    >
      <Stack
        width={1}
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        spacing={2}
      >
        <Logo />
        <Tabs value={location.pathname}>
          <Tab
            label="Home"
            value={RoutePaths.HOME}
            to={RoutePaths.HOME}
            component={Link}
          />
          <Tab
            label="Career"
            value={RoutePaths.CAREER}
            to={RoutePaths.CAREER}
            component={Link}
          />
          <Tab
            label="Products"
            value={RoutePaths.PRODUCTS}
            to={RoutePaths.PRODUCTS}
            component={Link}
          />
          <Tab
            label="About us"
            value={RoutePaths.ABOUT}
            to={RoutePaths.ABOUT}
            component={Link}
          />
          <Tab
            label="Contact us"
            value={RoutePaths.CONTACT}
            to={RoutePaths.CONTACT}
            component={Link}
          />
          <Tab
            label="Blog"
            value={RoutePaths.BLOG}
            to={RoutePaths.BLOG}
            component={Link}
          />
        </Tabs>
      </Stack>

      <Outlet />
    </Container>
  );
};
