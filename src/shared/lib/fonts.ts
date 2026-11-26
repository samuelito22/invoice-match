import { Inter } from 'next/font/google';

// App font. Variable, so every weight works (font-medium, font-semibold).
// theme.css reads --font-inter-face, so the class below goes on <html>.
export const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter-face',
});
