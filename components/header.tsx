"use client";

import Link from "next/link";
import { Menu, Sparkles, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const navigationLinks = [
  { href: "/", label: "Home" },
  { href: "/components", label: "Components" },
];

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  function linkClassName(isActive: boolean) {
    return `rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95 visited:text-primary ${
      isActive ? "bg-primary !text-white" : "text-muted-foreground"
    }`;
  }

  return (
    <header className="w-full border-b border-border px-4 py-4 sm:px-6 lg:px-8">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-[1fr_auto] items-center sm:grid-cols-3">
        <Link
          href="/"
          aria-label="Vibe Code home"
          className="inline-flex w-fit items-center gap-2 rounded-md text-lg font-semibold tracking-tight transition-opacity hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:col-start-1"
        >
          <Sparkles aria-hidden="true" className="size-5 text-primary" />
          <span>Vibe Code</span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center justify-center gap-2 sm:col-start-2 sm:row-start-1 sm:gap-6 md:flex"
        >
          {navigationLinks.map(({ href, label }) => {
            const isActive = pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

            return (
              <Link key={href} href={href} aria-current={isActive ? "page" : undefined} className={linkClassName(isActive)}>
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center justify-self-end">
          <ThemeToggle />
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
          <SheetTrigger
            aria-label="Open navigation menu"
            className="inline-flex size-10 items-center justify-center rounded-md text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:hidden"
          >
            <Menu aria-hidden="true" className="size-5" />
          </SheetTrigger>
          <SheetContent
            side="right"
            showCloseButton={false}
            className="w-[min(85vw,24rem)] gap-0 border-l border-border bg-background p-0"
          >
            <SheetHeader className="flex-row items-center justify-between border-b border-border px-5 py-4">
              <div className="flex flex-col gap-1">
                <SheetTitle>Navigation</SheetTitle>
                <SheetDescription className="sr-only">Navigate to a page.</SheetDescription>
              </div>
              <SheetClose
                aria-label="Close navigation menu"
                className="inline-flex size-9 items-center justify-center rounded-md text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <X aria-hidden="true" className="size-5" />
              </SheetClose>
            </SheetHeader>
            <nav aria-label="Mobile navigation" className="flex flex-col gap-2 p-5">
              {navigationLinks.map(({ href, label }) => {
                const isActive = pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

                return (
                  <Link
                    key={href}
                    href={href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={linkClassName(isActive)}
                  >
                    {label}
                  </Link>
                );
              })}
            </nav>
          </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
