import React, { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { createTheme, ThemeProvider } from "@mui/material";

import { RoutePaths } from "src/app/model";
import {
  AboutPage,
  BlogPage,
  CareerPage,
  ContactPage,
  DynamicPricingPage,
  HomePage,
  ProductsPage,
  SalesAgentPage,
  SearchAgentPage,
  SicheroPage,
} from "src/pages";

import { Dashboard } from "./ui/Dashboard";

const theme = createTheme({
  palette: {
    primary: {
      main: "#6bb5e4",
    },
    secondary: {
      main: "#5c73fd",
    },
    warning: {
      main: "#d32d7d",
    },
    info: {
      main: "#fafafa",
    },
  },
});

export const App: React.FC = () => {
  // useInit();
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <ThemeProvider theme={theme}>
      <Routes>
        <Route path={RoutePaths.HOME} element={<Dashboard />}>
          <Route element={<HomePage />} path={RoutePaths.HOME} />
          <Route element={<CareerPage />} path={RoutePaths.CAREER} />
          <Route element={<ProductsPage />} path={RoutePaths.PRODUCTS} />
          <Route element={<AboutPage />} path={RoutePaths.ABOUT} />
          <Route element={<ContactPage />} path={RoutePaths.CONTACT} />
          <Route element={<BlogPage />} path={RoutePaths.BLOG} />
          <Route element={<SicheroPage />} path={RoutePaths.SICHERO} />
          <Route element={<SearchAgentPage />} path={RoutePaths.SEARCH_AGENT} />
          <Route
            element={<DynamicPricingPage />}
            path={RoutePaths.DYNAMIC_PRICING}
          />
          <Route element={<SalesAgentPage />} path={RoutePaths.SALES_AGENT} />
        </Route>
      </Routes>
    </ThemeProvider>
  );
};
