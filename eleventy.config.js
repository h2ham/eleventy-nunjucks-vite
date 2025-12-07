import EleventyVitePlugin from '@11ty/eleventy-plugin-vite';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default function (eleventyConfig) {
  // Viteプラグインを追加（HMR対応）
  eleventyConfig.addPlugin(EleventyVitePlugin, {
    tempFolderName: '.11ty-vite',
    viteOptions: {
      clearScreen: false,
      appType: 'mpa',
      server: {
        mode: 'development',
        middlewareMode: true,
      },
      build: {
        mode: 'production',
        emptyOutDir: true,
        rollupOptions: {
          output: {
            entryFileNames: 'assets/js/[name].js',
            chunkFileNames: 'assets/js/[name].js',
            assetFileNames: (assetInfo) => {
              if (assetInfo.name && assetInfo.name.endsWith('.css')) {
                return 'assets/css/[name].css';
              }
              return 'assets/[name][extname]';
            },
          },
        },
        manifest: false,
        cssCodeSplit: false,
      },
      publicDir: false, // Eleventyのパススルーコピーを使用
      resolve: {
        alias: {
          '/src': resolve(__dirname, 'src'),
        },
      },
    },
  });

  // テンプレートフォーマットを設定（twigを含む）
  eleventyConfig.setTemplateFormats(['njk', 'html', 'md', 'twig']);

  // .twig拡張子をNunjucksとして処理
  eleventyConfig.addTemplateFormats('twig');
  eleventyConfig.addExtension('twig', {
    key: 'njk',
    compileOptions: {
      permalink: function(contents, inputPath) {
        return (data) => {
          // .twig → .html の変換
          return data.page.filePathStem + '.html';
        };
      },
    },
  });

  // 静的ファイルをパススルー
  eleventyConfig.addPassthroughCopy({ 'public': '/' });

  // ウォッチ対象を追加
  eleventyConfig.addWatchTarget('./src/css/');
  eleventyConfig.addWatchTarget('./src/js/');

  return {
    dir: {
      input: 'src',
      output: '_site',
      includes: '_includes',
      layouts: '_layouts',
    },
    markdownTemplateEngine: 'njk',
    htmlTemplateEngine: 'njk',
    dataTemplateEngine: 'njk',
  };
}

