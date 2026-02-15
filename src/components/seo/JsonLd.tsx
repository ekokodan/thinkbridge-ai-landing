import { useEffect } from "react";
import type { BlogPost } from "@/data/blogPosts";

// Organization Schema
export const OrganizationJsonLd = () => {
  useEffect(() => {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "org-jsonld";
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": ["Organization", "EducationalOrganization"],
      "name": "ThinkBridge",
      "legalName": "ThinkBridge Educational Services",
      "url": "https://thinkbridgetutoring.com",
      "logo": "https://thinkbridgetutoring.com/logo.png",
      "description": "Personalized online tutoring for math, French, and test preparation. AI-enhanced learning with expert human tutors.",
      "email": "admin@thinkbridgetutoring.ca",
      "foundingDate": "2023",
      "founder": {
        "@type": "Person",
        "name": "Daniel Ekoko"
      },
      "areaServed": [
        {
          "@type": "Country",
          "name": "Canada"
        },
        {
          "@type": "Country",
          "name": "United States"
        }
      ],
      "serviceType": ["Online Tutoring", "Math Tutoring", "French Tutoring", "Test Preparation"],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Tutoring Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Math Tutoring",
              "description": "Elementary through AP Calculus BC"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "French Tutoring",
              "description": "French Immersion, Core French, FSF, Adult French A1-B2"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Test Preparation",
              "description": "ACT, SAT, AP Exams"
            }
          }
        ]
      },
      "sameAs": [
        "https://twitter.com/thinkbridge",
        "https://linkedin.com/company/thinkbridge",
        "https://instagram.com/thinkbridgetutoring"
      ]
    });
    
    const existing = document.getElementById("org-jsonld");
    if (existing) existing.remove();
    document.head.appendChild(script);
    
    return () => {
      const el = document.getElementById("org-jsonld");
      if (el) el.remove();
    };
  }, []);

  return null;
};

// Article Schema for blog posts
interface ArticleJsonLdProps {
  post: BlogPost;
}

export const ArticleJsonLd = ({ post }: ArticleJsonLdProps) => {
  useEffect(() => {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "article-jsonld";
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Article",
      "headline": post.title,
      "description": post.description,
      "image": post.featuredImage,
      "author": {
        "@type": "Person",
        "name": post.author,
        "jobTitle": post.authorRole,
        "worksFor": {
          "@type": "Organization",
          "name": "ThinkBridge"
        }
      },
      "publisher": {
        "@type": "Organization",
        "name": "ThinkBridge",
        "logo": {
          "@type": "ImageObject",
          "url": "https://thinkbridgetutoring.com/logo.png"
        }
      },
      "datePublished": post.publishDate,
      "dateModified": post.updatedDate || post.publishDate,
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": `https://thinkbridgetutoring.com/blog/${post.slug}`
      },
      "articleSection": post.category,
      "keywords": post.tags.join(", ")
    });
    
    const existing = document.getElementById("article-jsonld");
    if (existing) existing.remove();
    document.head.appendChild(script);
    
    return () => {
      const el = document.getElementById("article-jsonld");
      if (el) el.remove();
    };
  }, [post]);

  return null;
};

// FAQ Schema
interface FAQJsonLdProps {
  items: { question: string; answer: string }[];
}

export const FAQJsonLd = ({ items }: FAQJsonLdProps) => {
  useEffect(() => {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "faq-jsonld";
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": items.map(item => ({
        "@type": "Question",
        "name": item.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": item.answer
        }
      }))
    });
    
    const existing = document.getElementById("faq-jsonld");
    if (existing) existing.remove();
    document.head.appendChild(script);
    
    return () => {
      const el = document.getElementById("faq-jsonld");
      if (el) el.remove();
    };
  }, [items]);

  return null;
};

// LocalBusiness Schema for local SEO
export const LocalBusinessJsonLd = () => {
  useEffect(() => {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "localbiz-jsonld";
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "name": "ThinkBridge Tutoring",
      "description": "Online tutoring services for math, French, and test preparation across Canada and the United States.",
      "@id": "https://thinkbridgetutoring.com",
      "url": "https://thinkbridgetutoring.com",
      "telephone": "",
      "email": "admin@thinkbridgetutoring.ca",
      "priceRange": "$$",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Toronto",
        "addressRegion": "ON",
        "addressCountry": "CA"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 43.6532,
        "longitude": -79.3832
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          "opens": "09:00",
          "closes": "22:00"
        },
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Saturday", "Sunday"],
          "opens": "10:00",
          "closes": "20:00"
        }
      ],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Tutoring Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Math Tutoring"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "French Tutoring"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "ACT/SAT Prep"
            }
          }
        ]
      }
    });
    
    const existing = document.getElementById("localbiz-jsonld");
    if (existing) existing.remove();
    document.head.appendChild(script);
    
    return () => {
      const el = document.getElementById("localbiz-jsonld");
      if (el) el.remove();
    };
  }, []);

  return null;
};

// Service Schema
interface ServiceJsonLdProps {
  name: string;
  description: string;
  provider?: string;
}

export const ServiceJsonLd = ({ name, description, provider = "ThinkBridge" }: ServiceJsonLdProps) => {
  useEffect(() => {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "service-jsonld";
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Service",
      "name": name,
      "description": description,
      "provider": {
        "@type": "Organization",
        "name": provider
      },
      "areaServed": ["Canada", "United States"],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": name
      }
    });
    
    const existing = document.getElementById("service-jsonld");
    if (existing) existing.remove();
    document.head.appendChild(script);
    
    return () => {
      const el = document.getElementById("service-jsonld");
      if (el) el.remove();
    };
  }, [name, description, provider]);

  return null;
};

// BreadcrumbList Schema
interface BreadcrumbJsonLdProps {
  items: { name: string; url: string }[];
}

export const BreadcrumbJsonLd = ({ items }: BreadcrumbJsonLdProps) => {
  useEffect(() => {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "breadcrumb-jsonld";
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": items.map((item, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "name": item.name,
        "item": item.url
      }))
    });
    
    const existing = document.getElementById("breadcrumb-jsonld");
    if (existing) existing.remove();
    document.head.appendChild(script);
    
    return () => {
      const el = document.getElementById("breadcrumb-jsonld");
      if (el) el.remove();
    };
  }, [items]);

  return null;
};
