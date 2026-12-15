import { PFSAutoLayoutBase } from "../pfs/auto-layout-base.js";
import { ModuleScene } from "../../core/module-scene.js";

/**
 * Pathfinder Printables: Creep Season Adventure Pack 2. Laid out like a PFS scenario, so the
 * text layout is read from the PDF and creatures come from the stat blocks.
 */
export class CreepSeason2 extends PFSAutoLayoutBase {
  prefix = "printables-creep-season-2";
  fullName = "Pathfinder Printables: Creep Season 3–2 - In Over Her Head";
  scenes = [
    new ModuleScene({
      name: "map1",
      // Flip-Mat, 24 by 30 squares; grid checked against the printed lines.
      page: 18,
      width: 1261,
      height: 1576,
      imageLeft: 4,
      imageRight: 1260,
      imageCols: 24,
      imageTop: 5,
      imageBottom: 1576,
      imageRows: 30,
      offsetX: 0,
      offsetY: 0,
      globalLight: true,
      // Named after the Flip-Mat printed above the map.
      nameInfo: { x: 414.847, y: 763.7321 },
    }),
  ];
  journals = [];
  detect(pdf) {
    return pdf.textDetails.some((t) =>
      /^Creep Season 3\s*[–-]\s*2:?$/.test(t.text.trim()),
    );
  }
}
