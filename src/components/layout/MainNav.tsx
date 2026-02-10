"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Box, Sun, Moon, Languages } from "lucide-react";
import { motion } from "framer-motion";
import { useTheme } from "@/lib/theme";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export default function MainNav() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const { locale, setLocale, t } = useI18n();

  const isRecap = pathname.startsWith("/recaps");

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl"
    >
      <nav className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2 text-foreground transition-colors hover:text-primary"
        >
          <Box className="h-5 w-5 text-primary" />
          <span className="text-sm font-semibold tracking-tight">
            Cubo Recap
          </span>
        </Link>

        <div className="flex items-center gap-1">
          {isRecap && (
            <Link
              href="/"
              className="rounded-md px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {t("nav.timeline")}
            </Link>
          )}

          {/* Language toggle */}
          <button
            onClick={() => setLocale(locale === "es" ? "en" : "es")}
            className="flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
            title={locale === "es" ? "Switch to English" : "Cambiar a Español"}
          >
            <Languages className="h-3.5 w-3.5" />
            <span className="uppercase">{locale}</span>
          </button>

          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            className={cn(
              "flex h-8 w-8 items-center justify-center rounded-md transition-colors",
              "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
            )}
            title={theme === "dark" ? t("theme.light") : t("theme.dark")}
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>
        </div>
      </nav>
    </motion.header>
  );
}
