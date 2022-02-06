import i18n from 'i18n-js';
import * as Localization from 'expo-localization';

import en from './translations/en.json';
import de from './translations/de.json';

i18n.defaultLocale = 'en';
i18n.locale = Localization.locale;
i18n.fallbacks = true;
i18n.translations = { en, de };

export default i18n;
