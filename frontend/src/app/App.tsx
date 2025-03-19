import React, { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { ThemeProvider } from "@mui/material";
import { IntlProvider } from "react-intl";

import { RoutePaths } from "src/app/model";
import {
  AboutBlogPage,
  AboutCareerPage,
  AboutPage,
  AddBlogPage,
  AddCareerPage,
  AdminPage,
  BlogPage,
  CareerPage,
  ContactPage,
  DynamicPricingPage,
  HomePage,
  LoginPage,
  PrivacyPolicyPage,
  ProductsPage,
  SalesAgentPage,
  SearchAgentPage,
  SicheroPage,
} from "src/pages";
import { useTranslations } from "src/app/hooks";

import { theme } from "./model/theme";
import { Dashboard } from "./ui/Dashboard";
import { ModalWidgets } from "./ui/ModalWidgets";

export const App: React.FC = () => {
  const { pathname } = useLocation();
  const { locale, messages } = useTranslations();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <IntlProvider locale={locale} messages={messages}>
      <ThemeProvider theme={theme}>
        <Routes>
          <Route path={RoutePaths.HOME} element={<Dashboard />}>
            <Route element={<HomePage />} path={RoutePaths.HOME} />
            <Route element={<CareerPage />} path={RoutePaths.CAREER} />
            <Route element={<ProductsPage />} path={RoutePaths.PRODUCTS} />
            <Route element={<AboutPage />} path={RoutePaths.ABOUT} />
            <Route element={<ContactPage />} path={RoutePaths.CONTACT} />
            <Route element={<BlogPage />} path={RoutePaths.BLOG} />
            <Route
              element={<PrivacyPolicyPage />}
              path={RoutePaths.PRIVACY_POLICY}
            />
            <Route element={<SicheroPage />} path={RoutePaths.SICHERO} />
            <Route
              element={<SearchAgentPage />}
              path={RoutePaths.SEARCH_AGENT}
            />
            <Route
              element={<DynamicPricingPage />}
              path={RoutePaths.DYNAMIC_PRICING}
            />
            <Route element={<SalesAgentPage />} path={RoutePaths.SALES_AGENT} />
          </Route>

          <Route element={<AboutCareerPage />} path={RoutePaths.ABOUT_CAREER} />
          <Route element={<AboutBlogPage />} path={RoutePaths.ABOUT_BLOG} />
          <Route element={<AdminPage />} path={RoutePaths.ADMIN} />
          <Route element={<LoginPage />} path={RoutePaths.LOGIN} />
          <Route element={<AddCareerPage />} path={RoutePaths.ADD_CAREER} />
          <Route element={<AddBlogPage />} path={RoutePaths.ADD_BLOG} />
        </Routes>

        <ModalWidgets />
      </ThemeProvider>
    </IntlProvider>
  );
};
