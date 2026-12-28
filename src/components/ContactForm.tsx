"use client";

import { useState } from "react";
import { SITE_CONFIG } from "@/config/site";

const CATEGORIES = [
  "シミュレーターの計算結果・不具合報告",
  "追加してほしい車種・タイヤサイズのリクエスト",
  "記事・解説内容に関するご質問・修正依頼",
  "広告掲載・取材・その他のお問い合わせ",
];

export function ContactForm() {
  const [name, setName] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    setSubmitted(true);
  };

  const issueTitle = encodeURIComponent(`[${category}] ${name || "読者より"}`);
  const issueBody = encodeURIComponent(
    `カテゴリ: ${category}\nお名前(任意): ${name || "匿名"}\n\nお問い合わせ内容:\n${message}`
  );
  const issueUrl = `${SITE_CONFIG.contactUrl}/new?title=${issueTitle}&body=${issueBody}`;

  return (
    <form onSubmit={handleSubmit} className="km-bento space-y-5 p-6 sm:p-8">
      <div>
        <label htmlFor="contact-category" className="block text-xs font-extrabold text-slate-800">
          お問い合わせ種別
        </label>
        <select
          id="contact-category"
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            setSubmitted(false);
          }}
          className="mt-2 min-h-[44px] w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-bold text-slate-950 transition-colors focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="contact-name" className="block text-xs font-extrabold text-slate-800">
          お名前・ニックネーム（任意）
        </label>
        <input
          id="contact-name"
          type="text"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setSubmitted(false);
          }}
          placeholder="例：くるま太郎"
          className="mt-2 min-h-[44px] w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-950 transition-colors focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
        />
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-xs font-extrabold text-slate-800">
          お問い合わせ内容（必須）
        </label>
        <textarea
          id="contact-message"
          required
          rows={5}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            setSubmitted(false);
          }}
          placeholder="追加してほしい車種名・タイヤサイズや、記事・計算結果に関するご指摘などをご記入ください。"
          className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm text-slate-950 transition-colors focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
        />
      </div>

      <button
        type="submit"
        className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#0b1324] px-6 py-3 text-sm font-extrabold text-white shadow-sm transition-colors hover:bg-[#172a46] cursor-pointer"
      >
        送信内容を確認する
      </button>

      {submitted && (
        <div className="rounded-2xl border border-emerald-300 bg-emerald-50/90 p-5 text-sm text-slate-800">
          <p className="font-extrabold text-emerald-900">お問い合わせ内容を作成しました</p>
          <p className="jp-lead mt-1.5 text-xs leading-relaxed text-slate-700">
            当サイトではスパム防止および対応履歴の透明性のため、GitHubの受付窓口にて内容を受領しております。下のボタンから入力内容が引き継がれた送信画面を開き、送信を完了してください（通常2〜3営業日以内に確認いたします）。
          </p>
          <a
            href={issueUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-5 py-2.5 text-xs font-extrabold text-white shadow-sm transition-all hover:brightness-105"
          >
            受付窓口で内容を送信する →
          </a>
        </div>
      )}
    </form>
  );
}
