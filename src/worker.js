const PRODUCT = "PTODA Personal Exposure Intelligence";
const VERSION = "0.1.0-discovery";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/health") {
      return Response.json({
        ok: true,
        product: PRODUCT,
        version: VERSION,
        host: "exposure.ptoda.com",
        mode: "discovery",
        dataCollection: "none"
      }, { headers: { "cache-control": "no-store" } });
    }

    if (url.pathname.startsWith("/api/")) {
      return Response.json({
        error: "The assessment API is not enabled in the discovery build.",
        next: "Use the guided self-check only. Do not submit passwords, recovery codes or identity-document numbers."
      }, { status: 404, headers: { "cache-control": "no-store" } });
    }

    if (!env?.ASSETS) {
      return new Response("Asset binding is not configured.", { status: 500 });
    }

    return env.ASSETS.fetch(request);
  }
};

export { PRODUCT, VERSION };
