"use client";

import { LlmProviderToggle } from "@/components/llm-provider-toggle";
import { useAppMotion } from "@/components/app-motion";
import { cn } from "@/lib/utils";
import * as Dialog from "@radix-ui/react-dialog";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Dumbbell,
  Home,
  Keyboard,
  MessageCircle,
  Moon,
  MoreHorizontal,
  Pause,
  Play,
  Sun,
  Swords,
  Trophy,
  User,
  Utensils,
  Watch,
  X,
} from "lucide-react";
import { useTheme } from "next-themes";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const NAV_ITEMS = [
  { href: "/", label: "Today", icon: Home },
  { href: "/weekly", label: "Trends", icon: CalendarDays },
  { href: "/training", label: "Training", icon: Dumbbell },
  { href: "/nutrition", label: "Nutrition", icon: Utensils },
  { href: "/competitions", label: "Competitions", icon: Trophy },
  { href: "/chat", label: "Coach", icon: MessageCircle },
  { href: "/garmin", label: "Garmin", icon: Watch },
  { href: "/profile", label: "Profile", icon: User },
];

const DOCK_ITEMS = [
  NAV_ITEMS[0],
  NAV_ITEMS[2],
  NAV_ITEMS[3],
  NAV_ITEMS[5],
];
const MORE_ITEMS = NAV_ITEMS.filter(
  (item) => !DOCK_ITEMS.some((dockItem) => dockItem.href === item.href),
);

