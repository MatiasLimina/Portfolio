/// <reference types="vite/client" />

declare const __BUILD_MODE__: 'development' | 'preview' | 'production';

declare module 'virtual:portfolio-ssg-data' {
  export interface I18nPatch {
    readonly texts: readonly (readonly [path: string, nodeIndex: number, es: string, en: string])[];
    readonly attrs: readonly (readonly [
      path: string,
      attr: string,
      es: string | null,
      en: string | null,
    ])[];
  }

  export interface SocialMetaLang {
    readonly title: string;
    readonly description: string;
    readonly ogLocale: string;
    readonly ogImageAlt: string;
    readonly ogImage: string;
  }

  export interface RuntimeCopyLang {
    readonly copied: string;
    readonly copyFailed: string;
    readonly skip: string;
    readonly gentle: string;
  }

  export const i18nPatch: I18nPatch;
  export const metaByLang: Record<'es' | 'en', SocialMetaLang>;
  export const runtimeCopy: Record<'es' | 'en', RuntimeCopyLang>;
}

declare module 'virtual:portfolio-phone-panels' {
  export const phonePanels: {
    readonly agregar: string;
    readonly alimentos: string;
    readonly progreso: string;
  };
}
