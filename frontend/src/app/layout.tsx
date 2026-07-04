import type { Metadata } from 'next';
import { Poppins, Inter } from 'next/font/google';
import './globals.css';

const poppins = Poppins({
  variable: '--font-poppins',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
});

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: {
    default: 'New ERA Convent School, Baran | Nurturing Minds, Shaping Futures',
    template: '%s | New ERA Convent School, Baran',
  },
  description: 'Welcome to New ERA Convent School, Baran, Rajasthan. Discover our academic curriculum, smart classrooms, sports achievements, and modern infrastructure designed for excellence.',
  keywords: ['New Era Convent School', 'School in Baran', 'Best School Baran', 'CBSE School Baran', 'Education Baran Rajasthan'],
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable} h-full antialiased`}>
      <body className="font-sans min-h-full bg-slate-50 text-slate-900 flex flex-col">
        {children}
      </body>
    </html>
  );
}
