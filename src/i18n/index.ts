
import { ptBR } from "./pt-br";
import { en } from "./en";

export type Locale = "pt-br" | "en";

const translations = {
    "pt-br": ptBR,
    en,
} satisfies Record<Locale, typeof ptBR>;

export function getLocale(locale?: string): Locale {
    return locale === "en" ? "en" : "pt-br";
}

export function getTranslations(locale?: string) {
    return translations[getLocale(locale)];
}

import { pt, english } from "./copy";
export function getCopy(locale?: string) { return getLocale(locale) === "en" ? english : pt; }
