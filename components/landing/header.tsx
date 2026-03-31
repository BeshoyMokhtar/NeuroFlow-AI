"use client";

import { memo, useCallback, useState, useRef, useEffect } from "react";
import { Menu, X, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

// Define the navigation link type
type NavLink = {
  label: string;
  href: string;
};

// Define the navigation links with explicit type
const navLinks: readonly NavLink[] = [
  { label: "Features", href: "#features" },
  { label: "Solutions", href: "#solutions" },
  { label: "Pricing", href: "#pricing" },
] as const;

// Memoized navigation link component to prevent unnecessary re-renders
const NavLink = memo(({ 
  href, 
  label, 
  onClick 
}: { 
  href: string; 
  label: string; 
  onClick: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
}) => {
  return (
    <a
      href={href}
      className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
      onClick={(e) => onClick(e, href)}
    >
      {label}
    </a>
  );
});

NavLink.displayName = "NavLink";

export const Header = memo(function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileMenuId = "mobile-navigation-menu";
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const menuEl = document.getElementById(mobileMenuId);
    const first = menuEl?.querySelector<HTMLElement>(
      'a[href], button:not([disabled])',
    );
    requestAnimationFrame(() => first?.focus());
  }, [mobileMenuOpen, mobileMenuId]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setMobileMenuOpen(false);
        requestAnimationFrame(() => menuButtonRef.current?.focus());
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = useCallback(
    (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      event.preventDefault();

      const target = document.querySelector(href);
      if (!target) return;

      const headerOffset = headerRef.current?.offsetHeight || 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });

      setMobileMenuOpen((prev) => {
        if (prev) {
          requestAnimationFrame(() => menuButtonRef.current?.focus());
        }
        return false;
      });
    },
    [],
  );

  const toggleMobileMenu = useCallback(() => {
    setMobileMenuOpen((prev) => {
      const next = !prev;
      if (!next) {
        requestAnimationFrame(() => menuButtonRef.current?.focus());
      }
      return next;
    });
  }, []);

  return (
    <header 
      ref={headerRef}
      className="fixed top-0 left-0 right-0 z-50 glass"
      style={{ willChange: "transform" }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo - Memoized to prevent re-renders */}
          <Logo />

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Desktop navigation">
            {navLinks.map((link: NavLink) => (
              <NavLink
                key={link.href}
                href={link.href}
                label={link.label}
                onClick={handleNavClick}
              />
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button 
              className="bg-primary text-primary-foreground hover:bg-primary/90 neon-glow font-semibold"
              aria-label="Get started with NeuroFlow AI"
            >
              Get Started
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            ref={menuButtonRef}
            type="button"
            className="md:hidden p-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-lg"
            onClick={toggleMobileMenu}
            aria-expanded={mobileMenuOpen}
            aria-controls={mobileMenuId}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile Menu with optimized rendering */}
        <MobileMenu 
          isOpen={mobileMenuOpen}
          id={mobileMenuId}
          navLinks={navLinks}
          onNavClick={handleNavClick}
        />
      </div>
    </header>
  );
});

// Memoized Logo component
const Logo = memo(() => (
  <div className="flex items-center gap-2">
    <div 
      className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 neon-glow"
      aria-hidden="true"
    >
      <Zap className="h-5 w-5 text-primary" />
    </div>
    <span className="font-serif text-xl font-bold text-foreground">
      NeuroFlow AI
    </span>
  </div>
));

Logo.displayName = "Logo";

// Define props type for MobileMenu
type MobileMenuProps = {
  isOpen: boolean;
  id: string;
  navLinks: readonly NavLink[];
  onNavClick: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
};

// Memoized Mobile Menu component
const MobileMenu = memo(({ 
  isOpen, 
  id, 
  navLinks, 
  onNavClick 
}: MobileMenuProps) => {
  if (!isOpen) return null;

  return (
    <nav
      id={id}
      className="md:hidden flex flex-col gap-4 py-4 border-t border-border/50"
      aria-label="Mobile navigation"
    >
      {navLinks.map((link: NavLink) => (
        <a
          key={link.href}
          href={link.href}
          className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary px-2 py-1"
          onClick={(e) => onNavClick(e, link.href)}
        >
          {link.label}
        </a>
      ))}
      <Button className="bg-primary text-primary-foreground hover:bg-primary/90 neon-glow font-semibold mt-2">
        Get Started
      </Button>
    </nav>
  );
});

MobileMenu.displayName = "MobileMenu";