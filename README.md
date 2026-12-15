# クルマネ（KurumaMoney）— 車のお金・買い替え・タイヤ比較シミュレーター

中古車・買取 × パーツ・タイヤの実務知見をもとに作成した、車のお金シミュレーター集（Next.js App Router + TypeScript + Tailwind CSS）です。

## 搭載ツール（全4種）
1. **乗り続け vs 乗り換え 損益分岐点シミュレーター**（`/tools/replace-vs-keep`）
2. **タイヤサイズ・外径互換チェッカー ＆ 交換費用比較**（`/tools/tire-checker`）
3. **残クレ vs 銀行ローン vs ディーラーローン 総支払額比較**（`/tools/loan-compare`）
4. **ガソリン vs ハイブリッド vs EV 元が取れる年数比較**（`/tools/fuel-compare`）

---

## 無料公開手順（Vercel × GitHub・約5分）
1. [Vercel](https://vercel.com/) に GitHub アカウントで無料ログイン
2. **「Add New... → Project」** から `kuruma-money` リポジトリを Import
3. 設定はそのまま（Next.js 自動認識）で **「Deploy」** をクリック
4. 数分で `https://kuruma-money-xxxx.vercel.app` として世界へ公開されます（独自ドメインも後から無料接続可能）

---

## 収益化（アフィリエイト・AdSense）の有効化方法
ASP（A8.net / もしもアフィリエイト / バリューコマース等）で以下の案件に提携承認されたら、`src/config/monetization.ts` の `url` を貼って `enabled: true` に変えてプッシュするだけで、全ツールの結果下にPRボタンが自動表示されます。

- `carAppraisal`：車買取一括査定（乗り続け vs 乗り換えツール）
- `tireOnline`：タイヤ通販・取付予約（タイヤ互換チェッカー）
- `mycarLoan`：銀行系マイカーローン比較（残クレ比較ツール）
- `carInsurance`：自動車保険一括見積もり（ガソリン vs HV vs EV ツール）
