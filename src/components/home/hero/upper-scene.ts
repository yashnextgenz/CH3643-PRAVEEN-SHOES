import * as THREE from "three";
import { buildUpper, type Leather, type PartId } from "./upper-model";

type Pose = {
  at: number;
  yaw: number;
  pitch: number;
  roll: number;
  apart: number;
  sewn: number;
  /** 0 while it floats, 1 when it stands on the stage. */
  ground: number;
  /** How far the second upper has dropped out of view. */
  gone: number;
  x: number;
  y: number;
  width: number;
  height: number;
};

/**
 * The scroll story, as poses at points along the hero (0 to 1).
 * x/y place the shoe on screen; width/height say how much room it needs.
 */
const floating = { yaw: -2.75, pitch: 0.2, roll: -0.3, apart: 0, sewn: 1, ground: 0, gone: 0, x: 0.505, y: 0.317, width: 27.4, height: 15.4 };
const open = { yaw: -3.75, pitch: 0.42, roll: 0, apart: 1, sewn: 0, ground: 0, gone: 1, x: 0.64, y: 0.54, width: 25, height: 12 };
const standing = { yaw: -5.75, pitch: 0.2, roll: 0, apart: 0, sewn: 1, ground: 1, gone: 1, x: 0.62, y: 0.55, width: 18, height: 8.6 };
const desktop: Pose[] = [
  { at: 0, ...floating },
  { at: 0.04, ...floating },
  { at: 0.36, ...open },
  { at: 0.5, ...open, yaw: -3.95 },
  { at: 0.7, ...standing, yaw: -5.4, sewn: 0 },
  { at: 0.84, ...standing },
  { at: 1, ...standing },
];
// Small laptops and landscape tablets: a smaller pair, clear of the headline.
const compact: Pose[] = desktop.map((pose) => (pose.gone === 0 ? { ...pose, width: 31.5 } : pose));
// Phones keep the shoe above the copy; short ones shrink it to fit.
const phone: Pose[] = desktop.map((pose) => ({
  ...pose,
  ...(pose.gone === 0 ? { x: 0.53, y: 0.185, width: 17, height: 36 } : { x: 0.5, y: 0.36, width: pose.apart ? 16 : 11, height: pose.apart ? 20 : 15 }),
}));

/** Where the second upper hangs, relative to the first. */
const twinRest = { x: -0.8, y: -5.9, z: 1.5, yaw: -2.5, pitch: 0.3, roll: 0.08 };

const { lerp, clamp, damp, smootherstep } = THREE.MathUtils;

function poseAt(poses: Pose[], progress: number): Pose {
  const next = Math.max(1, poses.findIndex(({ at }) => at >= progress));
  const from = poses[next - 1];
  const to = poses[next];
  const t = smootherstep(progress, from.at, to.at);
  const result = { ...from };
  for (const key of Object.keys(from) as (keyof Pose)[]) result[key] = lerp(from[key], to[key], t);
  return result;
}

export type LabelPlace = { id: PartId; x: number; y: number };
type Options = {
  canvas: HTMLCanvasElement;
  leather: Leather;
  /** Colour of the second upper in the opening view. */
  second: Leather;
  still: boolean;
  /** Called on every drawn frame with label positions in pixels. */
  onFrame: (labels: LabelPlace[], apart: number) => void;
  onHover: (part: PartId | null) => void;
};

export type UpperScene = ReturnType<typeof createUpperScene>;

