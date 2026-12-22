import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Outlet, Link, createRootRouteWithContext, useRouter, HeadContent, Scripts, type ErrorComponentProps } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import appCss from "../styles.css?url";
import fazeroLogoSymbol from "../assets/fazero-logo-symbol.png";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { PageShell } from "@/components/fazero/SiteShell";
import { Button } from "@/components/ui/button";
import { GlobalLoadingOverlay } from "@/components/fazero/GlobalLoadingOverlay";
function NotFoundComponent(){return <PageShell><div className="relative grid min-h-[75vh] place-items-center overflow-hidden bg-secondary px-5 pt-24 text-center"><svg className="absolute inset-0 h-full w-full opacity-30" viewBox="0 0 100 50"><path d="M0 25 L35 25 L48 10 M35 25 L62 38 L100 38" fill="none" stroke="currentColor" strokeWidth=".15" className="flow-line"/></svg><div className="relative"><p className="label">Error 404</p><h1 className="mt-6 font-display text-6xl sm:text-8xl">Looks Like This Page<br/>Took a Wrong Turn.</h1><div className="mt-10 flex flex-wrap justify-center gap-3"><Button asChild className="h-12 rounded-none"><Link to="/">Back Home</Link></Button><Button asChild variant="outline" className="h-12 rounded-none"><Link to="/services">Explore Services</Link></Button><Button asChild variant="outline" className="h-12 rounded-none"><Link to="/contact">Contact Us</Link></Button></div></div></div></PageShell>}
function ErrorComponent({error,reset}:ErrorComponentProps){console.error(error);const router=useRouter();useEffect(()=>reportLovableError(error,{boundary:"tanstack_root_error_component"}),[error]);return <div className="grid min-h-screen place-items-center bg-background px-5 text-center"><div><h1 className="font-display text-5xl">This page didn’t load.</h1><p className="mt-4 text-muted-foreground">Please try again or return home.</p><div className="mt-7 flex justify-center gap-3"><Button onClick={()=>{router.invalidate();reset()}}>Try again</Button><Button asChild variant="outline"><a href="/">Go home</a></Button></div></div></div>}
export const Route=createRootRouteWithContext<{queryClient:QueryClient}>()({head:()=>({meta:[{charSet:"utf-8"},{name:"viewport",content:"width=device-width, initial-scale=1"},{property:"og:type",content:"website"},{property:"og:site_name",content:"Fazero International"},{name:"twitter:card",content:"summary_large_image"}],links:[{rel:"stylesheet",href:appCss},{rel:"preconnect",href:"https://fonts.googleapis.com"},{rel:"preconnect",href:"https://fonts.gstatic.com",crossOrigin:"anonymous"},{rel:"stylesheet",href:"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=Manrope:wght@400;500;600;700&display=swap"},{rel:"icon",href:"/favicon.ico",type:"image/x-icon"}],scripts:[{type:"application/ld+json",children:JSON.stringify({"@context":"https://schema.org","@type":"Organization",name:"Fazero International",email:"sales@fazerointernational.com",telephone:["+91 95857 17122","+91 87543 63952","+1 (607) 297-0320"],description:"Business growth consultancy combining strategy, marketing, technology, AI and sales."})}]}),shellComponent:RootShell,component:RootComponent,notFoundComponent:NotFoundComponent,errorComponent:ErrorComponent});
const fazeroLoaderCriticalCss = `
  #fazero-preloader,
  .fazero-global-loader {
    position: fixed;
    inset: 0;
    z-index: 2147483000;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #f4f6f4;
  }
  .fazero-loader-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 9px;
  }
  .fazero-loader-visual {
    position: relative;
    width: 92px;
    height: 92px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .fazero-loader-ring {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    animation: fazero-loader-rotation 1.1s linear infinite;
  }
  .fazero-loader-track {
    fill: none;
    stroke: #dce5e1;
    stroke-width: 2.5;
  }
  .fazero-loader-arc {
    fill: none;
    stroke: #315c56;
    stroke-width: 3;
    stroke-linecap: round;
    stroke-dasharray: 75 195;
  }
  .fazero-loader-logo {
    position: relative;
    z-index: 1;
    display: block;
    width: 58px;
    height: 58px;
    object-fit: contain;
    object-position: center;
    border: 0;
    background: transparent;
    flex: 0 0 auto;
  }
  .fazero-loader-name {
    color: #1b2d38;
    font-family: Manrope, "Segoe UI", Arial, sans-serif;
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 2.5px;
    line-height: 1.1;
  }
  .fazero-loader-brand-subtitle {
    color: #557c76;
    font-family: Manrope, "Segoe UI", Arial, sans-serif;
    font-size: 8px;
    font-weight: 600;
    letter-spacing: 2.4px;
    line-height: 1.1;
  }
  .fazero-loader-label {
    margin-top: 8px;
    color: #557c76;
    font-family: Manrope, "Segoe UI", Arial, sans-serif;
    font-size: 11px;
    line-height: 1.2;
  }
  @keyframes fazero-loader-rotation {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  @media (prefers-reduced-motion: reduce) {
    .fazero-loader-ring { animation: none; }
  }
`;

function LoaderMark({ label = "Loading content" }: { label?: string }) {
  return (
    <div className="fazero-loader-content">
      <div className="fazero-loader-visual" aria-hidden="true">
        <svg className="fazero-loader-ring" viewBox="0 0 100 100">
          <circle className="fazero-loader-track" cx="50" cy="50" r="43" />
          <circle className="fazero-loader-arc" cx="50" cy="50" r="43" />
        </svg>
        <img
          className="fazero-loader-logo"
          src={fazeroLogoSymbol}
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="async"
        />
      </div>
      <span className="fazero-loader-name">FAZERO</span>
      <span className="fazero-loader-brand-subtitle">INTERNATIONAL</span>
      <span className="fazero-loader-label">{label}</span>
    </div>
  );
}

function InitialLoaderDismissal() {
  useEffect(() => {
    const removeInitialLoader = () => {
      document.getElementById("fazero-preloader")?.remove();
    };

    // This effect runs after hydration. Wait for the initial document's
    // non-lazy resources as well, unless the browser load event already fired.
    if (document.readyState === "complete") {
      removeInitialLoader();
      return;
    }

    window.addEventListener("load", removeInitialLoader, { once: true });
    return () => window.removeEventListener("load", removeInitialLoader);
  }, []);

  return null;
}

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        <style>{fazeroLoaderCriticalCss}</style>
      </head>
      <body>
        {/* Static HTML + inline CSS/SVG: works before React JavaScript loads. */}
        <div
          id="fazero-preloader"
          role="status"
          aria-live="polite"
          aria-label="Loading Fazero website"
        >
          <LoaderMark label="Loading website" />
        </div>
        {children}
        <InitialLoaderDismissal />
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <PageShell><Outlet /></PageShell>
      <GlobalLoadingOverlay />
    </QueryClientProvider>
  );
}
