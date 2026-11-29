import { build, createServer, preview } from 'vite';

const host = '127.0.0.1';
const root = process.cwd().slice(process.platform === 'win32' ? 2 : 0);

if (root.includes(':')) {
  // Vite's development file allowlist rejects colons in directory names.
  // Serve the built assets through Vite Preview from this workspace.
  await build();
  const server = await preview({ preview: { host } });
  server.printUrls();
} else {
  const server = await createServer({ server: { host } });
  await server.listen();
  server.printUrls();
}
