// src/types/index.d.ts

// Define types for FormatStyleType and LocaleType
export type FormatStyleType = 'percent' | 'currency' | 'duration';

export type LocaleType = 'en' | 'fr' | 'de' | 'es'; // You can extend this with more locales as needed
export type IconType = React.ComponentType<React.SVGProps<SVGSVGElement>>;

// Optionally, add other global types that are used in your project
