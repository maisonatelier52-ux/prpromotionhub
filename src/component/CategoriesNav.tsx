"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CATEGORY_LABELS } from "@/utils/siteConfig";
const links = [{ href: "/", label: "Home" }, ...Object.entries(CATEGORY_LABELS).map(([slug, label]) => ({ href: "/" + slug, label }))];
export default function CategoriesNav() {
  const pathname = usePathname().replace(/\/$/, "") || "/";
  return (
    <nav aria-label="Main categories" className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2 py-3 text-[12.5px]">
      {links.map((link) => {
        const isActive = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={isActive ? "page" : undefined}
            className={`uppercase tracking-wider transition-colors ${
              isActive
                ? "font-bold text-slate-950"
                : "font-semibold text-slate-500 hover:text-slate-950"
            }`}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
