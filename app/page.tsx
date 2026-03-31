import { Suspense, lazy } from "react";
import { Header } from "@/components/landing/header";
import { Hero } from "@/components/landing/hero";

// Lazy load non-critical sections (explicit default mapping for consistency)
const Features = lazy(() =>
  import("@/components/landing/features").then((m) => ({ default: m.default })),
);
const DashboardPreview = lazy(() =>
  import("@/components/landing/dashboard-preview").then((m) => ({ default: m.DashboardPreview })),
);
const Pricing = lazy(() =>
  import("@/components/landing/pricing").then((m) => ({ default: m.Pricing })),
);
const Footer = lazy(() =>
  import("@/components/landing/footer").then((m) => ({ default: m.Footer })),
);

// Loading fallback for lazy-loaded components
const SectionLoader = () => (
  <div className="py-24 sm:py-32 text-center">
    <div className="animate-pulse text-muted-foreground">Loading...</div>
  </div>
);

export default function Home() {
  return (
    <main className="min-h-screen bg-background overflow-hidden">
      <Header />
      <Hero />
      
      <Suspense fallback={<SectionLoader />}>
        <Features />
      </Suspense>
      
      <Suspense fallback={<SectionLoader />}>
        <DashboardPreview />
      </Suspense>

      <Suspense fallback={<SectionLoader />}>
        <Pricing />
      </Suspense>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </main>
  );
}