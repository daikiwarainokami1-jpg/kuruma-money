# KurumaMoney（クルマネ）統一デザインシステム仕様書

**主軸（Primary Axis）**: Apple Human Interface Guidelines (HIG)  
**統合参照システム**: Material Design 3 / Microsoft Fluent 2 / IBM Carbon / Atlassian Design System / Ant Design  
**目的**: 曖昧な見た目の調整ではなく、全ページ・全コンポーネントで矛盾のない一貫したUI品質・操作性・アクセシビリティ（WCAG AA）を担保する。

---

## 1. 6大デザインシステムからの抽出ルールと比較・採用基準

| 領域 | 参照元 | 採用ルール（矛盾解消済み） |
| :--- | :--- | :--- |
| **操作性・階層・質感** | **Apple HIG（主軸）** | 最小タッチ領域 **44×44px**（スライダー・ボタン・入力欄）、フロストガラスヘッダー（`.km-glass`）、明確な視覚階層と余白の呼吸 |
| **レスポンシブ構造** | **Material Design 3** | 12カラム適応グリッド（Mobile 1列 / Tablet 2列 / Desktop 5:7 or 7:5）、スマホ下部スティッキー判定ドック |
| **トークン＆4px基準** | **Microsoft Fluent 2** | セマンティックCSS変数（`--bg`, `--surface`, `--ink`, `--brand`, `--accent`）、最小単位 **4px** |
| **構造化スペーシング** | **IBM Carbon** | コンポーネント内・セクション間のスペーシングを単一スケール（4/8/12/16/20/24/32/48px）に厳格統一 |
| **余白リズム・角丸** | **Atlassian** | カード間 `16px〜24px`、カード内 `20px〜24px`（`p-5`/`p-6`）、角丸は用途別3段階に固定 |
| **数値・データ表示** | **Ant Design** | `tabular-nums`（`.num`）でスライダー操作時の数値ブレ防止、比較テーブル・ダッシュボード型コックピット配置 |

---

## 2. デザイントークン（Single Source of Truth: `src/app/globals.css`）

### カラーパレット（WCAG AA 4.5:1以上を担保）
- **Canvas (`--bg`)**: `#f5f7fb` ＋ 淡いエメラルド／スカイのアンビエントメッシュ
- **Surface (`--surface` / `.km-bento`)**: `rgba(255, 255, 255, 0.94)` + `1px solid rgba(15, 23, 42, 0.08)`
- **Cockpit Dark Surface (`.km-cockpit`)**: Deep Midnight Navy (`#0b1324` → `#102138`) + 繊細なエメラルド／スカイ発光ハイライト（結論・判定カード専用）
- **Primary Ink (`--ink`)**: `#0b1220` (`slate-950`)
- **Secondary Ink (`--ink-secondary`)**: `#334155` (`slate-700`)
- **Muted Ink (`--ink-muted`)**: `#475569` (`slate-600`) ※白背景上で `text-slate-400` 等の低コントラスト文字は装飾以外で使用禁止
- **Primary Brand (`--brand`)**: `#0b1324`
- **Action / Positive Accent (`--accent`)**: `#059669` (`emerald-600` / テキストは `emerald-700`〜`emerald-800`)
- **Warning (`--warn`)**: `#b45309` (`amber-700`) / **Danger (`--danger`)**: `#b91c1c` (`rose-700`)

### スペーシングスケール（混在禁止・厳格4px/8px倍ルール）
- `4px (1)` / `8px (2)` / `12px (3)` / `16px (4)` / `20px (5)` / `24px (6)` / `32px (8)` / `40px (10)` / `48px (12)`
- **ページ最大幅**:
  - ツール・トップ・一覧ページ: `max-w-6xl` (`1152px`)
  - 記事・運営者情報・お問い合わせ・プライバシー: `max-w-3xl` (`768px`)

### 角丸（Border Radius）3段階ルール
- **Bentoカード / フォーム / 記事枠**: `rounded-[20px]`（`.km-bento`）
- **コックピット判定カード / ヒーロー**: `rounded-[22px]`〜`rounded-[28px]`（`.km-cockpit`）
- **ボタン・入力欄・セレクト**: `rounded-xl` (`12px`)
- **バッジ・プリセットチップ**: `rounded-full`（ピル型に統一。旧 `rounded` 四角バッジは廃止）

### タイポグラフィスケール
- **Page H1**: `text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-950`
- **Section H2**: `text-lg sm:text-2xl font-extrabold tracking-tight text-slate-950`
- **Card H3**: `text-base font-extrabold text-slate-950`
- **Body**: `text-sm sm:text-[15px] leading-relaxed text-slate-700`
- **Caption / Meta**: `text-xs font-semibold text-slate-600`（原則 `12px` 以上）
- **数値**: 必ず `.num`（`font-variant-numeric: tabular-nums`）を付与

---

## 3. コンポーネント標準仕様

1. **ヘッダー（`SiteHeader`）**: `.km-glass`（`backdrop-filter: saturate(180%) blur(18px)`）＋ピル型セグメントナビ。
2. **スライダー（`SliderField`）**: `.km-range-wrap`（タッチ領域確保）＋進捗グラデーション（`--pct`）＋`− / ＋`ステッパーボタン＋`:focus-visible`リング。
3. **判定パネル（全4シミュレーター）**: `.km-cockpit` をデスクトップでは `lg:sticky lg:top-24` で追従、モバイルでは下部ガラスドックを固定表示。
4. **現場アドバイス（`ProAdviceBox`）**: `.km-bento`＋ピル型ロールバッジ＋エメラルドドット。
5. **PRカード（`OfferCard` / `CarGearShelf`）**: 明確な`PR`ピルバッジ・エメラルド枠線・グラデーションCTAボタン・`rel="nofollow noopener noreferrer sponsored"`。
6. **フォーム（`ContactForm`）**: `.km-bento`＋`rounded-xl`入力欄＋`min-h-[44px]`送信ボタン＋エメラルドフォーカスリング。
