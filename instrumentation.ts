import { registerOTel } from "@vercel/otel";

// Traces every request (and the fetch calls it makes) so Vercel Observability can show where the
// time goes and the p95 latency of each route.
export function register() {
  registerOTel({ serviceName: "aatrye-counselling" });
}
