import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Preview hosts.
 *
 * Inside the Base44 sandbox the preview is served through a proxy, so the dev
 * server sees a host of `<port>-<sandbox id>.$BASE44_SANDBOX_HOST_DOMAIN`.
 * Vite's host check is extended only when BASE44_PREVIEW_MODE is exactly "1";
 * with the flag unset nothing changes and the default (localhost) rules apply.
 */
const previewMode = process.env.BASE44_PREVIEW_MODE === '1';
const previewHosts: string[] = [];

if (previewMode) {
  const sandboxDomain = process.env.BASE44_SANDBOX_HOST_DOMAIN;
  const publicSuffix = process.env.BASE44_PUBLIC_HOST_SUFFIX;
  if (sandboxDomain) previewHosts.push(`.${sandboxDomain}`);
  if (publicSuffix) previewHosts.push(`3000-${publicSuffix}`);
}

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
    allowedHosts: previewHosts.length > 0 ? previewHosts : undefined,
    watch: { usePolling: true, interval: 300 },
  },
});
