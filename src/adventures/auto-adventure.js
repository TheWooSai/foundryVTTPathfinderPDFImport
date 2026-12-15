import { PFSAutoScenario } from "./pfs/auto-scenario.js";
import { identifyDocument, slugify } from "./pfs/scenario-analysis.js";

/**
 * Last-resort fallback for Pathfinder 2e PDFs that no definition and no scenario rule claims:
 * adventure packs, season 1 scenarios, and other one-off products. It needs at least one stat
 * block, then imports the way the PFS fallback does: text layout, maps and their grids, and
 * game aids are read from the PDF, and creatures come from the stat blocks.
 */
export class AutoAdventure extends PFSAutoScenario {
  prefix = "auto";
  fullName = "Pathfinder adventure";

  detect(pdf) {
    const identity = identifyDocument(pdf);
    if (!identity) return false;
    this.prefix = `auto-${slugify(identity.title)}`;
    this.fullName = identity.title;
    return true;
  }
}
