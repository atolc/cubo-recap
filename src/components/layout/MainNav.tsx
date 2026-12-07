"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Box, Sun, Moon, Languages } from "lucide-react";
import { Button, NavBar, Reveal } from "ues-ui";
import { useTheme } from "@/lib/theme";
import { useI18n } from "@/lib/i18n";
import { withBasePath } from "@/lib/utils";

export default function MainNav() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const { locale, setLocale, t } = useI18n();

  const isRecap = pathname.startsWith("/recaps");

  return (
    <Reveal variant="fade" className="fixed top-0 left-0 right-0 z-50">
      <NavBar
        homeHref={withBasePath("/")}
        className="border-b border-border/50 bg-background/80 backdrop-blur-xl"
        brand={
          <Link
            href="/"
            className="flex items-center gap-2 text-foreground transition-colors hover:text-primary"
          >
            <Box className="h-5 w-5 text-primary" />
            <span className="text-sm font-semibold tracking-tight">
              Cubo Recap
            </span>
          </Link>
        }
        links={
          isRecap
            ? [{ label: t("nav.timeline"), href: withBasePath("/") }]
            : undefined
        }
        linksClassName="hidden sm:flex"
        actions={
          <div className="flex items-center gap-1">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setLocale(locale === "es" ? "en" : "es")}
              title={locale === "es" ? "Switch to English" : "Cambiar a Español"}
            >
              <Languages className="h-3.5 w-3.5" />
              <span className="uppercase">{locale}</span>
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              onClick={toggleTheme}
              title={theme === "dark" ? t("theme.light") : t("theme.dark")}
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </Button>
          </div>
        }
      />
    </Reveal>
  );
}