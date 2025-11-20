export const formatWeight = (weight?: number) => {
    if (!weight) return '0 kg';
    return `${(weight / 10).toFixed(1)} kg`;
  };

export const formatHeight = (height?: number) => {
    if (!height) return '0 m';
    return `${(height / 10).toFixed(1)} m`;
  };