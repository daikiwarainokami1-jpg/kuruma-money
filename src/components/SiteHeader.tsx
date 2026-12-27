"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE_CONFIG, TOOLS } from "@/config/site";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="km-glass sticky top-0 z-40">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="group flex shrink-0 items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#0b1324] to-[#0f3a5c] text-sm font-extrabold tracking-tight text-white shadow-sm transition-transform group-hover:scale-105">
            車¥
          </span>
          <div className="leading-tight">
            <span className="block text-base font-extrabold tracking-tight text-slate-950">
              {SITE_CONFIG.name}
            </span>
            <span className="hidden text-[11px] font-semibold text-slate-500 sm:block">
              車のお金・買い替え・タイヤ計算
            </span>
          </div>
        </Link>

        <nav
          aria-label="主要シミュレーター"
          className="hidden items-center gap-1 rounded-2xl bg-slate-900/[0.04] p-1 lg:flex"
        >
          {TOOLS.map((tool) => {
            const active = pathname === tool.href;
            return (
              <Link
                key={tool.slug}
                href={tool.href}
                className={`rounded-xl px-3 py-2 text-xs font-bold transition-all ${
                  active
                    ? "bg-[#0b1324] text-white shadow-sm"
                    : "text-slate-600 hover:bg-white hover:text-slate-950"
                }`}
              >
                {tool.shortTitle}
              </Link>
            );
          })}
          <Link
            href="/cars"
            className={`rounded-xl px-3 py-2 text-xs font-bold transition-all ${
              pathname.startsWith("/cars")
                ? "bg-[#0b1324] text-white shadow-sm"
                : "text-slate-600 hover:bg-white hover:text-slate-950"
            }`}
          >
            車種別ガイド
          </Link>
          <Link
            href="/guides"
            className={`rounded-xl px-3 py-2 text-xs font-bold transition-all ${
              pathname.startsWith("/guides")
                ? "bg-[#0b1324] text-white shadow-sm"
                : "text-slate-600 hover:bg-white hover:text-slate-950"
            }`}
          >
            解説コラム
          </Link>
        </nav>

        <Link
          href="/tools/replace-vs-keep"
          className="shrink-0 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-3.5 py-2 text-xs font-extrabold text-white shadow-sm transition-all hover:brightness-105 lg:hidden"
        >
          試算する
        </Link>
      </div>

      {/* Mobile horizontal quick nav */}
      <div className="flex gap-1.5 overflow-x-auto border-t border-slate-200/70 px-4 py-2 lg:hidden">
        {TOOLS.map((tool) => {
          const active = pathname === tool.href;
          return (
            <Link
              key={tool.slug}
              href={tool.href}
              className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${
                active
                  ? "bg-[#0b1324] text-white shadow-sm"
                  : "bg-white/90 text-slate-700 ring-1 ring-slate-200/80 hover:bg-slate-100"
              }`}
            >
              {tool.shortTitle}
            </Link>
          );
        })}
        <Link
          href="/cars"
          className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${
            pathname.startsWith("/cars")
              ? "bg-[#0b1324] text-white shadow-sm"
              : "bg-white/90 text-slate-700 ring-1 ring-slate-200/80 hover:bg-slate-100"
          }`}
        >
          車種別ガイド
        </Link>
        <Link
          href="/guides"
          className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${
            pathname.startsWith("/guides")
              ? "bg-[#0b1324] text-white shadow-sm"
              : "bg-white/90 text-slate-700 ring-1 ring-slate-200/80 hover:bg-slate-100"
          }`}
        >
          解説コラム
        </Link>
      </div>
    </header>
  );
}
