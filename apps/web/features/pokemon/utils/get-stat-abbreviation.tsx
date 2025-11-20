export const getStatAbbreviation = (stat?: string) => {
    if (!stat) return '';
    const abbreviations: Record<string, string> = {
      hp: 'HP',
      attack: 'ATK',
      defense: 'DEF',
      specialAttack: 'SATK',
      specialDefense: 'SDEF',
      speed: 'SPD',
    };
    return abbreviations[stat] || stat.toUpperCase();
  };