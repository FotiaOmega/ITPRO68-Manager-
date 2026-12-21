declare namespace Cloudflare {
  interface Env {
    DB?: D1Database;
    PORTAL_SIGNING_KEY?: string;
    BUCKET?: R2Bucket;
  }
}
