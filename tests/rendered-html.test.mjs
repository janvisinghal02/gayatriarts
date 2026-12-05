import assert from "node:assert/strict";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the Gayatri Art landing page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Gayatri Art \| Signage &amp; Fabrication, Mumbai<\/title>/i);
  assert.match(html, /hero-black\.png/);
  assert.match(html, /Gayatri Art/);
  assert.match(html, /Signage, fabrication and printing in Mumbai\./);
  assert.match(html, /17-sahakar-avenue-night\.jpeg/);
  assert.match(html, /Your name should/);
  assert.match(html, /own the skyline\./);
  assert.match(html, /ACP Cladding &amp; Fabrication/);
  assert.match(html, /WhatsApp Gayatri Art/);
  assert.match(html, /gayatriart@gmail\.com/);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|react-loading-skeleton/i);
});