/** Draws only when something moved, so an idle page costs nothing. */
export function createUpperScene({ canvas, leather, second, still, onFrame, onHover }: Options) {
  const small = window.matchMedia("(max-width: 1023px)").matches;
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  renderer.debug.checkShaderErrors = process.env.NODE_ENV !== "production";

  const scene = new THREE.Scene();
  // Lights stay put while the shoe turns under them. Plain lights rather than
  // a reflection map: building one would freeze a phone for most of a second.
  const lights: [colour: string, strength: number, position: [number, number, number]][] = [
    ["#ffffff", 3, [-5, 9, 8]],
    ["#dfe6ff", 1.6, [6, 5, -9]],
    ["#ffffff", 0.7, [9, 3, 7]],
    ["#ffffff", 1, [-10, -3, 2]],
    ["#ffffff", 0.8, [0, 12, -1]],
  ];
  for (const [colour, strength, position] of lights) {
    const light = new THREE.DirectionalLight(colour, strength);
    light.position.set(...position);
    scene.add(light);
  }
  scene.add(new THREE.HemisphereLight("#f4f6ff", "#6a6a70", 1.15));

  const upper = buildUpper(small ? 0.7 : 1);
  upper.paint(leather);
  const turntable = new THREE.Group();
  turntable.add(upper.root);
  scene.add(turntable);

  const twin = upper.twin();
  twin.paint(second);
  const twinHolder = new THREE.Group();
  twinHolder.add(twin.root);
  scene.add(twinHolder);

  // A soft shadow under the shoe, faded out while it is in pieces.
  const shade = document.createElement("canvas");
  shade.width = shade.height = 128;
  const ink = shade.getContext("2d");
  if (ink) {
    const gradient = ink.createRadialGradient(64, 64, 0, 64, 64, 64);
    gradient.addColorStop(0, "rgba(0,0,0,0.75)");
    gradient.addColorStop(0.45, "rgba(0,0,0,0.4)");
    gradient.addColorStop(1, "rgba(0,0,0,0)");
    ink.fillStyle = gradient;
    ink.fillRect(0, 0, 128, 128);
  }
  const shadowTexture = new THREE.CanvasTexture(shade);
  const shadowMaterial = new THREE.MeshBasicMaterial({ map: shadowTexture, transparent: true, depthWrite: false, toneMapped: false });
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(14, 6.5), shadowMaterial);
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -2.15;
  const shadowTurn = new THREE.Group();
  shadowTurn.add(shadow);
  turntable.add(shadowTurn);

  const camera = new THREE.PerspectiveCamera(24, 1, 1, 200);
  // Changing leather: this upper tumbles off one side, the next comes in from the other.
  let swap: { time: number; direction: number; leather: Leather; painted: boolean } | null = null;

  let width = 1;
  let height = 1;
  let frame = 0;
  let last = 0;
  let visible = true;
  let compiled = false;
  let disposed = false;
  let hovered: PartId | null = null;
  const target = { progress: 0, spin: 0, tiltX: 0, tiltY: 0 };
  const now = { progress: 0, spin: 0, tiltX: 0, tiltY: 0 };
  const lift = new Map<PartId, number>();
  const point = new THREE.Vector3();

  const draw = (delta: number) => {
    let moving = false;
    const ease = (from: number, to: number, speed: number) => {
      if (still || Math.abs(to - from) < 0.0004) return to;
      moving = true;
      return damp(from, to, speed, delta);
    };
    now.progress = ease(now.progress, target.progress, 7);
    now.spin = ease(now.spin, target.spin, 5);
    now.tiltX = ease(now.tiltX, target.tiltX, 4);
    now.tiltY = ease(now.tiltY, target.tiltY, 4);

    let slide = 0;
    let tumble = 0;
    if (swap) {
      swap.time = Math.min(1, swap.time + delta / 1.1);
      const leaving = swap.time < 0.45;
      if (!leaving && !swap.painted) {
        upper.paint(swap.leather);
        swap.painted = true;
      }
      const t = leaving ? (swap.time / 0.45) ** 2 : 1 - (1 - (swap.time - 0.45) / 0.55) ** 3;
      const away = leaving ? t : 1 - t;
      slide = away * swap.direction * (leaving ? -1 : 1);
      tumble = away * swap.direction;
      moving = true;
      if (swap.time === 1) swap = null;
    }

    const pose = poseAt(width < 1024 ? phone : width < 1280 ? compact : desktop, now.progress);
    turntable.rotation.set(pose.pitch + now.tiltY * 0.12, 0, pose.roll + tumble * 1.5);
    turntable.position.set(slide * pose.width, Math.abs(tumble) * 1.6, 0);
    upper.root.rotation.y = pose.yaw + now.spin + now.tiltX * 0.22;

    shadowTurn.rotation.y = upper.root.rotation.y;
    shadowMaterial.opacity = pose.ground * (1 - Math.min(1, Math.abs(tumble) * 1.6));
    shadow.visible = pose.ground > 0.01;

    twinHolder.visible = pose.gone < 0.98;
    twinHolder.position.set(twinRest.x - pose.gone * 7, twinRest.y - pose.gone * 15, twinRest.z);
    twinHolder.rotation.set(twinRest.pitch - now.tiltY * 0.1, 0, twinRest.roll + pose.gone * 1.2);
    twin.root.rotation.y = twinRest.yaw - now.tiltX * 0.18 + pose.gone;

    for (const part of upper.parts.values()) {
      const raised = ease(lift.get(part.id) ?? 0, hovered === part.id ? 1 : 0, 9);
      lift.set(part.id, raised);
      part.group.position.copy(part.away).multiplyScalar(pose.apart * (1 + raised * 0.08));
      part.group.rotation.set(part.tilt.x * pose.apart, part.tilt.y * pose.apart, part.tilt.z * pose.apart);
      for (const material of part.materials) {
        material.emissive.copy(material.color);
        material.emissiveIntensity = raised * 0.45;
      }
      if (part.stitches) part.stitches.count = Math.round(part.stitches.instanceMatrix.count * pose.sewn);
    }

    const slope = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    // On wide screens the headline stops at the page width (1440px), so the pair does too.
    const wide = lerp(Math.max(1, width / 1440), 1, pose.gone);
    const seen = Math.max((pose.width * wide) / camera.aspect, pose.height);
    // A smaller pair would ride up the screen; keep its middle where it was.
    const drop = width < 1024 ? 0 : 3.97 * (1 / pose.height - 1 / seen) * (1 - pose.gone);
    camera.position.z = seen / slope;
    camera.setViewOffset(width, height, (0.5 - pose.x) * width, (0.5 - pose.y - drop) * height, width, height);
    camera.updateMatrixWorld();
    renderer.render(scene, camera);

    const labels: LabelPlace[] = [];
    if (pose.apart > 0.01) {
      for (const part of upper.parts.values()) {
        point.copy(part.anchor).applyMatrix4(part.group.matrixWorld).project(camera);
        labels.push({ id: part.id, x: ((point.x + 1) / 2) * width, y: ((1 - point.y) / 2) * height });
      }
    }
    onFrame(labels, pose.apart);
    return moving;
  };

  const tick = (time: number) => {
    frame = 0;
    const delta = Math.min(0.05, last ? (time - last) / 1000 : 0.016);
    last = time;
    if (draw(delta)) request();
    else last = 0;
  };
  function request() {
    if (!frame && visible && compiled) frame = requestAnimationFrame(tick);
  }

  const resize = () => {
    const box = canvas.getBoundingClientRect();
    if (!compiled || !box.width || !box.height) return;
    width = box.width;
    height = box.height;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, width < 1024 ? 1.75 : 2));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    // Redraw at once: changing the size clears the canvas.
    draw(0);
    request();
  };

  // Drag turns the shoe; moving a mouse over it tilts it and picks out parts.
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let drag: { id: number; x: number } | null = null;
  const hover = (part: PartId | null) => {
    if (part === hovered) return;
    hovered = part;
    onHover(part);
    request();
  };
  const pick = (event: PointerEvent) => {
    const box = canvas.getBoundingClientRect();
    pointer.set(((event.clientX - box.left) / box.width) * 2 - 1, 1 - ((event.clientY - box.top) / box.height) * 2);
    raycaster.setFromCamera(pointer, camera);
    const hit = raycaster.intersectObject(upper.root, true).find(({ object }) => object.userData.part);
    return (hit?.object.userData.part as PartId | undefined) ?? null;
  };
  const onDown = (event: PointerEvent) => {
    if (event.button !== 0) return;
    drag = { id: event.pointerId, x: event.clientX };
    canvas.setPointerCapture(event.pointerId);
    hover(pick(event));
  };
  const onMove = (event: PointerEvent) => {
    if (drag?.id === event.pointerId) {
      target.spin += (event.clientX - drag.x) * (width < 1024 ? 0.012 : 0.007);
      drag.x = event.clientX;
      request();
      return;
    }
    if (event.pointerType !== "mouse") return;
    if (!still) {
      target.tiltX = (event.clientX / window.innerWidth) * 2 - 1;
      target.tiltY = (event.clientY / window.innerHeight) * 2 - 1;
    }
    hover(pick(event));
    request();
  };
  const onUp = () => {
    drag = null;
  };
  const onLeave = () => {
    if (!drag) hover(null);
  };
  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerup", onUp);
  canvas.addEventListener("pointercancel", onUp);
  canvas.addEventListener("pointerleave", onLeave);

  const sizes = new ResizeObserver(resize);
  sizes.observe(canvas);
  const seen = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) request();
  });
  seen.observe(canvas);

  // Shaders compile off the main thread, so the page stays responsive meanwhile.
  const ready = renderer.compileAsync(scene, camera).then(() => {
    if (disposed) return;
    compiled = true;
    resize();
  });

  return {
    ready,
    setProgress(progress: number) {
      const value = clamp(progress, 0, 1);
      if (value === target.progress) return;
      // Scrolling hands the shoe back to the story, undoing any dragging.
      if (!drag) target.spin *= Math.exp(-Math.abs(value - target.progress) * 12);
      target.progress = value;
      request();
    },
    setLeather(next: Leather, direction: 1 | -1) {
      if (still) upper.paint(next);
      else swap = { time: 0, direction, leather: next, painted: false };
      request();
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(frame);
      visible = false;
      sizes.disconnect();
      seen.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
      canvas.removeEventListener("pointerleave", onLeave);
      twin.dispose();
      upper.dispose();
      shadow.geometry.dispose();
      shadowMaterial.dispose();
      shadowTexture.dispose();
      renderer.dispose();
    },
  };
}
