/**
 * Baseline HTTP security headers for www.nascarlove.org.
 * CSP allows the resources this Next.js + Convex app actually loads:
 * self-hosted fonts, Wikimedia/Pexels/Macaly images, YouTube embeds,
 * X/Twitter widgets, Convex websockets, and Macaly published-site scripts.
 */

const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'self'",
  "form-action 'self'",
  "upgrade-insecure-requests",
  [
    "script-src",
    "'self'",
    "'unsafe-inline'",
    "https://www.macaly.com",
    "https://platform.twitter.com",
    "https://platform.x.com",
    "https://cdn.syndication.twimg.com",
    "https://syndication.twitter.com",
  ].join(" "),
  [
    "style-src",
    "'self'",
    "'unsafe-inline'",
    "https://platform.twitter.com",
    "https://ton.twimg.com",
  ].join(" "),
  [
    "img-src",
    "'self'",
    "data:",
    "blob:",
    "https://upload.wikimedia.org",
    "https://images.pexels.com",
    "https://assets.macaly-user-data.dev",
    "https://*.macaly-user-data.dev",
    "https://pbs.twimg.com",
    "https://abs.twimg.com",
    "https://ton.twimg.com",
    "https://i.ytimg.com",
    "https://img.youtube.com",
  ].join(" "),
  "font-src 'self' data:",
  [
    "connect-src",
    "'self'",
    "https://pleasant-chicken-114.eu-west-1.convex.cloud",
    "wss://pleasant-chicken-114.eu-west-1.convex.cloud",
    "https://*.convex.cloud",
    "wss://*.convex.cloud",
    "https://*.convex.site",
    "wss://*.convex.site",
    "https://www.macaly.com",
    "https://m.lilstts.com",
    "https://collector.onedollarstats.com",
    "https://platform.twitter.com",
    "https://cdn.syndication.twimg.com",
    "https://syndication.twitter.com",
    "https://*.macaly.app",
    "https://*.macaly.dev",
    "https://*.macaly-app.com",
  ].join(" "),
  [
    "frame-src",
    "'self'",
    "https://www.youtube.com",
    "https://www.youtube-nocookie.com",
    "https://platform.twitter.com",
    "https://syndication.twitter.com",
    "https://twitter.com",
    "https://www.twitter.com",
    "https://x.com",
    "https://www.x.com",
  ].join(" "),
  "media-src 'self' blob: https://video.twimg.com",
  "worker-src 'self' blob:",
].join("; ");

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains",
  },
  { key: "Content-Security-Policy", value: CONTENT_SECURITY_POLICY },
];

module.exports = {
  CONTENT_SECURITY_POLICY,
  securityHeaders,
};
