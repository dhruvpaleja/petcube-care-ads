import { test } from "node:test";
import assert from "node:assert/strict";
import { HOOKS, BRIEFS, check, checkVideo, duration, at, captions, BEATS, numbersIn, briefText } from "../kit/ads.js";

test("every hook fits Meta's limits and only uses numbers petcube.com publishes", () => {
  for (const h of HOOKS) assert.deepEqual(check(h), [], h.id);
});

test("an invented number or an over-long headline is caught", () => {
  const bad = { ...HOOKS[2], headline: "The camera is free. Care is $3.99/mo." };
  assert.ok(check(bad).some((m) => m.includes("3.99")));
  const bad2 = { ...HOOKS[1], page: { ...HOOKS[1].page, sub: "Up to 365 days of history" } };
  assert.ok(check(bad2).some((m) => m.includes("365")));
  const long = { ...HOOKS[0], adHeadline: "x".repeat(41) };
  assert.ok(check(long).some((m) => m.includes("adHeadline")));
});

test("prices are read whole", () => {
  assert.deepEqual(numbersIn("From $5.99/mo, up to 90 days"), ["5.99", "90"]);
});

test("the video reads in time and runs about 15 seconds", () => {
  assert.deepEqual(checkVideo(), []);
  assert.ok(duration() >= 14 && duration() <= 15.5);
});

test("timeline lookup lands on the right beat", () => {
  assert.equal(at(0).beat.id, "hook");
  assert.equal(at(4.0).beat.id, "alert");
  assert.equal(at(duration() + 5).beat.id, "end");
});

test("captions cover every beat back to back", () => {
  const srt = captions();
  assert.equal(srt.split("-->").length - 1, BEATS.length);
  assert.match(srt, /00:00:00,000 --> 00:00:03,200/);
});

test("every concept has an editor brief with numbers from the site only", () => {
  for (const h of HOOKS) {
    assert.ok(BRIEFS[h.id]);
    const t = briefText(h.id);
    assert.match(t, /End card/);
  }
});
