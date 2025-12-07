# Eleventy + Nunjucks + Vite スターターセット

Vite環境でEleventyとNunjucksを使用した静的HTML生成のスターターセットです。

## 特徴

- **Eleventy**: 静的サイトジェネレーター
- **Nunjucks**: テンプレートエンジン（`.njk`と`.twig`拡張子をサポート）
- **Vite**: ビルドツール（`eleventy-plugin-vite`で統合）
- **ハッシュなし**: ビルドファイルにハッシュが付かない（CMS化に対応）

## ディレクトリ構造

```
.
├── src/
│   ├── _layouts/       # レイアウトファイル
│   ├── _includes/      # インクルードファイル
│   ├── css/            # CSSファイル（Viteで処理）
│   ├── js/             # JavaScriptファイル（Viteで処理）
│   └── *.njk, *.twig   # テンプレートファイル
├── _site/              # ビルド出力（Eleventy + Vite）
│   ├── assets/
│   │   ├── css/        # ビルドされたCSS
│   │   └── js/         # ビルドされたJS
│   └── *.html          # 生成されたHTMLファイル
├── public/             # ビルド対象外の静的ファイル
├── .eleventy.config.js # Eleventy設定
├── vite.config.js      # Vite設定
└── package.json
```

## セットアップ

```bash
# 依存関係のインストール
npm install

# 開発サーバーの起動（HMR対応）
npm run dev

# 本番ビルド
npm run build

# プレビュー（ビルド後の確認）
npm run preview
```

### 開発時の動作

`eleventy-plugin-vite`を使用しているため、開発サーバー起動時に：
- Eleventyの開発サーバーが起動
- Viteがミドルウェアとして統合され、HMR（Hot Module Replacement）が有効
- JavaScriptとCSSの変更が自動的にブラウザに反映されます

## 使用方法

### テンプレートファイル

- `.njk`拡張子: Nunjucksテンプレートとして処理されます
- `.twig`拡張子: 同様にNunjucksテンプレートとして処理されます

### CSS

`src/css/main.css`にBEM構成でCSSを記述します。`modern-normalize`は自動的にインポートされます。

### JavaScript

`src/js/main.js`にJavaScriptを記述します。Viteでビルドされ、`_site/assets/js/main.js`に出力されます。

## ビルド出力

- CSS: `_site/assets/css/main.css`
- JS: `_site/assets/js/main.js`
- HTML: `_site/`ディレクトリに出力されます

すべてのファイル名にハッシュが付かないため、CMS化にも対応できます。

**注意**: `src`ディレクトリのみがソースファイルとして処理され、出力は`_site`ディレクトリに統一されます。`README.md`などのルートファイルは`.eleventyignore`で無視されます。

## 技術スタック

- [Eleventy](https://www.11ty.dev/) - 静的サイトジェネレーター
- [Nunjucks](https://mozilla.github.io/nunjucks/) - テンプレートエンジン
- [Vite](https://vitejs.dev/) - ビルドツール
- [eleventy-plugin-vite](https://github.com/11ty/eleventy-plugin-vite) - EleventyとViteの統合プラグイン
- [modern-normalize](https://github.com/sindresorhus/modern-normalize) - CSSリセット

