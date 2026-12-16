/// <reference types="vitest/config" />
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { alphaTab } from '@coderline/alphatab-vite';

const env = (globalThis as { process?: { env?: Record<string, string | undefined> } })
  .process?.env;

const isGitHubActions = Boolean(env?.GITHUB_ACTIONS);

const TAB_EXTS = new Set([
  '.gp',
  '.gp3',
  '.gp4',
  '.gp5',
  '.gpx',
  '.musicxml',
  '.xml',
  '.mxl',
  '.tex'
]);

/**
 * Plugin exclusivamente de desenvolvimento (`vite dev`): expõe arquivos de `local-tabs/`
 * em `/@local-tabs/` para que arquivos Guitar Pro locais carreguem automaticamente
 * sem nunca entrarem no build de produção ou no repositório Git.
 */
function localTabsDevPlugin(): Plugin {
  return {
    name: 'local-tabs-dev-server',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/@local-tabs', async (req, res, next) => {
        try {
          const fsSpecifier = 'node:fs/promises';
          const pathSpecifier = 'node:path';
          const fs = (await import(/* @vite-ignore */ fsSpecifier)) as {
            readdir: (
              p: string,
              opts: { withFileTypes: true }
            ) => Promise<Array<{ isFile: () => boolean; name: string }>>;
            readFile: (p: string) => Promise<Uint8Array>;
          };
          const path = (await import(/* @vite-ignore */ pathSpecifier)) as {
            resolve: (...parts: string[]) => string;
            join: (...parts: string[]) => string;
            extname: (p: string) => string;
            basename: (p: string) => string;
          };

          const rootDir = server.config.root;
          const tabsDir = path.resolve(rootDir, 'local-tabs');
          const urlPath = ((req as { url?: string }).url ?? '/').split('?')[0];

          if (urlPath === '/index.json' || urlPath === '/') {
            let files: string[] = [];
            try {
              const entries = await fs.readdir(tabsDir, { withFileTypes: true });
              files = entries
                .filter((e) => e.isFile() && TAB_EXTS.has(path.extname(e.name).toLowerCase()))
                .map((e) => e.name)
                .sort();
            } catch {
              files = [];
            }
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.end(JSON.stringify({ files }));
            return;
          }

          const requestedName = decodeURIComponent(urlPath.replace(/^\/+/, ''));
          const safeName = path.basename(requestedName);
          if (!safeName || safeName !== requestedName) {
            res.statusCode = 400;
            res.end('Invalid filename');
            return;
          }

          const fullPath = path.join(tabsDir, safeName);
          const bytes = await fs.readFile(fullPath);
          res.setHeader('Content-Type', 'application/octet-stream');
          res.end(bytes);
        } catch {
          next();
        }
      });
    }
  };
}

export default defineConfig(({ command, mode }) => {
  const isTest = mode === 'test' || Boolean(env?.VITEST);

  return {
    base: isGitHubActions ? '/SongStruct/' : '/',
    plugins: [
      react(),
      tailwindcss(),
      ...(!isTest ? [alphaTab()] : []),
      ...(command === 'serve' && !isTest ? [localTabsDevPlugin()] : [])
    ],
    build: {
      chunkSizeWarningLimit: 1500
    },
    test: {
      environment: 'node',
      include: ['src/**/*.test.ts']
    }
  };
});
