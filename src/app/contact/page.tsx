import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "お問い合わせ",
  description:
    "クルマネ（KurumaMoney）への車種追加リクエスト、計算結果・記事内容に関するお問い合わせ窓口です。",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <nav aria-label="パンくずリスト" className="mb-4 text-xs text-slate-600">
        <ol className="flex items-center gap-1.5">
          <li>
            <Link href="/" className="font-semibold hover:text-slate-950 hover:underline">
              トップ
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="font-bold text-slate-900">お問い合わせ</li>
        </ol>
      </nav>

      <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
        お問い合わせ
      </h1>
      <p className="jp-lead mt-3 text-sm leading-relaxed text-slate-600">
        {SITE_CONFIG.name}
        をご利用いただきありがとうございます。シミュレーターの動作不具合、追加してほしい車種・タイヤサイズのリクエスト、記事内容の修正依頼や広告掲載のご相談は下記フォームよりお寄せください。
      </p>

      <div className="mt-7">
        <ContactForm />
      </div>

      <section className="km-bento mt-8 p-5 text-xs leading-relaxed text-slate-600 sm:p-6">
        <h2 className="text-sm font-extrabold text-slate-950">お問い合わせ前のご注意</h2>
        <ul className="mt-2 space-y-1.5">
          <li>
            ・個別の車両に対する車検適合の最終判定や、金融機関のローン審査可否・買取査定額の保証については当サイトではお答えできかねます。必ず最寄りの整備工場・ディーラー・各事業者へ直接ご確認ください。
          </li>
          <li>
            ・いただいた個人情報・お問い合わせ内容は、回答およびサイト改善の目的以外には使用いたしません（詳細は{" "}
            <Link href="/privacy" className="font-bold text-emerald-700 underline">
              プライバシーポリシー
            </Link>
            をご確認ください）。
          </li>
        </ul>
      </section>
    </div>
  );
}
