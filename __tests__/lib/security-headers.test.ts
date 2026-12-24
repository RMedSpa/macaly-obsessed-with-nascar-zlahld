import { describe, expect, it } from "vitest";
import {
  CONTENT_SECURITY_POLICY,
  securityHeaders,
} from "@/lib/security-headers";

function header(name: string) {
  return securityHeaders.find((entry) => entry.key === name)?.value;
}

describe("security headers", () => {
  it("sets the baseline headers requested by the security audit", () => {
    expect(header("X-Content-Type-Options")).toBe("nosniff");
    expect(header("X-Frame-Options")).toBe("SAMEORIGIN");
    expect(header("Referrer-Policy")).toBe(
      "strict-origin-when-cross-origin",
    );
    expect(header("Permissions-Policy")).toBe(
      "camera=(), microphone=(), geolocation=()",
    );
    expect(header("Strict-Transport-Security")).toBe(
      "max-age=63072000; includeSubDomains",
    );
    expect(header("Content-Security-Policy")).toBe(CONTENT_SECURITY_POLICY);
  });

  it("keeps a CSP that allows this site's scripts, media, and embeds", () => {
    expect(CONTENT_SECURITY_POLICY).toContain("default-src 'self'");
    expect(CONTENT_SECURITY_POLICY).toContain("frame-ancestors 'self'");
    expect(CONTENT_SECURITY_POLICY).toContain("https://upload.wikimedia.org");
    expect(CONTENT_SECURITY_POLICY).toContain("https://images.pexels.com");
    expect(CONTENT_SECURITY_POLICY).toContain(
      "https://assets.macaly-user-data.dev",
    );
    expect(CONTENT_SECURITY_POLICY).toContain("https://www.youtube.com");
    expect(CONTENT_SECURITY_POLICY).toContain("https://platform.twitter.com");
    expect(CONTENT_SECURITY_POLICY).toContain("https://*.convex.cloud");
    expect(CONTENT_SECURITY_POLICY).toContain("wss://*.convex.cloud");
    expect(CONTENT_SECURITY_POLICY).toContain("https://www.macaly.com");
    expect(CONTENT_SECURITY_POLICY).toContain("https://m.lilstts.com");
  });
});
