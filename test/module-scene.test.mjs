import assert from "node:assert/strict";
import { test } from "node:test";
import { ModuleScene } from "../src/core/module-scene.js";

const run = (text, x, y, fontId = "Columbus:18") => ({
  text,
  x,
  y,
  page: 9,
  fontId,
  fontSize: 18,
});

const named = (textDetails) => {
  const scene = new ModuleScene({ page: 9, nameInfo: { x: 65, y: 675 } });
  scene.updateName({ textDetails });
  return scene.name;
};

test("a map name wrapped onto a second line is joined", () => {
  assert.equal(
    named([run("B. The Long ", 65, 675), run("Hallway", 65, 659)]),
    "B. The Long Hallway",
  );
});

test("text in another font or column under the name is not appended", () => {
  assert.equal(
    named([
      run("A. Front Gate", 65, 675),
      run("1 SQUARE = 5 FEET", 65, 659, "Trade:12"),
      run("Elsewhere", 300, 659),
    ]),
    "A. Front Gate",
  );
});
