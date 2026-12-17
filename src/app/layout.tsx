import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";

// Self-hosted copies of the Google Fonts files the site already used
// (latin subset, variable weight), so builds no longer fetch from Google.
const cormorant = localFont({
  src: [{ path: "./fonts/cormorant-garamond-latin.woff2", weight: "400 700", style: "normal" }],
  variable: "--font-cormorant",
  display: "swap"
});

const dmSans = localFont({
  src: [{ path: "./fonts/dm-sans-latin.woff2", weight: "400 500", style: "normal" }],
  variable: "--font-dm-sans",
  display: "swap"
});

export const metadata: Metadata = {
  title: "The First Resident of Briar Glen | Horror Novel by Larry Lowe",
  description: "A character-driven horror novel about a child who senses a dangerous presence at Briar Glen, a quiet residence with dark history, family secrets, and supernatural suspense.",
  keywords: "horror novel, supernatural suspense, family secrets, dark history, character-driven horror, unsettling childhood fear, atmospheric horror, Larry Lowe, The First Resident of Briar Glen",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://thefirstresident.com"),
  openGraph: {
    title: "The First Resident of Briar Glen",
    description: "Nine-year-old Chelsea Parker visits Briar Glen and discovers that one resident has been waiting for her family to return.",
    images: [{ url: "/images/book-cover-final.png", alt: "The First Resident of Briar Glen by Larry Lowe" }], type: "website"
  },
  other: {
    "facebook-domain-verification": "zfr6f9q466r88tqbvvst2nf0ns148x",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body>
        {/* Meta Pixel Code */}
        <Script
          id="meta-pixel"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(){
              // Honour the privacy notice's Reject choice and Global Privacy
              // Control: no Pixel at all (see src/lib/adPrivacy.ts).
              try { if (navigator.globalPrivacyControl === true) return; } catch(e) {}
              try { if (localStorage.getItem('cookie-consent') === 'rejected') return; } catch(e) {}
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '950959717764812');
              fbq('track', 'PageView');
              })();
            `,
          }}
        />
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: 'none' }}
            src="https://www.facebook.com/tr?id=950959717764812&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        {/* End Meta Pixel Code */}
        {children}
      </body>
    </html>
  );
}
