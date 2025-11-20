import React from 'react';
import { cn } from '../../utils/cn';
import { typography, type TypographyVariant } from '../../styles/typography';

export interface TypographyProps extends React.HTMLAttributes<HTMLElement> {
  variant: TypographyVariant;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div';
  children: React.ReactNode;
  className?: string;
}

const getVariantStyles = (variant: TypographyVariant): React.CSSProperties => {
  if (variant.startsWith('body') || variant === 'caption') {
    const bodyStyle = typography.body[variant as keyof typeof typography.body];
    return {
      fontFamily: bodyStyle.fontFamily,
      fontWeight: bodyStyle.fontWeight,
      fontSize: bodyStyle.fontSize,
      lineHeight: bodyStyle.lineHeight,
      letterSpacing: bodyStyle.letterSpacing,
    };
  } else {
    const headerStyle = typography.header[variant as keyof typeof typography.header];
    return {
      fontFamily: headerStyle.fontFamily,
      fontWeight: headerStyle.fontWeight,
      fontSize: headerStyle.fontSize,
      lineHeight: headerStyle.lineHeight,
      letterSpacing: headerStyle.letterSpacing,
    };
  }
};

const variantClassMap: Record<TypographyVariant, string> = {
  // Headers
  headline: 'font-poppins font-bold',
  subtitle1: 'font-poppins font-bold',
  subtitle2: 'font-poppins font-bold',
  subtitle3: 'font-poppins font-bold',
  // Body
  caption: 'font-poppins font-normal',
  body1: 'font-poppins font-normal',
  body2: 'font-poppins font-normal',
  body3: 'font-poppins font-normal',
};

const defaultElementMap: Record<TypographyVariant, 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span'> = {
  headline: 'h1',
  subtitle1: 'h2',
  subtitle2: 'h3',
  subtitle3: 'h4',
  caption: 'span',
  body1: 'p',
  body2: 'p',
  body3: 'p',
};

export const Typography: React.FC<TypographyProps> = ({
  variant,
  as,
  children,
  className,
  style,
  ...props
}) => {
  const Component = as || defaultElementMap[variant];
  const variantClass = variantClassMap[variant];
  const variantStyles = getVariantStyles(variant);

  return (
    <Component
      className={cn(variantClass, className)}
      style={{ ...variantStyles, ...style }}
      {...props}
    >
      {children}
    </Component>
  );
};
