import type { Config } from 'tailwindcss';

export default <Partial<Config>>{
  theme: {
    extend: {
      colors: {
        maroon: '#7B1E1E',
        maroondark: '#4A0F0F',
        gold: '#D4A537',
        goldtext: '#8A6508',
        cream: '#FFF8EC',
        charcoal: '#2B2B2B',
      },
      fontFamily: {
        heading: ['"Playfair Display"', '"Noto Sans Tamil"', 'serif'],
        body: ['"Poppins"', '"Noto Sans Tamil"', 'sans-serif'],
      },
    },
  },
};
