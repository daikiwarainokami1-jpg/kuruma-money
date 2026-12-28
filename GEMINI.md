# Project AI Operating Rules (Google 2026 Best Practices)

このリポジトリでの開発・SEO改善・記事執筆・自動化では、Google公式「70 of our most helpful tips and prompts of 2026」に基づく以下の基準を常時適用すること（詳細はカスタムスキル `google-ai-best-practices-2026` を参照）。

1. **Gemini API 実装は Docs MCP + Agent Skills を必須併用**: Gemini API / SDK の実装・修正時は記憶に頼らず `gemini-api` MCP (`gemini_search_docs`, `gemini_get_doc`) と公式 Agent Skills (`gemini-api-dev` 等) を必ず参照する。
2. **ファイルスライシングによる最小コンテキスト送信**: PDF・Office文書・音声・動画を Gemini API に渡す際は、必要なページ・範囲・区間のみを指定しトークン消費とノイズを抑える。
3. **出典明記＆比較表による意思決定支援**: SEO記事・車種データ・試算ロジックでは一次ソースや実測根拠を重視し、読者が判断しやすい具体的な数値と比較表を用いる。
4. **定型手順の Skill 化＆Markdown 標準化**: 繰り返し使うプロンプト・手順はスキル化し、週次SEOレポートや仕様はクリーンな Markdown (`.md`) で構造化する。
5. **重要操作の安全ゲート（Human-in-the-loop）**: 調査・下書き・テスト・PR作成は自律実行し、広告タグ・検証トークン・アフィリエイト設定の破壊や未検証の本番変更を防ぐ。
