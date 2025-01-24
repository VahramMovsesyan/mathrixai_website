import { useAppSelector } from "src/shared/hooks";
import { Locales } from "src/shared/config";
import { localesModel } from "src/entities/locales";

import en from "../model/translations/en.json";
import de from "../model/translations/de.json";

const messages: Record<Locales, Record<string, string>> = {
  [Locales.EN]: en,
  [Locales.DE]: de,
};

export const useTranslations = () => {
  const locale = useAppSelector(localesModel.selectors.selectLocale);

  return {
    messages: messages[locale],
    locale,
  };
};
