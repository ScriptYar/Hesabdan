import { env } from '$env/dynamic/private';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = () => {
  const configuredUrl = env.systemurl?.trim();

  if (!configuredUrl) {
    return { systemUrl: null };
  }

  try {
    const url = new URL(configuredUrl);

    if (url.protocol !== 'http:' && url.protocol !== 'https:') {
      return { systemUrl: null };
    }

    return { systemUrl: configuredUrl.replace(/\/+$/, '') };
  } catch {
    return { systemUrl: null };
  }
};
