import { images, type Photo } from "./images";

/**
 * Product categories, materials and process stages are suggested scope.
 * Confirm them with the factory, then remove or edit entries here: every page,
 * menu and form option reads from these lists.
 */

export type Category = {
  slug: string;
  title: string;
  short: string;
  detail: string;
  share: string[];
  photo: Photo;
};

export const categories: Category[] = [
  {
    slug: "mens",
    title: "Men's Shoe Uppers",
    short: "Closed uppers for formal, casual and work styles.",
    detail:
      "From plain derbies to multi-panel boots, men's styles put the most load on the eyestay and quarter seams. Reinforcement and stitch rows are planned around that.",
    share: ["Style reference or sample", "Last and size range", "Upper and lining material"],
    photo: images.mensUpper,
  },
  {
    slug: "womens",
    title: "Women's Shoe Uppers",
    short: "Lighter panels, zips, straps and cleaner toplines.",
    detail:
      "Slimmer profiles leave less room to hide a seam. Edge folding, zip setting and topline shape decide how the finished pair looks on the shelf.",
    share: ["Style reference or sample", "Closure type and trims", "Lining and edge finish"],
    photo: images.womensUpper,
  },
  {
    slug: "childrens",
    title: "Children's Shoe Uppers",
    short: "Small-scale uppers with soft seams and easy openings.",
    detail:
      "Small sizes magnify every variation in cutting. Panels are kept simple, seams sit away from pressure points and openings stay wide.",
    share: ["Age or size range", "Closure type", "Any material restrictions"],
    photo: images.childrensUpper,
  },
  {
    slug: "leather",
    title: "Leather Shoe Uppers",
    short: "Cut with attention to grain, stretch and natural marks.",
    detail:
      "No two hides cut the same way. Placement follows the stretch and the surface of the leather so that left and right match when they are stitched.",
    share: ["Leather type and thickness", "Colour and finish", "Who supplies the material"],
    photo: images.pebbledUpper,
  },
  {
    slug: "synthetic",
    title: "Synthetic Shoe Uppers",
    short: "Even material for repeatable, multi-panel designs.",
    detail:
      "Synthetic and textile panels cut uniformly, which suits sporty and casual constructions with overlays, mesh inserts and contrast stitching.",
    share: ["Material specification", "Overlay and mesh layout", "Thread colour"],
    photo: images.syntheticUpper,
  },
  {
    slug: "customized",
    title: "Customized Shoe Uppers",
    short: "Made to your pattern, sample or drawing.",
    detail:
      "Bring a pattern set, a physical sample or a drawing. We work through the construction with you before anything is cut.",
    share: ["Pattern, sample or drawing", "Target quantity", "Expected timeline"],
    photo: images.stitchingTan,
  },
];

export type Stage = { title: string; short: string; detail: string; photo: Photo };

export const stages: Stage[] = [
  {
    title: "Design & Pattern Development",
    short: "The style is broken down into flat pattern pieces.",
    detail:
      "A sample or drawing becomes a set of flat pieces: vamp, quarters, tongue, linings and reinforcements. Seam allowances and notches are marked so each piece meets the next one exactly.",
    photo: images.patternTemplates,
  },
  {
    title: "Material Selection",
    short: "Upper, lining and thread are matched to the style.",
    detail:
      "Thickness, stretch and finish are checked against what the style needs. Upper material, lining, reinforcement and thread are chosen together because they behave as one part once stitched.",
    photo: images.leatherRolls,
  },
  {
    title: "Material Cutting",
    short: "Pieces are cut to follow the grain and avoid flaws.",
    detail:
      "Pieces are positioned to respect the direction of stretch and to keep marks out of visible panels. Lefts and rights are paired as they are cut.",
    photo: images.cuttingBlack,
  },
  {
    title: "Stitching & Assembly",
    short: "Flat pieces are closed into a three-dimensional upper.",
    detail:
      "Edges are prepared and the pieces are joined in sequence. Curved seams are closed on raised-bed machines that let the upper turn freely around the needle.",
    photo: images.postBed,
  },
  {
    title: "Finishing",
    short: "Threads, edges, eyelets and trims are completed.",
    detail:
      "Loose threads are trimmed, edges are cleaned and eyelets or trims are set. The upper should be ready to go straight onto the last.",
    photo: images.finishingWheel,
  },
  {
    title: "Quality Inspection",
    short: "Stitching, symmetry and pairing are checked by hand.",
    detail:
      "Seams, markings and symmetry are looked over inside and out, and uppers are matched into pairs before they are packed for dispatch.",
    photo: images.stitchLines,
  },
];

