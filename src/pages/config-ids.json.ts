// The short form of every configuration id (its first 8 characters) with the full catalog id, keys sorted.
// No page loads this yet; it is for features that need the full id (saving a configuration to an account).
import { CONFIGS, id8 } from "../lib/catalog";
export const GET = () => {
  // Written out by hand: an object would move all-digit keys such as "12345678" to the front.
  const rows = CONFIGS.map(({ config }) => [id8(config), config.id]).sort((a, b) => (a[0] < b[0] ? -1 : 1));
  const body = "{" + rows.map(([k, v]) => `${JSON.stringify(k)}:${JSON.stringify(v)}`).join(",") + "}";
  return new Response(body, { headers: { "Content-Type": "application/json" } });
};
