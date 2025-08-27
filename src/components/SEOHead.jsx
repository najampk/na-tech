import { Helmet } from 'react-helmet-async'

export function SEOHead({ 
  title = "NA Technologies - Subscription Web Services & SEO Solutions",
  description = "Get unlimited web development, SEO, and consultation services for one predictable monthly fee. No contracts, no surprises, just results.",
  keywords = "web development, SEO services, subscription web services, digital marketing, UK web development, SaaS development",
  canonical,
  ogImage = "/og-image.jpg",
  structuredData
}) {
  const fullTitle = title.includes('NA Technologies') ? title : `${title} | NA Technologies`
  const siteUrl = "https://natechnologies.co.uk"
  const canonicalUrl = canonical ? `${siteUrl}${canonical}` : siteUrl

  const defaultStructuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "NA Technologies Ltd",
    "url": siteUrl,
    "logo": `${siteUrl}/logo.png`,
    "description": description,
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "GB",
      "addressLocality": "London"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+44-20-1234-5678",
      "contactType": "customer service",
      "email": "hello@natechnologies.co.uk"
    },
    "sameAs": [
      "https://twitter.com/natechnologies",
      "https://linkedin.com/company/natechnologies",
      "https://github.com/natechnologies"
    ],
    "offers": {
      "@type": "AggregateOffer",
      "priceCurrency": "GBP",
      "lowPrice": "1999",
      "highPrice": "3999",
      "offerCount": "3"
    }
  }

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content="NA Technologies Ltd" />
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph Tags */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={`${siteUrl}${ogImage}`} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="NA Technologies" />

      {/* Twitter Card Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content="@natechnologies" />
      <meta name="twitter:creator" content="@natechnologies" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={`${siteUrl}${ogImage}`} />

      {/* Additional SEO Tags */}
      <meta name="theme-color" content="#2563eb" />
      <meta name="msapplication-TileColor" content="#2563eb" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="default" />

      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(structuredData || defaultStructuredData)}
      </script>

      {/* Preconnect to external domains */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
    </Helmet>
  )
}

