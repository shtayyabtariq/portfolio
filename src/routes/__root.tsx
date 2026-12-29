import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { NotFound } from "@/components/not-found";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { profile } from "@/data/profile";
import appCss from "../styles.css?url";

const themeBoot = `var r=document.documentElement;r.dataset.theme="dark";try{if(!matchMedia("(prefers-reduced-motion: reduce)").matches)r.classList.add("anim-ready")}catch(e){}`;

const siteTitle = "Tayyab Tariq — Forward Deployed Engineer";

// Person schema — knowledge-graph signal for a name-based consulting site.
const personLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.fullName,
  jobTitle: profile.title,
  description: profile.metaDescription,
  url: profile.siteUrl,
  image: `${profile.siteUrl}/portrait.jpg`,
  email: `mailto:${profile.email}`,
  telephone: profile.phone,
  address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" },
  knowsAbout: [
    "Forward Deployed Engineering",
    "AI engineering",
    "Agentic AI",
    "Cloud computing",
    "DevOps",
    "Full-stack development",
    "Automation",
  ],
  sameAs: [profile.linkedin, profile.github],
});

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: siteTitle },
      { name: "description", content: profile.metaDescription },
      { name: "author", content: profile.fullName },
      { name: "theme-color", content: "#0b1220" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
    ],
  }),
  notFoundComponent: NotFound,
  component: () => (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
        <script dangerouslySetInnerHTML={{ __html: themeBoot }} />
        {/* OG/Twitter tags are injected by the platform from src/lib/og/site.json. */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: personLd }} />
      </head>
      <body>
        <PreviewHostBridge />
        <Outlet />
        <Scripts />
      </body>
    </html>
  ),
});
