import { FILM_CATEGORY_LABELS, films } from "./films";
import { CATEGORY_LABELS, STATUS_LABELS, projects } from "./projects";
import { STUDIO_CONTACT, STUDIO_MATERIAL_LIBRARY } from "./contact";
import {
  BRAND_ASSETS,
  HERO_SLIDES,
  PHILOSOPHY_PILLARS,
  DESIGN_PROCESS,
  TRANSFORMATION_STUDIES,
} from "./site";
import { services } from "./services";
import {
  ctaImage,
  MENU_ITEMS,
  DISCIPLINES,
  SCOPE_OPTIONS,
  MOOD_OPTIONS,
  additionalText,
} from "./extras";
import { DICTIONARY } from "./translations";
export const defaults = {
  projects,
  services,
  films,
  HERO_SLIDES,
  BRAND_ASSETS,
  PHILOSOPHY_PILLARS,
  DESIGN_PROCESS,
  TRANSFORMATION_STUDIES,
  STUDIO_CONTACT,
  STUDIO_MATERIAL_LIBRARY,
  DICTIONARY,
  CATEGORY_LABELS,
  STATUS_LABELS,
  FILM_CATEGORY_LABELS,
  MENU_ITEMS,
  DISCIPLINES,
  SCOPE_OPTIONS,
  MOOD_OPTIONS,
  ctaImage,
  additionalText,
};
export type Content = typeof defaults;
