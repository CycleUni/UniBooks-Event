import type { SSRManifest } from 'astro';
import { WorkerEntrypoint } from 'cloudflare:workers';
import { createExports as createAstroExports } from '@astrojs/cloudflare/entrypoints/server.js';
import { eraseMember } from './server/erase-member';

/**
 * What the main site may do with a member's records here, called over RPC
 * through its EVENT service binding. A named entrypoint has no address of its
 * own: only a Worker of this account bound to it can call it, never a visitor.
 */
export class MemberData extends WorkerEntrypoint<CloudflareEnv> {
  /** Their main-site account was deleted. Safe to call again. */
  erase(userId: string): Promise<number> {
    return eraseMember(this.env.DB, userId);
  }
}

/** This Worker's exports: Astro's own handler, plus MemberData (named in astro.config.mjs too). */
export function createExports(manifest: SSRManifest) {
  return { ...createAstroExports(manifest), MemberData };
}