export function Sidebar({
  collapsed,
  onCollapsedChange,
}: {
  collapsed: boolean;
  onCollapsedChange: (value: boolean) => void;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const shortcutsOpener = useRef<HTMLElement | null>(null);
  const mainNav = useRef<HTMLElement>(null);
  const { resolvedTheme, setTheme } = useTheme();
  const { enabled: motionEnabled, reduced: reducedMotion, toggle: toggleMotion } = useAppMotion();
  const motionLabel = reducedMotion ? "Animations reduced by system" : motionEnabled ? "Pause animations" : "Resume animations";
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setMobileOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  useEffect(() => setMobileOpen(false), [pathname]);

  useEffect(() => {
    function handleShortcut(event: KeyboardEvent) {
      if (event.defaultPrevented || event.repeat || event.isComposing ||
          !event.altKey || !event.shiftKey || event.ctrlKey || event.metaKey) return;
      if (event.target instanceof HTMLElement && (
        event.target.isContentEditable || event.target.closest('input, textarea, select, [role="textbox"], [role="combobox"]')
      )) return;
      if (document.querySelector('[role="dialog"], [role="alertdialog"], [role="menu"]')) return;
      if (event.code === "KeyK") {
        event.preventDefault();
        openShortcuts(document.activeElement);
        return;
      }
      const index = /^Digit([1-8])$/.exec(event.code)?.[1];
      if (!index) return;
      const item = NAV_ITEMS[Number(index) - 1];
      event.preventDefault();
      // Use the same link as the sidebar so the unsaved-changes guard sees the click.
      mainNav.current?.querySelector<HTMLAnchorElement>(`a[href="${item.href}"]`)?.click();
    }
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  function openShortcuts(opener: Element | null) {
    shortcutsOpener.current = opener instanceof HTMLElement ? opener : null;
    setShortcutsOpen(true);
  }

  function toggleTheme() {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  }

  return (
    <>
      <Dialog.Root open={mobileOpen} onOpenChange={setMobileOpen}>
        <nav
          aria-label="Mobile navigation"
          data-mobile-dock="true"
          className="workspace-nav fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-40 mx-auto grid max-w-md grid-cols-5 gap-1 rounded-xl border border-border bg-card p-1 shadow-md lg:hidden"
        >
          {DOCK_ITEMS.map((item) => {
            const active = pathname === item.href || (item.href === "/chat" && pathname.startsWith("/chat/"));
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex min-h-12 min-w-0 flex-col items-center justify-center gap-1 rounded-xl text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                  active
                    ? "bg-accent/10 text-accent"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                <item.icon
                  aria-hidden="true"
                  className="h-5 w-5"
                  strokeWidth={1.5}
                />
                {item.label}
              </Link>
            );
          })}
          <Dialog.Trigger asChild>
            <button
              aria-label="More navigation and settings"
              className={cn(
                "flex min-h-12 flex-col items-center justify-center gap-1 rounded-xl text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                mobileOpen || MORE_ITEMS.some((item) => pathname === item.href)
                  ? "bg-accent/10 text-accent"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              <MoreHorizontal
                aria-hidden="true"
                className="h-5 w-5"
                strokeWidth={1.5}
              />
              More
            </button>
          </Dialog.Trigger>
        </nav>
        <Dialog.Portal>
          <Dialog.Overlay data-sheet-overlay className="fixed inset-0 z-50 bg-black/50 lg:hidden" />
          <Dialog.Content data-sheet className="fixed inset-x-0 bottom-0 z-50 mx-auto max-h-[85dvh] max-w-lg overflow-y-auto overscroll-contain rounded-t-3xl border border-border bg-card px-5 pt-5 pb-[calc(1.5rem+env(safe-area-inset-bottom))] shadow-xl focus:outline-none lg:hidden">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <Dialog.Title className="text-lg font-semibold">
                  Workspace
                </Dialog.Title>
                <Dialog.Description className="mt-1 text-sm text-muted-foreground">
                  Plan your week and manage your settings.
                </Dialog.Description>
              </div>
              <Dialog.Close
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-muted-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                aria-label="Close navigation"
              >
                <X aria-hidden="true" className="h-5 w-5" />
              </Dialog.Close>
            </div>
            <nav
              aria-label="More navigation"
              className="workspace-nav grid grid-cols-2 gap-2"
            >
              {MORE_ITEMS.map((item) => {
                const active = pathname === item.href;
                return (
                  <Dialog.Close asChild key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex min-h-16 items-center gap-3 rounded-lg px-3 py-4 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                        active
                          ? "bg-accent/10 text-accent"
                          : "bg-muted/60 text-foreground hover:bg-muted",
                      )}
                    >
                      <item.icon
                        aria-hidden="true"
                        className="h-5 w-5 shrink-0"
                        strokeWidth={1.5}
                      />
                      {item.label}
                    </Link>
                  </Dialog.Close>
                );
              })}
            </nav>
            <div className="mt-5 space-y-4 border-t border-border pt-4">
              <button
                onClick={toggleTheme}
                className="flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-sm font-medium hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Sun aria-hidden="true" className="h-5 w-5 dark:hidden" />
                <Moon
                  aria-hidden="true"
                  className="hidden h-5 w-5 dark:block"
                />
                Change color theme
              </button>
              <button
                onClick={toggleMotion}
                disabled={reducedMotion}
                aria-pressed={motionEnabled}
                className="flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-sm font-medium hover:bg-muted disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {motionEnabled ? <Pause aria-hidden="true" className="h-5 w-5" /> : <Play aria-hidden="true" className="h-5 w-5" />}
                {motionLabel}
              </button>
              <button
                type="button"
                onClick={(event) => openShortcuts(event.currentTarget)}
                className="flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-sm font-medium hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Keyboard aria-hidden="true" className="h-5 w-5" />
                Keyboard shortcuts
              </button>
              <div className="px-3 [&_button]:min-h-11">
                <LlmProviderToggle />
              </div>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      {/* Desktop sidebar */}
      <aside
        className={cn(
          "hidden lg:flex flex-col fixed inset-y-0 left-0 z-40 border-r border-border bg-card",
          collapsed ? "w-[4.5rem]" : "w-52",
        )}
      >
        {/* Logo */}
        <div
          className={cn(
            "flex items-center h-20 shrink-0 gap-3",
            collapsed ? "justify-center px-2" : "px-5",
          )}
        >
          <span aria-hidden="true" className="workspace-mark"><Swords className="size-[18px]" /></span>
          {!collapsed && (
            <span className="text-lg font-bold tracking-tight" translate="no">FencingCoach</span>
          )}
        </div>

        {/* Nav */}
        <nav ref={mainNav} aria-label="Main navigation" className="workspace-nav flex-1 flex flex-col gap-1 px-3 py-4 overflow-y-auto">
          {NAV_ITEMS.map((item, index) => {
            const active = pathname === item.href || (item.href === "/chat" && pathname.startsWith("/chat/"));

            return (
              <Link
                key={item.href}
                href={item.href}
                title={collapsed ? item.label : undefined}
                aria-keyshortcuts={`Alt+Shift+${index + 1}`}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "group relative flex h-10 items-center rounded-xl text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent",
                  collapsed ? "justify-center px-2" : "gap-3 px-3",
                  active
                    ? "bg-accent/10 text-accent"
                    : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                )}
              >
                {active && (
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-accent" />
                )}
                <item.icon className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                <span className={collapsed ? "sr-only" : undefined}>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Bottom: LLM provider toggle + theme toggle + collapse */}
        <div className="border-t border-border p-3 shrink-0 space-y-3">
          {!collapsed && <LlmProviderToggle />}
          <div
            className={cn(
              "flex items-center",
              collapsed ? "flex-col gap-2" : "justify-between",
            )}
          >
            {collapsed && <LlmProviderToggle collapsed />}
            <button
              className="h-11 w-11 inline-flex items-center justify-center rounded-xl text-muted-foreground hover:bg-muted hover:text-foreground transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              onClick={toggleTheme}
              title="Toggle theme"
              aria-label="Change color theme"
            >
              <Sun className="h-4 w-4 dark:hidden" />
              <Moon className="hidden h-4 w-4 dark:block" />
            </button>
            <button
              className="h-11 w-11 inline-flex items-center justify-center rounded-xl text-muted-foreground hover:bg-muted hover:text-foreground transition-colors duration-150 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              onClick={toggleMotion}
              disabled={reducedMotion}
              aria-pressed={motionEnabled}
              title={motionLabel}
              aria-label={motionLabel}
            >
              {motionEnabled ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Keyboard shortcuts"
              aria-keyshortcuts="Alt+Shift+K"
              title="Keyboard shortcuts (Alt+Shift+K)"
              onClick={(event) => openShortcuts(event.currentTarget)}
            >
              <Keyboard aria-hidden="true" />
            </Button>
            <button
              className="h-11 w-11 inline-flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              onClick={() => onCollapsedChange(!collapsed)}
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              {collapsed ? (
                <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
              ) : (
                <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>
      </aside>
      <Dialog.Root open={shortcutsOpen} onOpenChange={setShortcutsOpen}>
        <DialogContent onCloseAutoFocus={(event) => {
          event.preventDefault();
          shortcutsOpener.current?.focus();
        }}>
          <DialogHeader>
            <DialogTitle>Keyboard shortcuts</DialogTitle>
            <DialogDescription>Shortcuts are paused while you edit a field or have a menu or dialog open.</DialogDescription>
          </DialogHeader>
          <dl className="divide-y divide-border text-sm">
            {[...NAV_ITEMS.map(({ label }, index) => [label, index + 1]), ["Keyboard shortcuts", "K"]].map(([label, key]) => (
              <div key={label} className="flex items-center justify-between gap-2 py-2">
                <dt>{label}</dt>
                <dd><kbd className="rounded border border-border bg-muted px-2 py-1">Alt + Shift + {key}</kbd></dd>
              </div>
            ))}
          </dl>
        </DialogContent>
      </Dialog.Root>
    </>
  );
}
