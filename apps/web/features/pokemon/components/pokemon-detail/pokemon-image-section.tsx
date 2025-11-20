import { cn } from '@pokemon-app/ui';

interface PokemonImageSectionProps {
  backgroundColor: string;
  children: React.ReactNode;
}

export function PokemonImageSection({
  backgroundColor,
  children,
}: Readonly<PokemonImageSectionProps>) {
  return (
    <div
      className={cn('relative flex items-center justify-center')}
      style={{ backgroundColor }}
    >
      <div className="flex items-center justify-center gap-6">
        {children}
      </div>
    </div>
  );
}