export const materials = [
  {
    title: "Genuine Leather",
    text: "Natural grain that shapes to the last and ages with wear.",
    photo: images.genuineLeather,
  },
  {
    title: "Synthetic Leather",
    text: "Even surface and thickness across every panel.",
    photo: images.syntheticLeather,
  },
  {
    title: "Textile Materials",
    text: "Mesh and woven fabrics for lighter, breathable uppers.",
    photo: images.perforatedMesh,
  },
  {
    title: "Other Upper Materials",
    text: "Suede, knits and linings, discussed style by style.",
    photo: images.suede,
  },
];

export const galleryCategories = ["Factory", "Manufacturing Process", "Shoe Upper Products", "Materials", "Team"] as const;
export type GalleryCategory = (typeof galleryCategories)[number];

/** `shape` sets a tile's proportions. The order below makes the three desktop columns end level. */
export type GalleryItem = { photo: Photo; category: GalleryCategory; caption: string; shape: "tall" | "wide" | "square" };

export const gallery: GalleryItem[] = [
  // Desktop column 1
  { photo: images.postBedOperator, category: "Manufacturing Process", caption: "Closing on a post-bed machine", shape: "wide" },
  { photo: images.mensUpper, category: "Shoe Upper Products", caption: "Eyelets and triple-row stitching", shape: "square" },
  { photo: images.workshopFloor, category: "Factory", caption: "Workshop floor", shape: "wide" },
  { photo: images.workstation, category: "Factory", caption: "Stitching workstation", shape: "tall" },
  { photo: images.cuttingBench, category: "Team", caption: "Cutting at the bench", shape: "wide" },
  { photo: images.textileUpper, category: "Shoe Upper Products", caption: "Mesh quarter with bound collar", shape: "wide" },
  { photo: images.genuineLeather, category: "Materials", caption: "Full-grain leather", shape: "wide" },
  // Desktop column 2
  { photo: images.leatherRolls, category: "Materials", caption: "Rolled leathers", shape: "tall" },
  { photo: images.operatorStitching, category: "Team", caption: "Upper stitching by hand and machine", shape: "wide" },
  { photo: images.womensUpper, category: "Shoe Upper Products", caption: "Zip and eyestay detail", shape: "square" },
  { photo: images.patternHands, category: "Manufacturing Process", caption: "Placing the patterns", shape: "wide" },
  { photo: images.needleCloseUp, category: "Manufacturing Process", caption: "Edge stitching on leather", shape: "tall" },
  { photo: images.markingLeather, category: "Team", caption: "Marking out", shape: "wide" },
  // Desktop column 3
  { photo: images.syntheticUpper, category: "Shoe Upper Products", caption: "Twin-needle seams", shape: "wide" },
  { photo: images.threadSpools, category: "Factory", caption: "Thread at the machine", shape: "wide" },
  { photo: images.shoeLasts, category: "Factory", caption: "Lasts used for fitting", shape: "tall" },
  { photo: images.childrensUpper, category: "Shoe Upper Products", caption: "Children's apron stitching", shape: "wide" },
  { photo: images.knittedTextile, category: "Materials", caption: "Open-knit textile", shape: "square" },
  { photo: images.cuttingByHand, category: "Manufacturing Process", caption: "Trimming a component", shape: "wide" },
  { photo: images.rollsStacked, category: "Materials", caption: "Hides ready for selection", shape: "wide" },
];
