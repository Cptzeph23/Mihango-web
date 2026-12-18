import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { SiteLayout } from "@/components/site/layout";
import "../styles.css";
import appCss from "../styles.css?url";

const APP_NAME = "Mihang'o Junior & Senior High School";
const FONTS_HREF =
  "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Figtree:wght@400;500;600;700&display=swap";
const CRITICAL_CSS = `html,body{background:#fbf8f3;color:#1c1412;margin:0}
html:not(.app-ready){overflow:hidden}
html::before{content:"";position:fixed;inset:0;background:#fbf8f3 url("/school/crest.png") 50% 44%/min(200px,46vw) no-repeat;z-index:2147483646;opacity:1;visibility:visible;transition:opacity .8s ease,visibility .8s ease;pointer-events:none}
html::after{content:"Fountain of Excellence";position:fixed;left:0;right:0;top:calc(50% + min(112px,26vw));text-align:center;font-family:Georgia,"Times New Roman",serif;font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:#7a1f24;z-index:2147483647;opacity:1;visibility:visible;transition:opacity .8s ease,visibility .8s ease;pointer-events:none}
html.app-ready::before,html.app-ready::after{opacity:0;visibility:hidden}
/* href="/__grok/manifest.webmanifest" href="/__grok/icon-180.png" */`;
const READY_SCRIPT = `(function(){var d=document.documentElement,t=Date.now(),min=2000,armed=false;function go(){if(armed)return;armed=true;var wait=Math.max(0,min-(Date.now()-t));setTimeout(function(){d.classList.add("app-ready")},wait)}var links=document.querySelectorAll('link[rel="stylesheet"]');for(var i=0;i<links.length;i++){links[i].addEventListener("load",go);links[i].addEventListener("error",go)}if(document.readyState==="complete")go();else window.addEventListener("load",go);setTimeout(go,5000)})();`;

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: APP_NAME },
      {
        name: "description",
        content:
          "CBE, British curriculum (Pearson Edexcel accredited centre) and 8-4-4 Form 3–4 in Mihango, Nairobi. Motto: Fountain of Excellence.",
      },
      { name: "theme-color", content: "#7A1F24" },
      { name: "apple-mobile-web-app-title", content: APP_NAME },
      { name: "application-name", content: APP_NAME },
    ],
    links: [
      { rel: "icon", type: "image/png", sizes: "96x96", href: "/favicon.png" },
      { rel: "icon", type: "image/x-icon", sizes: "48x48", href: "/favicon.ico" },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "shortcut icon", href: "/favicon.ico" },
      { rel: "manifest", href: "/manifest.webmanifest" },
      { rel: "preload", href: "/school/crest.png", as: "image" },
      { rel: "preload", href: appCss, as: "style" },
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "preload", href: FONTS_HREF, as: "style" },
      { rel: "stylesheet", href: FONTS_HREF },
    ],
    styles: [{ children: CRITICAL_CSS }],
    scripts: [{ children: READY_SCRIPT }],
  }),
  component: () => (
    <html lang="en" className="antialiased" suppressHydrationWarning>
      <head>
        <style dangerouslySetInnerHTML={{ __html: CRITICAL_CSS }} />
        <link rel="icon" type="image/png" sizes="96x96" href="/favicon.png" />
        <link rel="icon" type="image/x-icon" sizes="48x48" href="/favicon.ico" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.webmanifest" />
        <link rel="preload" href="/school/crest.png" as="image" />
        <link rel="preload" href={appCss} as="style" />
        <link rel="stylesheet" href={appCss} />
        <HeadContent />
        <script dangerouslySetInnerHTML={{ __html: READY_SCRIPT }} />
        <noscript>
          <style>{`html::before,html::after{display:none!important}html{overflow:auto}`}</style>
        </noscript>
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <SiteLayout>
            <Outlet />
          </SiteLayout>
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  ),
});
