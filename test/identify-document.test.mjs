import assert from "node:assert/strict";
import { test } from "node:test";
import { identifyDocument } from "../src/adventures/pfs/scenario-analysis.js";

const run = (page, text, fontSize, y = 400, x = 100) => ({
  page,
  text,
  fontSize,
  x,
  y,
});

test("an unknown document with a stat block takes its title from the cover", () => {
  const identity = identifyDocument({
    textDetails: [
      run(1, "Season 9", 14, 700),
      run(1, "Lantern Pack 3", 40, 650),
      run(1, "By Someone Else", 14, 620),
      run(4, "Glass Heron", 12),
      run(4, "CREATURE 3", 12, 400, 300),
    ],
  });
  assert.deepEqual(identity, { title: "Lantern Pack 3", statBlocks: 1 });
});

test("a title split over runs of the same size is joined top to bottom", () => {
  const identity = identifyDocument({
    textDetails: [
      run(1, "Lanterns", 30, 650),
      run(1, "Below", 30, 610),
      run(2, "HAZARD 5", 12),
    ],
  });
  assert.equal(identity.title, "Lanterns Below");
});

test("a document without stat blocks is not claimed", () => {
  assert.equal(
    identifyDocument({ textDetails: [run(1, "Character Sheet", 30)] }),
    null,
  );
});
