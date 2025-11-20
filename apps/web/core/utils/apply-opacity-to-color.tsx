// Helper function to apply opacity to a color
export const applyOpacityToColor = (color: string | undefined, opacity: number): string | undefined => {
    if (!color) return undefined;
    
    // Handle hex colors (most common case)
    if (color.startsWith('#')) {
      const hex = color.slice(1);
      const r = Number.parseInt(hex.slice(0, 2), 16);
      const g = Number.parseInt(hex.slice(2, 4), 16);
      const b = Number.parseInt(hex.slice(4, 6), 16);
      return `rgba(${r}, ${g}, ${b}, ${opacity})`;
    }
    
    // Handle rgba/rgb colors - replace existing opacity or add new one
    if (color.startsWith('rgba') || color.startsWith('rgb')) {
      const rgbRegex = /(\d+),\s*(\d+),\s*(\d+)/;
      const rgbMatch = rgbRegex.exec(color);
      if (rgbMatch) {
        return `rgba(${rgbMatch[1]}, ${rgbMatch[2]}, ${rgbMatch[3]}, ${opacity})`;
      }
    }
    
    return color;
  };