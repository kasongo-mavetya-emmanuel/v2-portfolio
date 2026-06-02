import { getRequestConfig } from 'next-intl/server';
import { routing } from './routing';

// Explicit map of translation files. 
// 1. Corrects the path to "../messages/" (only one directory up from "i18n/")
// 2. Uses static string paths so Turbopack can easily analyze and cache them
const messageImports = {
  en: () => import('../messages/en.json'),
  fr: () => import('../messages/fr.json'),
  es: () => import('../messages/es.json'),
  de: () => import('../messages/de.json'),
  hi: () => import('../messages/hi.json'),
  zh: () => import('../messages/zh.json'),
  ar: () => import('../messages/ar.json'),
};

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;

  // Verify the requested locale is supported, default to "en" if not
  const locale = routing.locales.includes(requested as any)
    ? (requested as keyof typeof messageImports)
    : (routing.defaultLocale as keyof typeof messageImports);

  // Statically load the correct JSON dictionary using the mapper
  const messages = (await messageImports[locale]()).default;

  return {
    locale,
    messages
  };
});

// import { getRequestConfig } from 'next-intl/server';
// import { routing } from './routing';

// export default getRequestConfig(async ({ requestLocale }) => {
//   // 1. Await requestLocale because dynamic API calls are async in newer Next.js releases
//   const requested = await requestLocale;

//   // 2. Fall back to your default locale if the requested locale is not supported
//   const locale = routing.locales.includes(requested as any)
//     ? (requested as typeof routing.defaultLocale)
//     : routing.defaultLocale;

//   return {
//     // 3. This 'locale' property is required in the return object to satisfy typing
//     locale,
//     messages: (await import(`../messages/${locale}.json`)).default
//   };
// });


// import {getRequestConfig} from 'next-intl/server';
// import {routing} from './routing';



// export default getRequestConfig(async ({locale}) => {
//   //    const locale = await requestLocale;
//   // console.log('i18n locale:', locale);
//   //   // ✅ IMPORTANT: ensure locale is always a string
//   // if (!locale) {
//   //   throw new Error('Missing locale in request');
//   // }
  
  
//   // Ensure that a valid locale is used
//   if (!routing.locales.includes(locale as any)) {
//     locale = routing.defaultLocale;
//   }

//   return {
//     messages: (await import(`../../messages/${locale}.json`)).default
//   };
// });


// // i18n.ts
// import { getRequestConfig } from 'next-intl/server';

// export default getRequestConfig(async ({ requestLocale }) => {
//   const locale = await requestLocale;
//   console.log('i18n locale:', locale);
//     // ✅ IMPORTANT: ensure locale is always a string
//   if (!locale) {
//     throw new Error('Missing locale in request');
//   }
  
//   return {
//     locale,
//     messages: (await import(`./messages/${locale}.json`)).default
//   };
// });

