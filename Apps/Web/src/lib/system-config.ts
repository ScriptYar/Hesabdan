import { getContext } from 'svelte';

/**
 * Returns the backend base URL configured through the runtime
 * environment variable "systemurl".
 */
export function getSystemUrl(): string | null {
  return getContext<string | null>('hesabdan:systemUrl');
}
