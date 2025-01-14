import React from "react";
import { Route, Routes } from "react-router-dom";
import { createTheme, ThemeProvider } from "@mui/material";

import { useInit } from "src/shared/hooks";
import { LottieIcon } from "src/shared/ui/LottieIcon/LottieIcon";
import { LottieIconNames } from "src/shared/config";
import { RoutePaths } from "src/app/model";
import { HomePage } from "src/pages";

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
  },
});

export const App: React.FC = () => {
  useInit();

  return (
    <ThemeProvider theme={theme}>
      <Routes>
        <Route path={RoutePaths.HOME} element={<Dashboard />}>
          <Route element={<HomePage />} path={RoutePaths.HOME} />
          <Route element={<div>Career</div>} path={RoutePaths.CAREER} />
          <Route element={<div>Products</div>} path={RoutePaths.PRODUCTS} />
          <Route element={<div>About us</div>} path={RoutePaths.ABOUT} />
          <Route element={<div>Contact us</div>} path={RoutePaths.CONTACT} />
          <Route element={<div>Blog</div>} path={RoutePaths.BLOG} />
        </Route>
      </Routes>
    </ThemeProvider>
  );
};
