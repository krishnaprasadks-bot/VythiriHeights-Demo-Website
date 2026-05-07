import type {Metadata} from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css'; // Global styles

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' });

export const metadata: Metadata = {
  title: 'Vythiri Heights | Premium Eco-Luxury Resort in Kerala',
  description: 'Escape into nature\'s luxury. Experience world-class hospitality, premium villas, and authentic Ayurvedic wellness amidst the lush green forests of Wayanad, Kerala.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body suppressHydrationWarning className="font-sans antialiased text-forest-900 bg-sand-50">
        {children}
      </body>
    </html>
  );
}
