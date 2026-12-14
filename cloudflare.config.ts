import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'baires-ai',
    compatibilityDate: '2026-12-13',
    domains: ['baires.ai', 'www.baires.ai'],
    assets: {
      notFoundHandling: '404-page',
    },
    observability: {
      enabled: true,
      traces: {
        enabled: true,
      },
    },
  },
});
