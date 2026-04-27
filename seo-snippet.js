// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.kcbc.org.au",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.kcbc.org.au/","title_tag":"Sunday Services Boronia | Knox Community Baptist Church","meta_description":"Join Sunday Services Boronia at Knox Community Baptist Church, a welcoming Christian community in Victoria with Bible based teaching for all ages."},{"page_url":"https://www.kcbc.org.au/about-us","title_tag":"Boronia Baptist Church | About Knox Community Church","meta_description":"Learn about Knox Community Church in Boronia, a family inclusive church formed from Boronia Baptist Church and Knox Baptist Community Church in Victoria."},{"page_url":"https://www.kcbc.org.au/our-mission-vision","title_tag":"Bible Based Teaching | KCBC Mission & Vision","meta_description":"Discover KCBC Mission & Vision: Bible based teaching, family inclusive church values, caring for seniors Boronia and serving the Christian community Victoria."},{"page_url":"https://www.kcbc.org.au/what-we-believe","title_tag":"Bible Based Teaching | What We Believe KCBC","meta_description":"Explore what we believe at Knox Community Baptist Church, a Christian community in Victoria with Bible based teaching, open to all on their faith journey."},{"page_url":"https://www.kcbc.org.au/services","title_tag":"Sunday Services Boronia | KCBC Livestream & Sermons","meta_description":"Attend Sunday Services Boronia at 10am or watch KCBC livestream and past sermons, featuring Bible based teaching for families and the wider community."},{"page_url":"https://www.kcbc.org.au/copy-of-previous-services-2","title_tag":"Bible Based Teaching | KCBC Past Services Bible","meta_description":"Watch KCBC past services from books of the Bible, featuring Bible based teaching and sermons from Knox Community Baptist Church in Boronia, Victoria."},{"page_url":"https://www.kcbc.org.au/copy-of-previous-services-1","title_tag":"Bible Based Teaching | KCBC Topical Sermons","meta_description":"Browse topical sermons with Bible based teaching from Knox Community Baptist Church, serving the Christian community Victoria through online services."},{"page_url":"https://www.kcbc.org.au/copy-of-previous-services","title_tag":"Bible Based Teaching | KCBC Church Season Services","meta_description":"Revisit KCBC church season services for Advent, Christmas and Easter, featuring Bible based teaching from Knox Community Baptist Church in Boronia."},{"page_url":"https://www.kcbc.org.au/copy-of-past-services-church-season","title_tag":"Bible Based Teaching | KCBC Missions Services","meta_description":"Watch KCBC past mission services with Bible based teaching and stories of outreach from Knox Community Baptist Church, a Christian community in Victoria."}],"keywords":["Boronia Baptist Church","Knox Community Church","Sunday Services Boronia","KCBC Playgroup","Community Programs Melbourne","Family Inclusive Church","Bible Based Teaching","Caring for Seniors Boronia","Youth Ministry Boronia","Christian Community Victoria"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "Church",
  "@id": "https://www.kcbc.org.au/#organization",
  "name": "Knox Community Baptist Church",
  "alternateName": "KCBC",
  "url": "https://www.kcbc.org.au/",
  "image": [
    "https://static.wixstatic.com/media/172fce_34c3fd8c1ea147eabe42675e7c964e95~mv2.png/v1/fill/w_295,h_89,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/kcbc_update_large.png",
    "https://www.kcbc.org.au/quality_auto/kcbc_update_large.png",
    "https://static.wixstatic.com/media/172fce_72ed8917cd5d4be8b687fc4728b3eff8%7Emv2.png/v1/fill/w_192%2Ch_192%2Clg_1%2Cusm_0.66_1.00_0.01/172fce_72ed8917cd5d4be8b687fc4728b3eff8%7Emv2.png"
  ],
  "logo": "https://static.wixstatic.com/media/172fce_72ed8917cd5d4be8b687fc4728b3eff8%7Emv2.png/v1/fill/w_180%2Ch_180%2Clg_1%2Cusm_0.66_1.00_0.01/172fce_72ed8917cd5d4be8b687fc4728b3eff8%7Emv2.png",
  "foundingDate": "2008",
  "slogan": "Loving God, loving others, following Jesus.",
  "description": "Knox Community Baptist Church is a Baptist church in Boronia, Victoria, formed in 2008 as a merger of Boronia Baptist Church and Knox Baptist Community Church. KCBC is a constituent member of the Baptist Union of Victoria and a registered charity with the Australian Charities and Not-for-profits Commission. The church meets for Sunday services at 10am, offers livestream and recorded services, and runs various ministries for children, youth, seniors and the local community.",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "17-19 Falconer Rd",
    "addressLocality": "Boronia",
    "addressRegion": "VIC",
    "postalCode": "3155",
    "addressCountry": "AU"
  },
  "telephone": "+61 3 9762 3300",
  "email": "mailto:churchoffice@kcbc.org.au",
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "-37.866",
    "longitude": "145.286"
  },
  "hasMap": "https://maps.google.com/?q=17-19+Falconer+Rd,+Boronia+VIC+3155,+Australia",
  "knowsAbout": [
    "Baptist church in Boronia",
    "Christian church services Boronia",
    "Sunday worship service",
    "livestream church service",
    "children's ministry",
    "youth ministry",
    "community programs",
    "Baptist Union of Victoria member church"
  ],
  "memberOf": [
    {
      "@type": "Organization",
      "name": "Baptist Union of Victoria"
    },
    {
      "@type": "Organization",
      "name": "Australian Charities and Not-for-profits Commission"
    }
  ],
  "founder": [
    {
      "@type": "Organization",
      "name": "Boronia Baptist Church"
    },
    {
      "@type": "Organization",
      "name": "Knox Baptist Community Church"
    }
  ],
  "employee": [
    {
      "@type": "Person",
      "name": "Paul Llewellyn",
      "jobTitle": "Pastor",
      "worksFor": {
        "@id": "https://www.kcbc.org.au/#organization"
      }
    }
  ],
  "subOrganization": [
    {
      "@type": "Organization",
      "name": "Melbourne Bangjoo Church"
    },
    {
      "@type": "Organization",
      "name": "Abundant Life Fellowship"
    }
  ],
  "sameAs": [
    "https://www.youtube.com",
    "https://www.buv.com.au"
  ],
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Sunday",
      "opens": "10:00",
      "closes": "12:00",
      "description": "Main Sunday service at 10am; livestream available via YouTube and recordings on the Services page."
    }
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "KCBC Ministries and Services",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Sunday 10am Worship Service",
          "description": "Weekly Sunday morning worship service at 10am, welcoming around 50–60 people. Children are welcome; toys and activities are available and services are livestreamed with recordings available online.",
          "provider": {
            "@id": "https://www.kcbc.org.au/#organization"
          },
          "areaServed": {
            "@type": "AdministrativeArea",
            "name": "Boronia, City of Knox, Victoria"
          }
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "KCBC Playgroup",
          "description": "Church-based playgroup ministry for community families with young children.",
          "provider": {
            "@id": "https://www.kcbc.org.au/#organization"
          }
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Boys Brigade",
          "description": "Boys Brigade program hosted by Knox Community Baptist Church.",
          "provider": {
            "@id": "https://www.kcbc.org.au/#organization"
          }
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Girls Brigade",
          "description": "Girls Brigade program hosted by Knox Community Baptist Church.",
          "provider": {
            "@id": "https://www.kcbc.org.au/#organization"
          }
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "The Haven Day Centre",
          "description": "Day centre ministry providing specialised care and support, including for carers and sufferers of Alzheimer’s and dementia, and addressing social isolation among seniors.",
          "provider": {
            "@id": "https://www.kcbc.org.au/#organization"
          }
        }
      }
    ]
  },
  "potentialAction": [
    {
      "@type": "ReserveAction",
      "name": "Attend Sunday Service",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": "https://www.kcbc.org.au/services",
        "inLanguage": "en-AU",
        "actionPlatform": [
          "http://schema.org/DesktopWebPlatform",
          "http://schema.org/MobileWebPlatform"
        ]
      },
      "result": {
        "@type": "Event",
        "name": "Sunday 10am Worship Service",
        "eventAttendanceMode": "https://schema.org/MixedEventAttendanceMode",
        "eventStatus": "https://schema.org/EventScheduled",
        "location": {
          "@type": "Place",
          "name": "Knox Community Baptist Church",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "17-19 Falconer Rd",
            "addressLocality": "Boronia",
            "addressRegion": "VIC",
            "postalCode": "3155",
            "addressCountry": "AU"
          }
        }
      }
    },
    {
      "@type": "WatchAction",
      "name": "Watch KCBC Service Livestream",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": "https://www.kcbc.org.au/services",
        "inLanguage": "en-AU",
        "actionPlatform": [
          "http://schema.org/DesktopWebPlatform",
          "http://schema.org/MobileWebPlatform"
        ]
      }
    }
  ]
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
