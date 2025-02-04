import React, { useMemo } from "react";
import {
  Tabs,
  Tab,
  Stack,
  AppBar,
  Select,
  SelectChangeEvent,
  MenuItem,
} from "@mui/material";
import { Link, useLocation } from "react-router-dom";
import { equals } from "ramda";

import { Logo } from "src/shared/ui";
import { RoutePaths } from "src/app/model";
import { useAppDispatch, useAppSelector } from "src/shared/hooks";
import { localesModel } from "src/entities/locales";
import { Locales } from "src/shared/config";

import { locales, pages } from "../model/constants";

export const Header: React.FC = () => {
  const location = useLocation();
  const dispatch = useAppDispatch();
  const locale = useAppSelector(localesModel.selectors.selectLocale);

  const tabValue = useMemo(() => {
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

  const handleChangeLocale = (event: SelectChangeEvent<Locales>) => {
    const { value } = event.target;
    dispatch(localesModel.actions.changeLocale(value as Locales));
  };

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
        <Tabs
          value={tabValue}
          sx={{
            alignSelf: "flex-end",
          }}
        >
          {pages.map((page) => (
            <Tab
              key={page.value}
              label={page.label}
              value={page.value}
              to={page.value}
              component={Link}
            />
          ))}
        </Tabs>

        <Select
          value={locale}
          onChange={handleChangeLocale}
          size="small"
          variant="standard"
          disableUnderline
          sx={{
            "& > svg": {
              display: "none",
            },
          }}
        >
          {Object.keys(locales).map((locale: Locales) => (
            <MenuItem key={locale} value={locale}>
              <img
                alt={locales[locale]}
                srcSet={`https://flagcdn.com/w40/${equals(locale, Locales.EN) ? "us" : locale}.png 2x`}
                src={`https://flagcdn.com/w20/${equals(locale, Locales.EN) ? "us" : locale}.png`}
              />
            </MenuItem>
          ))}
        </Select>
      </Stack>
    </AppBar>
  );
};
