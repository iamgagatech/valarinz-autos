import { cn } from '@/utils/cn';

interface AngleDividerProps {
  position?: 'top' | 'bottom';
  fromColor: string;
  toColor: string;
  flip?: boolean;
}

export const AngleDivider = ({
  position = 'top',
  fromColor,
  toColor,
  flip = false,
}: AngleDividerProps) => {
  const isTop = position === 'top';
  const clipPath = flip
    ? isTop
      ? 'polygon(0 0, 100% 0, 100% 100%, 0 0)'
      : 'polygon(0 0, 100% 100%, 0 100%)'
    : isTop
      ? 'polygon(0 0, 100% 0, 0 100%)'
      : 'polygon(100% 0, 100% 100%, 0 100%)';

  return (
    <div className="relative">
      <div
        className={cn('h-12 w-full md:h-20', fromColor)}
        style={{ clipPath }}
      />
      <div
        className={cn(
          'absolute inset-0 h-12 w-full md:h-20',
          toColor
        )}
        style={{
          clipPath: flip
            ? isTop
              ? 'polygon(0 0, 100% 100%, 0 100%)'
              : 'polygon(0 0, 100% 0, 100% 100%)'
            : isTop
              ? 'polygon(100% 0, 100% 100%, 0 100%)'
              : 'polygon(0 0, 100% 0, 0 100%)',
        }}
      />
    </div>
  );
};
