import type { Context, Next } from "hono";
import { decode, verifyWithJwks } from "hono/jwt";

/** App-wide Hono env typing: D1 binding plus the authenticated user. */
export type AppBindings = Env;

export type AppVariables = {
  user: { email: string };
};

export type AppEnv = {
  Bindings: AppBindings;
  Variables: AppVariables;
};

/**
 * Cloudflare Access puts the signed JWT on every request it forwards.
 * We must verify it ourselves: Workers with Static Assets run behind an
 * internal router that does NOT forward `ctx.access` to the user Worker.
 * The Cf-Access-Jwt-Assertion header, however, is always present.
 */
const ACCESS_JWT_HEADER = "Cf-Access-Jwt-Assertion";

/**
 * JWKS endpoint Cloudflare exposes per Zero Trust team. Verified tokens
 * must be issued by a *.cloudflareaccess.com domain and (when configured)
 * by our exact team domain. Audience must match the Access application.
 */
function decodeIssuer(token: string): string | null {
  try {
    const decoded = decode(token);
    const iss = decoded.payload.iss;
    return typeof iss === "string" ? iss : null;
  } catch {
    return null;
  }
}

function isCloudflareAccessIssuer(iss: string): boolean {
  return /^https:\/\/[a-z0-9-]+\.cloudflareaccess\.com$/.test(iss);
}

type AccessPayload = {
  aud?: string | string[];
  email?: string;
};

/**
 * Single-user auth middleware, fail-closed. Local dev falls back to the
 * `access.dev` simulation in wrangler.jsonc (which populates ctx.access
 * but does not send the JWT header). In production the header is the only
 * path — it is always present on requests Access has authenticated.
 */
export async function requireAccess(c: Context<AppEnv>, next: Next) {
  const token = c.req.header(ACCESS_JWT_HEADER);

  if (token) {
    const iss = decodeIssuer(token);
    if (!iss || !isCloudflareAccessIssuer(iss)) {
      return c.json({ error: "unauthenticated: bad issuer" }, 401);
    }
    if (c.env.ACCESS_TEAM_DOMAIN && iss !== c.env.ACCESS_TEAM_DOMAIN) {
      return c.json({ error: "unauthenticated: unknown team domain" }, 401);
    }

    let payload: AccessPayload;
    try {
      payload = (await verifyWithJwks(
        token,
        {
          jwks_uri: `${iss}/cdn-cgi/access/certs`,
          allowedAlgorithms: ["RS256"],
        },
        // Cache the JWKS at the edge for an hour to avoid a fetch per request.
        { cf: { cacheEverything: true, cacheTtl: 3600 } },
      )) as AccessPayload;
    } catch {
      return c.json({ error: "unauthenticated: invalid token" }, 401);
    }

    const expectedAud = c.env.ACCESS_AUD;
    const tokenAud = Array.isArray(payload.aud)
      ? payload.aud
      : payload.aud
        ? [payload.aud]
        : [];
    if (!expectedAud || !tokenAud.includes(expectedAud)) {
      return c.json({ error: "unauthenticated: audience mismatch" }, 401);
    }

    c.set("user", { email: payload.email ?? "unknown" });
    await next();
    return;
  }

  // Local dev only: wrangler's access.dev simulation.
  const access = (
    c.executionCtx as unknown as { access?: CloudflareAccessContext }
  ).access;
  if (access) {
    const identity = await access.getIdentity();
    c.set("user", { email: identity?.email ?? "dev@local" });
    await next();
    return;
  }

  return c.json({ error: "unauthenticated: no Access identity" }, 403);
}
