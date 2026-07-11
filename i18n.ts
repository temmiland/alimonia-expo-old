import { I18n } from 'i18n-js';
import { getLocales } from 'expo-localization';

import en from './translations/en.json';
import de from './translations/de.json';

const i18n = new I18n({ en, de });

i18n.defaultLocale = 'en';
i18n.locale = getLocales()[0]?.languageCode ?? 'en';
i18n.enableFallback = true;

export default i18n;
