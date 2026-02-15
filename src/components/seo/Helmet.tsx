import { useEffect } from "react";

interface HelmetProps {
  title: string;
  description: string;
  url?: string;
  type?: "website" | "article";
  image?: string;
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
  section?: string;
  tags?: string[];
}

export const Helmet = ({
  title,
  description,
  url = "https://thinkbridgetutoring.com",
  type = "website",
  image = "https://thinkbridgetutoring.com/og-image.png",
  publishedTime,
  modifiedTime,
  author,
  section,
  tags
}: HelmetProps) => {
  useEffect(() => {
    // Update document title
    document.title = title;

    // Helper to set or update meta tag
    const setMeta = (name: string, content: string, property = false) => {
      const attr = property ? "property" : "name";
      let element = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement | null;
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attr, name);
        document.head.appendChild(element);
      }
      element.setAttribute("content", content);
    };

    // Basic meta tags
    setMeta("description", description);
    
    // Open Graph
    setMeta("og:title", title, true);
    setMeta("og:description", description, true);
    setMeta("og:url", url, true);
    setMeta("og:type", type, true);
    setMeta("og:image", image, true);
    setMeta("og:site_name", "ThinkBridge", true);
    
    // Twitter Card
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", title);
    setMeta("twitter:description", description);
    setMeta("twitter:image", image);
    
    // Article-specific
    if (type === "article") {
      if (publishedTime) setMeta("article:published_time", publishedTime, true);
      if (modifiedTime) setMeta("article:modified_time", modifiedTime, true);
      if (author) setMeta("article:author", author, true);
      if (section) setMeta("article:section", section, true);
      if (tags) {
        tags.forEach((tag, i) => setMeta(`article:tag:${i}`, tag, true));
      }
    }

    // Canonical URL
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", url);

  }, [title, description, url, type, image, publishedTime, modifiedTime, author, section, tags]);

  return null;
};
