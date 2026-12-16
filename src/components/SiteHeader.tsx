"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE_CONFIG, TOOLS } from "@/config/site";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0f2942] text-sm font-extrabold tracking-tight text-white">
            車¥
          </span>
          <div className="leading-tight">
            <span className="block text-base font-extrabold tracking-tight text-slate-900">
              {SITE_CONFIG.name}
            </span>
            <span className="hidden text-[11px] font-medium text-slate-500 sm:block">
              車のお金・買い替え・タイヤ計算
            </span>
          </div>
        </Link>

        <nav aria-label="主要シミュレーター" className="hidden items-center gap-1 lg:flex">
          {TOOLS.map((tool) => {
            const active = pathname === tool.href;
            return (
              <Link
                key={tool.slug}
                href={tool.href}
                className={`rounded-lg px-3 py-2 text-xs font-bold transition-colors ${
                  active
                    ? "bg-[#0f2942] text-white"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                {tool.shortTitle}
              </Link>
            );
          })}
          <Link
            href="/cars"
            className={`rounded-lg px-3 py-2 text-xs font-bold transition-colors ${
              pathname.startsWith("/cars")
                ? "bg-[#0f2942] text-white"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            車種別ガイド
          </Link>
          <Link
            href="/guides"
            className={`rounded-lg px-3 py-2 text-xs font-bold transition-colors ${
              pathname.startsWith("/guides")
                ? "bg-[#0f2942] text-white"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            解説コラム
          </Link>
        </nav>

        <Link
          href="/tools/replace-vs-keep"
          className="rounded-lg bg-[#0e7c5a] px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#0b6448] shrink-0 lg:hidden"
        >
          計算してみる
        </Link>
      </div>

      {/* Mobile horizontal quick nav */}
      <div className="flex gap-1.5 overflow-x-auto border-t border-slate-100 px-4 py-2 lg:hidden">
        {TOOLS.map((tool) => {
          const active = pathname === tool.href;
          return (
            <Link
              key={tool.slug}
              href={tool.href}
              className={`shrink-0 rounded-md px-2.5 py-1.5 text-xs font-bold transition-colors ${
                active
                  ? "bg-[#0f2942] text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {tool.shortTitle}
            </Link>
          );
        })}
        <Link
          href="/cars"
          className={`shrink-0 rounded-md px-2.5 py-1.5 text-xs font-bold transition-colors ${
            pathname.startsWith("/cars")
              ? "bg-[#0f2942] text-white"
              : "bg-slate-100 text-slate-700 hover:bg-slate-200"
          }`}
        >
          車種別ガイド
        </Link>
        <Link
          href="/guides"
          className={`shrink-0 rounded-md px-2.5 py-1.5 text-xs font-bold transition-colors ${
            pathname.startsWith("/guides")
              ? "bg-[#0f2942] text-white"
              : "bg-slate-100 text-slate-700 hover:bg-slate-200"
          }`}
        >
          解説コラム
        </Link>
      </div>
    </header>
  );
}
