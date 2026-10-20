import { siteConfig } from "@/data/site";

export function SeoStructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${siteConfig.siteUrl}/#software`,
        "name": "JzProxy",
        "alternateName": ["JzProxy Lua Script", "JzScript", "Bothax JzProxy"],
        "operatingSystem": "Android, Windows, macOS",
        "applicationCategory": "GameApplication, UtilitiesApplication",
        "description": siteConfig.description,
        "url": siteConfig.siteUrl,
        "image": `${siteConfig.siteUrl}/JzScript_Logo.png`,
        "screenshot": `${siteConfig.siteUrl}/banner/JzProxy_Banner.png`,
        "author": {
          "@type": "Person",
          "name": "JzuvGTI",
          "url": "https://github.com/JzuvGTI"
        },
        "publisher": {
          "@type": "Organization",
          "name": "JzProject",
          "url": siteConfig.siteUrl,
          "logo": `${siteConfig.siteUrl}/JzScript_Logo.png`
        },
        "offers": {
          "@type": "Offer",
          "price": "35000",
          "priceCurrency": "IDR",
          "priceValidUntil": "2030-12-31",
          "availability": "https://schema.org/InStock",
          "url": `${siteConfig.siteUrl}/#price`
        },
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.9",
          "reviewCount": "614",
          "bestRating": "5",
          "worstRating": "1"
        }
      },
      {
        "@type": "Organization",
        "@id": `${siteConfig.siteUrl}/#organization`,
        "name": "JzProxy",
        "url": siteConfig.siteUrl,
        "logo": `${siteConfig.siteUrl}/JzScript_Logo.png`,
        "sameAs": [
          "https://discord.gg/CkbC6gyeZK",
          "https://github.com/JzuvGTI/jzproxy-web"
        ]
      },
      {
        "@type": "FAQPage",
        "@id": `${siteConfig.siteUrl}/#faq`,
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Apa itu JzProxy?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "JzProxy adalah script proxy Lua Growtopia terlengkap yang dirancang khusus untuk private server CreativePS.eu pada aplikasi Bothax Android dan Bothax PC."
            }
          },
          {
            "@type": "Question",
            "name": "Apakah JzProxy mendukung Bothax Android dan PC?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Ya, JzProxy kompatibel 100% dan telah dioptimalkan secara spesifik untuk Bothax Android dan Bothax PC dengan performa ringan dan anti-lag."
            }
          },
          {
            "@type": "Question",
            "name": "Berapa harga resmi JzProxy dan metode pembayarannya?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Harga resmi JzProxy adalah Rp 35.000 atau 35 CPS / BGL di dalam game. Metode pembayaran yang didukung meliputi QRIS otomatis, DANA, GoPay, ShopeePay, Bank BCA, Bank Jago, dan in-game Blue Gem Lock (BGL)."
            }
          },
          {
            "@type": "Question",
            "name": "Bagaimana cara klaim diskon JzProxy?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Pengguna dapat bergabung ke server Discord resmi JzProxy di https://discord.gg/CkbC6gyeZK untuk mengklaim kode kupon diskon member, promo event mingguan, dan reward giveaway."
            }
          }
        ]
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
