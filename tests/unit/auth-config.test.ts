/**
 * Smoke test for the Better Auth instance: guards against breaking changes
 * when upgrading better-auth (config shape, plugins, cookie settings).
 */

import { describe, it, expect } from "vitest";
import { DatabaseSync } from "node:sqlite";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { createAuth } from "@/lib/auth";

/** Real SQLite database with every repo migration applied, behind a minimal D1 shim. */
function makeD1() {
  const sqlite = new DatabaseSync(":memory:");
  const dir = join(process.cwd(), "migrations");
  for (const f of readdirSync(dir).filter((n) => n.endsWith(".sql")).sort()) {
    sqlite.exec(readFileSync(join(dir, f), "utf8"));
  }
  return {
    prepare(sql: string) {
      let params: unknown[] = [];
      const stmt = {
        bind: (...p: unknown[]) => ((params = p), stmt),
        all: async () => {
          const q = sqlite.prepare(sql);
          const rows = q.columns().length ? q.all(...(params as never[])) : [];
          if (!q.columns().length) q.run(...(params as never[]));
          return { results: rows, meta: { changes: 0 } };
        },
        first: async () => null,
        run: async () => {
          sqlite.prepare(sql).run(...(params as never[]));
          return { results: [], meta: { changes: 0 } };
        },
      };
      return stmt;
    },
  };
}

function makeAuth() {
  const env = {
    APP_URL: "https://isolated.tech",
    BETTER_AUTH_SECRET: "test-secret-test-secret-test-secret-1234",
    DB: makeD1(),
  };
  return createAuth(env as never);
}

describe("createAuth", () => {
  it("builds an instance with the configured plugins and endpoints", () => {
    const auth = makeAuth();
    expect(typeof auth.handler).toBe("function");
    expect(typeof auth.api.getSession).toBe("function");
    expect(typeof auth.api.signInMagicLink).toBe("function");
    expect(typeof auth.api.magicLinkVerify).toBe("function");
  });

  it("serves the health endpoint under /api/auth", async () => {
    const res = await makeAuth().handler(
      new Request("https://isolated.tech/api/auth/ok"),
    );
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
  });

  it("issues a magic link through the migrated schema", async () => {
    const res = await makeAuth().handler(
      new Request("https://isolated.tech/api/auth/sign-in/magic-link", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          origin: "https://isolated.tech",
        },
        body: JSON.stringify({ email: "person@example.com", callbackURL: "/" }),
      }),
    );
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ status: true });
  });

  it("starts social sign-in only for providers that are configured", async () => {
    const res = await makeAuth().handler(
      new Request("https://isolated.tech/api/auth/sign-in/social", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          origin: "https://isolated.tech",
        },
        body: JSON.stringify({ provider: "github", callbackURL: "/" }),
      }),
    );
    // GitHub has no credentials in this env, so it must not redirect to GitHub.
    expect(res.status).toBeGreaterThanOrEqual(400);
  });
});
