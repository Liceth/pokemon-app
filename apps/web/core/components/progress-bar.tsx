import { cn } from '@pokemon-app/ui';
import { applyOpacityToColor } from '../utils/apply-opacity-to-color';

export interface ProgressBarProps {
  value: number;
  max?: number;
  trackColor?: string;
  fillColor?: string;
  height?: string | number;
  trackOpacity?: number;
  fillOpacity?: number;
  animated?: boolean;
  className?: string;
  trackClassName?: string;
  fillClassName?: string;
}

export function ProgressBar({
  value,
  max = 100,
  trackColor,
  fillColor,
  height = 8,
  trackOpacity = 0.2,
  fillOpacity = 1,
  animated = true,
  className,
  trackClassName,
  fillClassName,
}: Readonly<ProgressBarProps>) {

  const safeMax = max > 0 ? max : 100;
  const safeValue = Math.max(0, value);
  const percentage = Math.min(Math.max((safeValue / safeMax) * 100, 0), 100);

  const heightStyle = typeof height === 'number' ? `${height}px` : height;

  const trackBackgroundColor = applyOpacityToColor(trackColor, trackOpacity);
  const fillBackgroundColor = applyOpacityToColor(fillColor, fillOpacity);

  return (
    <div
      className={cn('flex-1 rounded-full', className)}
      style={{
        height: heightStyle,
        backgroundColor: trackBackgroundColor,
      }}
    >
      <div
        className={cn(
          'h-full rounded-full',
          animated && 'transition-[width] duration-300 ease-in-out',
          fillClassName
        )}
        style={{
          width: `${percentage}%`,
          backgroundColor: fillBackgroundColor,
        }}
      />
    </div>
  );
}


