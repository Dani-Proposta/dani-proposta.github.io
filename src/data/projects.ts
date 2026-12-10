import { getCollection } from "astro:content";
import type { CollectionEntry } from "astro:content";
import type { Locale } from "../i18n";

type Original = CollectionEntry<"projects">;
type Translation = CollectionEntry<"projectTranslations">;
export interface LocalizedProject {
  id: string;
  data: Original["data"];
  entry: Original | Translation;
  hasEnglish: boolean;
}
export async function getProjects(locale: Locale): Promise<LocalizedProject[]> {
  const originals = await getCollection("projects");
  const translations = new Map((await getCollection("projectTranslations")).map(entry => [entry.id, entry]));
  return originals.flatMap((original): LocalizedProject[] => {
    const translation = translations.get(original.id);
    if (locale === "pt-br") return [{ id: original.id, data: original.data, entry: original, hasEnglish: Boolean(translation) }];
    if (!translation) return [];
    const { title, summary, coverAlt, gallery } = translation.data;
    if (gallery.length !== original.data.gallery.length) throw new Error(`Gallery translation count mismatch: ${original.id}`);
    return [{ id: original.id, entry: translation, hasEnglish: true, data: {
      ...original.data, title, summary, coverAlt,
      gallery: original.data.gallery.map((image, index) => ({ ...image, ...gallery[index] })),
    }}];
  });
}
