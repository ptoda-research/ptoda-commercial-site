import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/worker.js";

const assets = { fetch: async () => new Response("ok") };

test("health endpoint identifies the isolated discovery build", async () => {
  const response = await worker.fetch(new Request("https://exposure.ptoda.com/health"), { ASSETS: assets });
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.host, "exposure.ptoda.com");
  assert.equal(body.dataCollection, "none");
});

test("assessment API is not enabled in discovery", async () => {
  const response = await worker.fetch(new Request("https://exposure.ptoda.com/api/assessment"), { ASSETS: assets });
  assert.equal(response.status, 404);
});

test("ordinary requests pass to the asset binding", async () => {
  const response = await worker.fetch(new Request("https://exposure.ptoda.com/"), { ASSETS: assets });
  assert.equal(response.status, 200);
  assert.equal(await response.text(), "ok");
});
