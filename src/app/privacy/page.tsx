import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "プライバシーポリシー・免責事項",
  description:
    "クルマネ（KurumaMoney）における個人情報・Cookie・広告配信の取り扱いおよび免責事項について。",
};

export default function PrivacyPage() {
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
          <li className="font-bold text-slate-900">プライバシーポリシー・免責事項</li>
        </ol>
      </nav>

      <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
        プライバシーポリシー・免責事項
      </h1>
      <p className="mt-2 text-xs font-semibold text-slate-600">最終更新日：2026年12月14日</p>

      <div className="km-bento mt-8 space-y-6 p-6 text-sm leading-relaxed text-slate-700 sm:p-8">
        <section>
          <h2 className="text-base font-extrabold text-slate-950">1. シミュレーター入力データの扱い</h2>
          <p className="mt-2">
            {SITE_CONFIG.name}
            の各シミュレーターに入力された数値（車両価格・燃費・タイヤサイズ・ローン条件など）はすべてご利用のブラウザ内のみで計算され、当サイトのサーバーへ送信・保存されることはありません。
          </p>
        </section>

        <section>
          <h2 className="text-base font-extrabold text-slate-950">2. 広告配信およびアフィリエイトプログラムについて</h2>
          <p className="mt-2">
            当サイトでは、第三者配信の広告サービス（Google AdSense 等）およびアフィリエイトプログラム（A8.net、もしもアフィリエイト、バリューコマース、Amazonアソシエイト等）を利用する場合があります。
            広告配信事業者は、ユーザーの興味に応じた広告を表示するために Cookie を使用することがあります。Cookie の無効化はご利用ブラウザの設定または Google 広告設定より行えます。
          </p>
        </section>

        <section>
          <h2 className="text-base font-extrabold text-slate-950">3. アクセス解析について</h2>
          <p className="mt-2">
            当サイトはサービス改善のため、個人を特定しない形でアクセス統計情報を収集する場合があります。
          </p>
        </section>

        <section>
          <h2 className="text-base font-extrabold text-slate-950">4. 免責事項</h2>
          <p className="mt-2">
            当サイトのシミュレーション結果および解説記事は、一般的な計算式と目安に基づく参考情報です。実際の自動車税・車検費用・車検適合可否・買取査定額・ローン金利および審査条件は、車種・地域・時期・各事業者によって異なります。最終的な購入・売却・タイヤ交換・契約のご判断は、必ずディーラー・整備工場・金融機関等の専門家へご確認のうえ、ご自身の責任で行ってください。当サイトの利用により生じたいかなる損害についても一切の責任を負いかねます。
          </p>
        </section>
      </div>

      <div className="mt-8">
        <Link href="/" className="text-sm font-extrabold text-emerald-700 hover:underline">
          ← トップページへ戻る
        </Link>
      </div>
    </div>
  );
}
