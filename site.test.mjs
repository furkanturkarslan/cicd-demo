import test from "node:test";
import assert from "node:assert";
import { readFileSync } from "node:fs";

const html = readFileSync("site/index.html", "utf8");

test("sayfada ana başlık var", () => {
  assert.match(html, /<h1>Merhaba Bulut<\/h1>/);
});
