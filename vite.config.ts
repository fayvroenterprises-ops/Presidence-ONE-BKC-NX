import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import type {IncomingMessage, ServerResponse} from 'http';
import path from 'path';
import {defineConfig, type Plugin} from 'vite';

const TRAILING_SLASH_ROUTES = new Set([
  '/2-bhk-flats-in-kurla-west',
  '/2-bhk-flats-lbs-marg',
  '/presidence-one-bkc-nex',
]);

const VALID_HTML_PATHS = new Set([
  '/index.html',
  '/2-bhk-flats-in-kurla-west/index.html',
  '/2-bhk-flats-lbs-marg/index.html',
  '/presidence-one-bkc-nex/index.html',
]);

function serveNotFoundHtml(
  htmlFilePath: string,
  res: ServerResponse
): void {
  res.statusCode = 404;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  if (fs.existsSync(htmlFilePath)) {
    res.end(fs.readFileSync(htmlFilePath, 'utf8'));
  } else {
    res.end('404 Not Found');
  }
}

function redirectMissingTrailingSlash(
  req: IncomingMessage,
  res: ServerResponse
): boolean {
  const rawUrl = req.url || '/';
  const [pathname, query] = rawUrl.split('?');
  if (TRAILING_SLASH_ROUTES.has(pathname)) {
    const location = query ? `${pathname}/?${query}` : `${pathname}/`;
    res.statusCode = 308;
    res.setHeader('Location', location);
    res.end();
    return true;
  }
  return false;
}

function isValidRewrittenHtmlRequest(req: IncomingMessage): boolean {
  const pathname = (req.url || '/').split('?')[0];
  return VALID_HTML_PATHS.has(pathname);
}

function mpa404Plugin(): Plugin {
  return {
    name: 'mpa-trailing-slash-and-404',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (redirectMissingTrailingSlash(req, res)) return;
        next();
      });

      return () => {
        server.middlewares.use((req, res, next) => {
          if (isValidRewrittenHtmlRequest(req)) {
            return next();
          }
          const notFoundPath = path.resolve(__dirname, 'public/404.html');
          serveNotFoundHtml(notFoundPath, res);
        });
      };
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        if (redirectMissingTrailingSlash(req, res)) return;
        next();
      });

      return () => {
        server.middlewares.use((req, res, next) => {
          if (isValidRewrittenHtmlRequest(req)) {
            return next();
          }
          const notFoundPath = path.resolve(__dirname, 'dist/404.html');
          serveNotFoundHtml(notFoundPath, res);
        });
      };
    },
  };
}

export default defineConfig(() => {
  return {
    appType: 'mpa' as const,
    plugins: [
      react(),
      tailwindcss(),
      mpa404Plugin(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build' as const,
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          kurlaWest: path.resolve(__dirname, '2-bhk-flats-in-kurla-west/index.html'),
          lbsMarg: path.resolve(__dirname, '2-bhk-flats-lbs-marg/index.html'),
          presidenceOne: path.resolve(__dirname, 'presidence-one-bkc-nex/index.html'),
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
