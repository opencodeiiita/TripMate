
export interface ExploreTheme {
  background: string;
  surface: string;
  forest: string;
  sage: string;
  mutedSage: string;
  paleSage: string;
  border: string;
  placeholder: string;
  text: string;
  secondaryText: string;
}

export const ExploreColors: Record<'light' | 'dark', ExploreTheme> = {
  light: {
    background: '#FAF8F1',
    surface: '#FFFFFF',
    forest: '#173F35',
    sage: '#77927A',
    mutedSage: '#858C83',
    paleSage: '#E5EDE4',
    border: '#E8E6DD',
    placeholder: '#DDE5DC',
    text: '#173F35',
    secondaryText: '#858C83',
  },

  dark: {
    background: '#121C19',
    surface: '#1D2B25',
    forest: '#A8C3A5',
    sage: '#77927A',
    mutedSage: '#B3BDB4',
    paleSage: '#344A3F',
    border: '#344139',
    placeholder: '#263B32',
    text: '#F4F1E8',
    secondaryText: '#B3BDB4',
  },
};
