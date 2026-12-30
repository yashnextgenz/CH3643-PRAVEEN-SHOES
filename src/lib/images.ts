/**
 * Every photograph on the site is registered here.
 * To replace one, overwrite the file in src/assets/images (keep the filename)
 * and update its alt text below. Sizes and blur previews are generated on build.
 */
import type { StaticImageData } from "next/image";
import heroStill from "@/assets/images/hero-upper-still.webp";
import heroUpper from "@/assets/images/hero-hands-holding-shoe-upper.webp";
import stitchLines from "@/assets/images/shoe-upper-stitch-lines-black-leather.webp";
import postBed from "@/assets/images/post-bed-machine-closing-shoe-upper.webp";
import postBedOperator from "@/assets/images/post-bed-sewing-machine-operator.webp";
import operatorStitching from "@/assets/images/operator-stitching-upper-component.webp";
import mensUpper from "@/assets/images/mens-leather-shoe-upper-eyelets.webp";
import womensUpper from "@/assets/images/womens-leather-boot-upper-panel.webp";
import childrensUpper from "@/assets/images/childrens-leather-shoe-upper.webp";
import pebbledUpper from "@/assets/images/pebbled-leather-shoe-upper-detail.webp";
import syntheticUpper from "@/assets/images/grey-synthetic-shoe-upper-stitching.webp";
import textileUpper from "@/assets/images/textile-mesh-shoe-upper-panel.webp";
import stitchingTan from "@/assets/images/stitching-tan-upper-leather.webp";
import patternTemplates from "@/assets/images/upper-pattern-templates-on-hide.webp";
import leatherRolls from "@/assets/images/leather-rolls-material-selection.webp";
import cuttingBlack from "@/assets/images/cutting-black-upper-leather.webp";
import markingLeather from "@/assets/images/marking-leather-in-workshop.webp";
import cuttingBench from "@/assets/images/cutting-leather-on-workbench.webp";
import finishingWheel from "@/assets/images/finishing-wheel-leather-component.webp";
import cuttingByHand from "@/assets/images/cutting-upper-piece-by-hand.webp";
import genuineLeather from "@/assets/images/genuine-leather-grain-brown.webp";
import syntheticLeather from "@/assets/images/synthetic-leather-black-grain.webp";
import perforatedMesh from "@/assets/images/textile-perforated-mesh-white.webp";
import knittedTextile from "@/assets/images/knitted-upper-textile-macro.webp";
import suede from "@/assets/images/suede-leather-folds.webp";
import workshopFloor from "@/assets/images/shoe-workshop-floor.webp";
import workstation from "@/assets/images/sewing-machine-workstation.webp";
import threadSpools from "@/assets/images/thread-spools-and-stitching.webp";
import cylinderArm from "@/assets/images/cylinder-arm-machine-stitching-leather.webp";
import needleCloseUp from "@/assets/images/leather-stitching-needle-close-up.webp";
import shoeLasts from "@/assets/images/shoe-lasts-in-crates.webp";
import rollsStacked from "@/assets/images/leather-rolls-stacked.webp";
import patternHands from "@/assets/images/pattern-cutting-hands.webp";
import measuringLeather from "@/assets/images/measuring-leather-on-hide.webp";

export type Photo = { src: StaticImageData; alt: string };

const photo = (src: StaticImageData, alt: string): Photo => ({ src, alt });

export const images = {
  heroStill: photo(heroStill, "A white and a black leather shoe upper, one above the other"),
  heroUpper: photo(heroUpper, "Two hands holding a stitched black leather shoe upper over a workbench"),
  stitchLines: photo(stitchLines, "White stitch lines and chalk marks on the inside of a black leather shoe upper"),
  postBed: photo(postBed, "Hands guiding a leather shoe upper through a post-bed sewing machine"),
  postBedOperator: photo(postBedOperator, "Operator closing a shoe upper on a post-bed sewing machine"),
  operatorStitching: photo(operatorStitching, "Operator in an apron stitching a leather upper component"),
  mensUpper: photo(mensUpper, "Brown leather shoe upper with brass eyelets and triple-row stitching"),
  womensUpper: photo(womensUpper, "Cream leather boot upper with side zip, eyelets and double stitching"),
  childrensUpper: photo(childrensUpper, "Small tan leather children's upper with contrast apron stitching"),
  pebbledUpper: photo(pebbledUpper, "Pebbled tan leather shoe upper with perforated seam detail"),
  syntheticUpper: photo(syntheticUpper, "Grey shoe upper with twin-needle stitching and woven laces"),
  textileUpper: photo(textileUpper, "Blue mesh textile shoe upper with a bound leather collar"),
  stitchingTan: photo(stitchingTan, "Tan leather panel being stitched on an industrial machine"),
  patternTemplates: photo(patternTemplates, "Paper pattern templates laid out on a brown leather hide"),
  leatherRolls: photo(leatherRolls, "Rolled leathers in brown, burgundy and blue"),
  cuttingBlack: photo(cuttingBlack, "Black upper leather being cut by hand along a template"),
  markingLeather: photo(markingLeather, "Craftsman marking leather against a straight edge in a workshop"),
  cuttingBench: photo(cuttingBench, "Craftsman cutting black leather on a long workbench"),
  finishingWheel: photo(finishingWheel, "Leather component being finished on a rotating wheel"),
  cuttingByHand: photo(cuttingByHand, "Hands trimming a leather piece on a marble cutting slab"),
  genuineLeather: photo(genuineLeather, "Macro view of brown full-grain leather with natural creases"),
  syntheticLeather: photo(syntheticLeather, "Macro view of black synthetic leather with an even embossed grain"),
  perforatedMesh: photo(perforatedMesh, "Macro view of pale perforated mesh textile"),
  knittedTextile: photo(knittedTextile, "Macro view of grey open-knit textile"),
  suede: photo(suede, "Folds of rust-brown suede"),
  workshopFloor: photo(workshopFloor, "Bright shoe workshop with leather pieces on a long table"),
  workstation: photo(workstation, "Sewing workstation with thread cones and stitching machines"),
  threadSpools: photo(threadSpools, "Thread cones in front of an operator stitching leather"),
  cylinderArm: photo(cylinderArm, "Leather piece being fed into a cylinder-arm sewing machine"),
  needleCloseUp: photo(needleCloseUp, "Needle and presser foot stitching the edge of brown leather"),
  shoeLasts: photo(shoeLasts, "Green shoe lasts stored in black crates"),
  rollsStacked: photo(rollsStacked, "Stack of rolled leathers in black, blue and brown"),
  patternHands: photo(patternHands, "Hands arranging paper patterns on leather"),
  measuringLeather: photo(measuringLeather, "Leather strip being cut against a steel rule"),
} satisfies Record<string, Photo>;
