/**
 * Typography System
 * 
 * Defines all typography styles for the design system
 */

export const typography = {
  header: {
    headline: {
      fontFamily: 'Poppins',
      fontWeight: 700,
      fontSize: '24px',
      lineHeight: '32px',
      letterSpacing: '0%',
    },
    subtitle1: {
      fontFamily: 'Poppins',
      fontWeight: 700,
      fontSize: '14px',
      lineHeight: '16px',
      letterSpacing: '0px',
    },
    subtitle2: {
      fontFamily: 'Poppins',
      fontWeight: 700,
      fontSize: '12px',
      lineHeight: '16px',
      letterSpacing: '0px',
    },
    subtitle3: {
      fontFamily: 'Poppins',
      fontWeight: 700,
      fontSize: '10px',
      lineHeight: '16px',
      letterSpacing: '0px',
    },
  },
  body: {
    caption: {
      fontFamily: 'Poppins',
      fontWeight: 400,
      fontSize: '8px',
      lineHeight: '12px',
      letterSpacing: '0%',
    },
    body1: {
      fontFamily: 'Poppins',
      fontWeight: 400,
      fontSize: '14px',
      lineHeight: '16px',
      letterSpacing: '0px',
    },
    body2: {
      fontFamily: 'Poppins',
      fontWeight: 400,
      fontSize: '12px',
      lineHeight: '16px',
      letterSpacing: '0px',
    },
    body3: {
      fontFamily: 'Poppins',
      fontWeight: 400,
      fontSize: '10px',
      lineHeight: '16px',
      letterSpacing: '0px',
    },
  },
} as const;

export type HeaderVariant = 'headline' | 'subtitle1' | 'subtitle2' | 'subtitle3';
export type BodyVariant = 'caption' | 'body1' | 'body2' | 'body3';
export type TypographyVariant = HeaderVariant | BodyVariant;

