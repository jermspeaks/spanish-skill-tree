import type { Context, Next } from "hono";

/**
 * App-wide Hono env typing: D1 binding from wrangler.jsonc plus the
 * authenticated user set by the access middleware.
 */
export type AppBindings = Env;

export type AppVariables = {
  user: { email: string };
};

export type AppEnv = {
  Bindings: AppBindings;
  Variables: AppVariables;
};

/**
 * Single-user auth middleware, backed by Cloudflare Access.
 *
 * The Worker runtime verifies the Access JWT before the handler runs and
 * exposes it via the execution context (`ctx.access`). It is undefined when
 * Access did not authenticate the request — we fail closed on that, and also
 * when the audience tag does not match the configured Access application.
 *
 * Local dev: wrangler.jsonc's `access.dev` block simulates an authenticated
 * identity so this middleware passes without a real Access login.
 */
export async function requireAccess(c: Context<AppEnv>, next: Next) {
  const access = (
    c.executionCtx as unknown as { access?: CloudflareAccessContext }
  ).access;

  if (!access) {
    return c.json({ error: "unauthenticated: no Access identity" }, 403);
  }

  const expectedAud = c.env.ACCESS_AUD;
  if (expectedAud && access.aud !== expectedAud) {
    return c.json({ error: "unauthenticated: audience mismatch" }, 401);
  }

  const identity = await access.getIdentity();
  c.set("user", { email: identity?.email ?? "unknown" });

  await next();
}
