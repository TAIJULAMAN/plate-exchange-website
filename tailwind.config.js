import { createRequire } from 'module';

const require = createRequire(import.meta.url);



export default {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        mycustom: ['MyCustomFont', 'sans-serif'], 
        manrope: ['Manrope', 'sans-serif'],
            },
      colors: {
        customYellow: '#FFCD0F', 
      },
    },
  },
  plugins: [],
};	
