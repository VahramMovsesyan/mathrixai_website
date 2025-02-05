import { FormattedMessage } from "react-intl";
import React from "react";

import { RoutePaths } from "src/app/model";
import { Locales } from "src/shared/config";

export const pages: { label: React.ReactNode; value: RoutePaths }[] = [
  {
    label: <FormattedMessage id="header.tabs.home" defaultMessage="Home" />,
    value: RoutePaths.HOME,
  },
  {
    label: <FormattedMessage id="header.tabs.career" defaultMessage="Career" />,
    value: RoutePaths.CAREER,
  },
  {
    label: (
      <FormattedMessage id="header.tabs.products" defaultMessage="Products" />
    ),
    value: RoutePaths.PRODUCTS,
  },
  {
    label: (
      <FormattedMessage id="header.tabs.aboutUs" defaultMessage="About us" />
    ),
    value: RoutePaths.ABOUT,
  },
  {
    label: (
      <FormattedMessage
        id="header.tabs.contactUs"
        defaultMessage="Contact us"
      />
    ),
    value: RoutePaths.CONTACT,
  },
  {
    label: <FormattedMessage id="header.tabs.blog" defaultMessage="Blog" />,
    value: RoutePaths.BLOG,
  },
];

export const locales: Record<Locales, string> = {
  [Locales.EN]: "English",
  [Locales.DE]: "German",
};
