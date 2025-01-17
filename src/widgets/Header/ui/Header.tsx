import React, { useMemo } from "react";
import { Tabs, Tab, Stack, AppBar } from "@mui/material";
import { Link, useLocation } from "react-router-dom";
import { equals } from "ramda";

import { Logo } from "src/shared/ui";
import { RoutePaths } from "src/app/model";

export const Header: React.FC = () => {
  const location = useLocation();

  const value = useMemo(() => {
    if (
      equals(location.pathname, RoutePaths.SICHERO) ||
      equals(location.pathname, RoutePaths.SEARCH_AGENT) ||
      equals(location.pathname, RoutePaths.DYNAMIC_PRICING) ||
      equals(location.pathname, RoutePaths.SALES_AGENT)
    ) {
      return RoutePaths.PRODUCTS;
    }
    return location.pathname;
  }, [location.pathname]);

  return (
    <AppBar
      component="nav"
      color="default"
      sx={{
        padding: 2,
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
        <Tabs value={value}>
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
    </AppBar>
  );
};
