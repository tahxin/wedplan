"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useSession, signOut } from "@/lib/auth-client";
import { clearAuthTokenCache } from "@/lib/api";
import { toast } from "sonner";
import { Menu, X, ChevronDown, LogOut, LayoutDashboard, Settings } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const NAV = [
  { label: "Venues & vendors", href: "/services" },
  { label: "By category", href: "/#categories" },
  { label: "For vendors", href: "/sign-up" },
];

export function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, isPending } = useSession();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentSearch, setCurrentSearch] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => { setCurrentSearch(window.location.search); }, [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const currentPath = `${pathname}${currentSearch}`;
  const isAuthRoute = pathname.startsWith("/sign-in") || pathname.startsWith("/sign-up");
  const authHref = (base: "/sign-in" | "/sign-up") =>
    !isAuthRoute && currentPath ? `${base}?callbackUrl=${encodeURIComponent(currentPath)}` : base;

  const user = session?.user as
    | { id: string; name: string; email: string; image?: string | null; role?: "customer" | "vendor" | "admin"; subscriptionPlan?: "free" | "premium" }
    | undefined;

  const handleSignOut = async () => {
    try {
      clearAuthTokenCache();
      await signOut();
      clearAuthTokenCache();
      toast.success("Signed out successfully");
      window.location.assign("/sign-in");
    } catch {
      clearAuthTokenCache();
      toast.error("Failed to sign out");
    }
  };

  const role = user?.role || "customer";
  const dashboardHref = role === "admin" ? "/dashboard/admin" : role === "vendor" ? "/dashboard/vendor" : "/dashboard/customer";
  const getInitials = (name?: string) => (name ? name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase() : "U");

  return (
    <header className={`sticky top-0 z-50 w-full bg-white transition-shadow ${scrolled ? "shadow-[0_1px_0_rgba(0,0,0,0.08)]" : "shadow-[0_1px_0_rgba(0,0,0,0.06)]"}`}>
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="font-serif text-[2rem] leading-none tracking-[-0.04em] text-[#161616]">
            wedplan<span className="text-primary">.</span>
          </span>
          <span className="ml-1 hidden rounded-full border border-[#e8e4df] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6b6b6b] sm:inline-flex">
            New York
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-[15px] transition-colors hover:text-[#161616] ${
                pathname === item.href || (item.href === "/services" && pathname.startsWith("/services"))
                  ? "text-[#161616]"
                  : "text-[#4a4a4a]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {isPending ? (
            <div className="h-9 w-24 animate-pulse rounded-full bg-[#f7f5f2]" />
          ) : user ? (
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-2 rounded-full border border-[#d9d4ce] bg-white py-1.5 pl-1.5 pr-3 text-sm text-[#161616] transition-colors hover:border-[#161616] focus:outline-none">
                <Avatar className="h-7 w-7">
                  <AvatarImage src={user.image || ""} alt={user.name || "User"} />
                  <AvatarFallback className="bg-[#fbeaf1] text-[11px] font-semibold text-primary">{getInitials(user.name)}</AvatarFallback>
                </Avatar>
                <span className="max-w-[120px] truncate font-medium">{user.name.split(" ")[0]}</span>
                <ChevronDown className="h-4 w-4 text-[#6b6b6b]" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="mt-2 w-60 rounded-xl border-[#e8e4df] bg-white p-1.5 shadow-lg">
                <DropdownMenuLabel className="px-3 py-2.5 font-normal">
                  <div className="space-y-1">
                    <p className="truncate text-sm font-semibold text-[#161616]">{user.name}</p>
                    <p className="truncate text-xs text-[#6b6b6b]">{user.email}</p>
                    <p className="pt-0.5 text-[11px] font-medium uppercase tracking-[0.14em] text-primary">
                      {role}{user.subscriptionPlan === "premium" ? " · Premium" : ""}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => router.push(dashboardHref)} className="cursor-pointer rounded-lg">
                  <LayoutDashboard className="mr-2 h-4 w-4" /> Dashboard
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => router.push(`${dashboardHref}/settings`)} className="cursor-pointer rounded-lg">
                  <Settings className="mr-2 h-4 w-4" /> Profile settings
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleSignOut} className="cursor-pointer rounded-lg text-[#c0392b] focus:text-[#c0392b]">
                  <LogOut className="mr-2 h-4 w-4" /> Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Link href={authHref("/sign-in")} className="inline-flex h-10 items-center rounded-full border border-[#161616] px-5 text-sm font-semibold text-[#161616] transition-colors hover:bg-[#161616] hover:text-white">
                Log in
              </Link>
              <Link href={authHref("/sign-up")} className="inline-flex h-10 items-center rounded-full bg-[#161616] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#333]">
                Sign up
              </Link>
            </>
          )}
        </div>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#d9d4ce] text-[#161616] md:hidden"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-[#ece8e3] bg-white px-5 pb-6 pt-4 md:hidden">
          <nav className="flex flex-col">
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setMobileMenuOpen(false)} className="border-b border-[#f0ece8] py-3 text-[15px] text-[#161616]">
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-5 flex flex-col gap-3">
            {user ? (
              <>
                <Link href={dashboardHref} onClick={() => setMobileMenuOpen(false)} className="inline-flex h-11 items-center justify-center rounded-full bg-[#161616] px-5 text-sm font-semibold text-white">Dashboard</Link>
                <button onClick={() => { setMobileMenuOpen(false); handleSignOut(); }} className="inline-flex h-11 items-center justify-center rounded-full border border-[#d9d4ce] px-5 text-sm font-semibold text-[#161616]">Sign out</button>
              </>
            ) : (
              <>
                <Link href={authHref("/sign-up")} onClick={() => setMobileMenuOpen(false)} className="inline-flex h-11 items-center justify-center rounded-full bg-[#161616] px-5 text-sm font-semibold text-white">Sign up</Link>
                <Link href={authHref("/sign-in")} onClick={() => setMobileMenuOpen(false)} className="inline-flex h-11 items-center justify-center rounded-full border border-[#161616] px-5 text-sm font-semibold text-[#161616]">Log in</Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
