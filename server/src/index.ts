import type { Core } from '@strapi/strapi';

export default {
  register({ strapi }: { strapi: Core.Strapi }) {
    strapi.server.routes([
      {
        method: 'GET',
        path: '/health',
        config: { auth: false },
        handler(ctx) {
          ctx.body = { status: 'ok' };
        },
      },
    ]);
  },

  bootstrap() {},

  destroy() {},
};
