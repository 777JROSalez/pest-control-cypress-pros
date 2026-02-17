
import React from 'react';
import { siteConfig } from '../siteConfig';
import { FAQS } from '../constants';

const SEO: React.FC = () => {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "PestControlService",
    "name": siteConfig.siteName,
    "image": "https://images.unsplash.com/photo-1584622650111-993a426fbf0a", // Assuming siteConfig.siteImage is not available or not intended to be used here
    "@id": "",
    "url": "https://yourdomain.com", // Assuming siteConfig.siteUrl is not available or not intended to be used here
    "telephone": siteConfig.phoneTel,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": siteConfig.address,
      "addressLocality": siteConfig.city,
      "postalCode": "90210", // Assuming postalCode is not in siteConfig
      "addressCountry": "US" // Assuming addressCountry is not in siteConfig
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 34.0522,
      "longitude": -118.2437
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "08:00",
      "closes": "18:00"
    }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": FAQS.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <>
      <script type="application/ld+json">
        {JSON.stringify(localBusinessSchema)}
      </script>
      <script type="application/ld+json">
        {JSON.stringify(faqSchema)}
      </script>
    </>
  );
};

export default SEO;
