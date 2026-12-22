import { expect } from "@playwright/test";
import { translations as csTranslations } from "./cs/translations.ts";
import { translations as enTranslations } from "./en/translations.ts";

export type Translations = {
  registration_success: string;
  registration_validation_email: string;
  registration_email_placeholder: string;
  registration_back_to_login: string;
  registration_loading: string;
  registration_register: string;
  login_username_placeholder: string;
  login_password_placeholder: string;
  login_failed: string;
  login_lost_password: string;
  login_register: string;
  login_login: string;
  login_loading: string;
};

export const getCurrentLanguage = () => {
  return process.env.PW_LANG || "cs";
};

export const getTegbTranslations = (): Translations => {
  const language = getCurrentLanguage();
  let transl: Translations = csTranslations;

  switch (language.toLowerCase()) {
    case "cs":
      transl = csTranslations;
      break;
    case "en":
      transl = enTranslations;
      break;
    default:
      expect(false, "Unsupported Language, use `cs` or `en`").toBeTruthy();
  }
  return transl;
};
