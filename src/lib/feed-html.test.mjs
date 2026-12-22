import { test } from "node:test";
import assert from "node:assert/strict";
import { feedHtml } from "./feed-html.mjs";

const SITE = "https://www.openhomefoundation.org";

const scenarios = {
  "removes the more marker": {
    html: "<p>Intro</p><!--more--><h2>Rest</h2>",
    expected: "<p>Intro</p><h2>Rest</h2>",
  },
  "removes a more marker with spaces": {
    html: "<p>Intro</p><!-- more --><p>Rest</p>",
    expected: "<p>Intro</p><p>Rest</p>",
  },
  "keeps other comments": {
    html: "<p>Intro</p><!-- note -->",
    expected: "<p>Intro</p><!-- note -->",
  },
  "makes a root-relative src absolute": {
    html: `<img src="/assets/a.webp">`,
    expected: `<img src="${SITE}/assets/a.webp">`,
  },
  "makes a root-relative href in single quotes absolute": {
    html: `<a href='/supporters/'>x</a>`,
    expected: `<a href='${SITE}/supporters/'>x</a>`,
  },
  "keeps an absolute URL": {
    html: `<a href="https://kno.wled.ge/">x</a>`,
    expected: `<a href="https://kno.wled.ge/">x</a>`,
  },
  "keeps a protocol-relative URL": {
    html: `<script src="//cdn.example/x.js"></script>`,
    expected: `<script src="//cdn.example/x.js"></script>`,
  },
  "keeps a fragment link": {
    html: `<a href="#top">x</a>`,
    expected: `<a href="#top">x</a>`,
  },
  "keeps an attribute whose name only ends in src": {
    html: `<img data-src="/a.webp">`,
    expected: `<img data-src="/a.webp">`,
  },
};

for (const [name, { html, expected }] of Object.entries(scenarios)) {
  test(name, () => {
    assert.equal(feedHtml(html, SITE), expected);
  });
}
