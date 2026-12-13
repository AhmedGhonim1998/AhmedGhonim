import { aboutAr } from './ar/about';
import { contactAr } from './ar/contact';
import { experienceAr } from './ar/experience';
import { homeAr } from './ar/home';
import { projectsAr } from './ar/projects';
import { sharedAr } from './ar/shared';
import { skillsAr } from './ar/skills';

/**
 * English → Arabic dictionary.
 *
 * The English source string is the lookup key. This keeps templates readable
 * (`i18n.t('Some label')`) and lets content data stay authored in English while
 * being localized at render time. Unknown keys fall back to English.
 */
export const AR_TRANSLATIONS: Record<string, string> = {
  ...sharedAr,
  ...homeAr,
  ...projectsAr,
  ...skillsAr,
  ...aboutAr,
  ...experienceAr,
  ...contactAr,
};
