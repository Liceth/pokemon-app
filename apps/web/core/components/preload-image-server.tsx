interface PreloadImageServerProps {
  src: string;
  priority?: boolean;
}

export function PreloadImageServer({ src, priority = false }: Readonly<PreloadImageServerProps>) {
  if (!src) return null;

  return (
    <link
      rel="preload"
      as="image"
      href={src}
      fetchPriority={priority ? 'high' : 'auto'}
    />
  );
}

