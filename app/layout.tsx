import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'VibeScan AI — Read Your Photo\'s Vibe',
  description: 'AI-powered captions, hashtags, Instagram strategy, and music suggestions for your photos.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Fontshare: Clash Display + Cabinet Grotesk */}
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=clash-display@700,600,500&f[]=cabinet-grotesk@400,500,700,800&display=swap"
          rel="stylesheet"
        />
        {/* Theme init — default dark, prevents flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(){
                try{
                  var t=localStorage.getItem('vs-theme')||'dark';
                  document.documentElement.dataset.theme=t;
                }catch(e){
                  document.documentElement.dataset.theme='dark';
                }
              })();
            `,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
