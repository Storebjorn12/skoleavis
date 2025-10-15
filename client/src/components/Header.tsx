import { Link } from "wouter";
import { Newspaper, Sun, Moon, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";

export default function Header() {
  const [isDark, setIsDark] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const isDarkMode = document.documentElement.classList.contains('dark');
    setIsDark(isDarkMode);
  }, []);

  const toggleTheme = () => {
    const newIsDark = !isDark;
    setIsDark(newIsDark);
    if (newIsDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2 hover-elevate active-elevate-2 rounded-md px-2 py-1 -ml-2">
            <Newspaper className="h-7 w-7 text-primary" />
            <span className="text-xl font-bold">Argus</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-sm font-medium hover:text-primary transition-colors" data-testid="link-home">
              Hjem
            </Link>
            <Link href="/nyheter" className="text-sm font-medium hover:text-primary transition-colors" data-testid="link-news">
              Nyheter
            </Link>
            <Link href="/sport" className="text-sm font-medium hover:text-primary transition-colors" data-testid="link-sports">
              Sport
            </Link>
            <Link href="/kultur" className="text-sm font-medium hover:text-primary transition-colors" data-testid="link-culture">
              Kultur
            </Link>
            <Link href="/meninger" className="text-sm font-medium hover:text-primary transition-colors" data-testid="link-opinions">
              Meninger
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <Button
              size="icon"
              variant="ghost"
              onClick={toggleTheme}
              data-testid="button-theme-toggle"
            >
              {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>

            <Button
              size="icon"
              variant="ghost"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className="md:hidden border-t py-4 flex flex-col gap-3">
            <Link href="/" className="text-sm font-medium hover:text-primary transition-colors" data-testid="link-home-mobile">
              Hjem
            </Link>
            <Link href="/nyheter" className="text-sm font-medium hover:text-primary transition-colors" data-testid="link-news-mobile">
              Nyheter
            </Link>
            <Link href="/sport" className="text-sm font-medium hover:text-primary transition-colors" data-testid="link-sports-mobile">
              Sport
            </Link>
            <Link href="/kultur" className="text-sm font-medium hover:text-primary transition-colors" data-testid="link-culture-mobile">
              Kultur
            </Link>
            <Link href="/meninger" className="text-sm font-medium hover:text-primary transition-colors" data-testid="link-opinions-mobile">
              Meninger
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
