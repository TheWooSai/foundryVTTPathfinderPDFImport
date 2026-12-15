import assert from "node:assert/strict";
import { test } from "node:test";
import { PFSAutoLayoutBase } from "../src/adventures/pfs/auto-layout-base.js";

let n = 0;
const run = (page, text, fontId, fontSize, y) => ({
  text,
  fontId,
  fontSize,
  color: "#000000",
  page,
  x: 54,
  y,
  id: `t${n++}`,
});

const body = (page) =>
  Array.from({ length: 30 }, (_, i) =>
    run(
      page,
      `Line ${i} of the adventure text.`,
      "SabonLTStd-Roman:9",
      9,
      650 - 12 * i,
    ),
  );

test("a sidebar title in the stat-block font does not make it a heading font", () => {
  const adventure = new PFSAutoLayoutBase();
  const text = [
    ...body(3),
    run(3, "WHERE ON GOLARION?", "GoodOT-CondBold:12", 12, 300),
    ...body(4),
    run(4, "GLASS HERON", "GoodOT-CondBold:12", 12, 250),
    run(4, "CREATURE 3", "GoodOT-CondBold:12", 12, 250),
  ];
  adventure.preprocess(text);
  assert.ok(!adventure.headingFontIds.includes("GoodOT-CondBold:12"));
});

test("a section title font is still learned from its text", () => {
  const adventure = new PFSAutoLayoutBase();
  adventure.preprocess([
    ...body(3),
    run(3, "Getting Started", "Display-Bold:14", 14, 300),
  ]);
  assert.ok(adventure.headingFontIds.includes("Display-Bold:14"));
});

test("pages that open with a heading do not lower the text area's top", () => {
  const adventure = new PFSAutoLayoutBase();
  const defaultTop = adventure.pageTop;
  const page = (p) => [
    run(p, "Creature Name", "Display-Bold:15", 15, 687),
    ...Array.from({ length: 30 }, (_, i) =>
      run(p, `Line ${i}.`, "SabonLTStd-Roman:9", 9, 663 - 12 * i),
    ),
  ];
  adventure.preprocess([...page(3), ...page(4), ...page(5)]);
  assert.equal(adventure.pageTop, defaultTop);
});
