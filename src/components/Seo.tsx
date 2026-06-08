import { useEffect } from "react";

type SeoProps = {
  title: string;
  description: string;
  canonicalPath?: string;
  type?: "website" | "article";
  keywords?: string[];
  jsonLd?: Record<string, unknown>;
};

const siteUrl = "https://dynamicmediacraft.com";

const setMeta = (selector: string, attribute: "content" | "href", value: string) => {
  const element = document.head.querySelector(selector);
  if (element) {
    element.setAttribute(attribute, value);
  }
};

const Seo = ({
  title,
  description,
  canonicalPath = "/",
  type = "website",
  keywords = [],
  jsonLd,
}: SeoProps) => {
  useEffect(() => {
    const canonicalUrl = `${siteUrl}${canonicalPath}`;
    document.title = title;

    setMeta('meta[name="description"]', "content", description);
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", description);
    setMeta('meta[property="og:type"]', "content", type);

    let canonical = document.head.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    let keywordsTag = document.head.querySelector<HTMLMetaElement>(
      'meta[name="keywords"]',
    );
    if (!keywordsTag) {
      keywordsTag = document.createElement("meta");
      keywordsTag.name = "keywords";
      document.head.appendChild(keywordsTag);
    }
    keywordsTag.content = keywords.join(", ");

    const previousSchema = document.getElementById("page-json-ld");
    previousSchema?.remove();

    if (jsonLd) {
      const script = document.createElement("script");
      script.id = "page-json-ld";
      script.type = "application/ld+json";
      script.text = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }
  }, [canonicalPath, description, jsonLd, keywords, title, type]);

  return null;
};

export default Seo;
