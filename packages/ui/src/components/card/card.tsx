import React from 'react';
import { cn } from '../../utils/cn';

export type CardShadow = 'drop-2dp' | 'drop-6dp' | 'inner-2dp' | 'none';
export type CardHoverShadow = 'drop-6dp' | 'drop-2dp' | 'none';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  shadow?: CardShadow;
  hoverShadow?: CardHoverShadow;
  backgroundColor?: string;
  rounded?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  enableHover?: boolean;
}

const shadowClassMap: Record<CardShadow, string> = {
  'drop-2dp': 'shadow-drop-2dp',
  'drop-6dp': 'shadow-drop-6dp',
  'inner-2dp': 'shadow-inner-2dp',
  'none': '',
};

const hoverShadowClassMap: Record<CardHoverShadow, string> = {
  'drop-6dp': 'hover:shadow-drop-6dp',
  'drop-2dp': 'hover:shadow-drop-2dp',
  'none': '',
};

const roundedClassMap: Record<NonNullable<CardProps['rounded']>, string> = {
  'none': 'rounded-none',
  'sm': 'rounded-sm',
  'md': 'rounded-md',
  'lg': 'rounded-lg',
  'xl': 'rounded-xl',
  '2xl': 'rounded-2xl',
  'full': 'rounded-full',
};

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  (
    {
      shadow = 'drop-2dp',
      hoverShadow = 'none',
      backgroundColor,
      rounded = 'lg',
      enableHover = false,
      className,
      style,
      children,
      ...props
    },
    ref
  ) => {
    const shadowClass = shadowClassMap[shadow];
    const hoverShadowClass = hoverShadow ? hoverShadowClassMap[hoverShadow] : '';
    const roundedClass = roundedClassMap[rounded];
    const transitionClass = enableHover || hoverShadow !== 'none' 
      ? 'transition-shadow duration-200' 
      : '';

    return (
      <div
        ref={ref}
        className={cn(
          'relative',
          shadowClass,
          hoverShadowClass,
          roundedClass,
          transitionClass,
          className
        )}
        style={{
          backgroundColor,
          ...style,
        }}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';
