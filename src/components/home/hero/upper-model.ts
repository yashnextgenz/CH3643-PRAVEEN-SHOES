import * as THREE from "three";

/**
 * A shoe upper built from its pattern pieces.
 *
 * Everything sits on one surface, S(sigma, v): sigma runs round the shoe
 * (0 = toe, +1/-1 = back of the heel, sign = side) and v runs from the
 * bottom edge (0) to the topline (1). Pieces are regions of that surface,
 * which is why they close up exactly when the upper comes back together.
 */

export type PartId = "toe" | "vamp" | "quarterL" | "quarterR" | "eyestayL" | "eyestayR" | "tongue" | "counter" | "collar" | "lining" | "laces";

type Vec = [number, number, number];
type Row = { base: [number, number]; top: Vec; rise: Vec; arrive: Vec };

// One half of the shoe from toe to heel, in units of about 3 cm.
const rows: Row[] = [
  { base: [10, 0], top: [6.3, 2.3, 0], rise: [1, 3.1, 0], arrive: [-4, 1.2, 0] },
  { base: [9.65, 0.8], top: [6.22, 2.36, 0.22], rise: [0.8, 3.05, 0.5], arrive: [-3.6, 1.3, -0.8] },
  { base: [8.7, 1.42], top: [5.9, 2.58, 0.36], rise: [0.4, 3, 0.9], arrive: [-2.6, 1.6, -1.6] },
  { base: [7.2, 1.72], top: [5.1, 3.05, 0.42], rise: [0, 3, 1.1], arrive: [-1.2, 2, -1.9] },
  { base: [5.6, 1.5], top: [4.3, 3.5, 0.5], rise: [-0.1, 3.2, 0.9], arrive: [-0.5, 2.4, -1.6] },
  { base: [4, 1.18], top: [3.6, 3.78, 0.66], rise: [-0.1, 3.6, 0.6], arrive: [-0.2, 3, -1] },
  { base: [2.6, 1.2], top: [2.6, 3.15, 0.95], rise: [0, 3.2, 0.6], arrive: [0, 2.8, -0.3] },
  { base: [1.3, 1.2], top: [1.4, 2.85, 0.88], rise: [0, 3, 0.5], arrive: [0, 2.6, -0.2] },
  { base: [0.4, 0.85], top: [0.45, 3.1, 0.5], rise: [-0.3, 3, 0.4], arrive: [0.1, 2.8, -0.1] },
  { base: [0, 0], top: [0.2, 3.3, 0], rise: [-0.6, 3, 0], arrive: [0.1, 2.8, 0] },
];

const heelRow = rows.length - 1;
const centre = new THREE.Vector3(5, 1.9, 0);

function loop(pick: (row: Row) => Vec) {
  const half = rows.map(pick);
  const other = half.slice(1, heelRow).reverse().map(([x, y, z]): Vec => [x, y, -z]);
  const curve = new THREE.CatmullRomCurve3([...half, ...other].map((p) => new THREE.Vector3(...p)), true, "catmullrom", 0.5);
  return (sigma: number, target: THREE.Vector3) => curve.getPoint((((sigma / 2) % 1) + 1) % 1, target);
}

const toeSpring = (x: number) => 0.4 * Math.max(0, (x - 6.5) / 3.5) ** 2;
const baseAt = loop(({ base: [x, z] }) => [x, toeSpring(x), z]);
const topAt = loop(({ top }) => top);
const riseAt = loop(({ rise }) => rise);
const arriveAt = loop(({ arrive }) => arrive);

type Surface = (s: number, v: number, target: THREE.Vector3) => THREE.Vector3;

const a = new THREE.Vector3();
const b = new THREE.Vector3();
const c = new THREE.Vector3();
const d = new THREE.Vector3();

const shoeSurface: Surface = (s, v, target) => {
  baseAt(s, a);
  topAt(s, b);
  riseAt(s, c);
  arriveAt(s, d);
  const v2 = v * v;
  const v3 = v2 * v;
  return target
    .set(0, 0, 0)
    .addScaledVector(a, 2 * v3 - 3 * v2 + 1)
    .addScaledVector(c, v3 - 2 * v2 + v)
    .addScaledVector(b, 3 * v2 - 2 * v3)
    .addScaledVector(d, v3 - v2)
    .sub(centre);
};

const tongueLine = new THREE.CatmullRomCurve3(
  [[7.1, 1.7, 0], [6.2, 2.27, 0], [5.2, 2.86, 0], [4.2, 3.45, 0], [3.4, 3.98, 0], [3, 4.42, 0]].map((p) => new THREE.Vector3(...(p as Vec))),
);
/** Tongue: s runs across it from -1 to 1, v from the vamp to the top. */
const tongueSurface: Surface = (s, v, target) => {
  tongueLine.getPoint(v, target);
  const corner = 1 - 0.35 * Math.max(0, (v - 0.86) / 0.14) ** 2;
  const halfWidth = (0.62 + 0.38 * v) * corner;
  target.y -= 0.42 * s * s * (0.5 + 0.5 * v);
  target.x -= 0.22 * s * s * v;
  target.z = -s * halfWidth;
  return target.sub(centre);
};

const du = new THREE.Vector3();
const dv = new THREE.Vector3();
const here = new THREE.Vector3();
function place(surface: Surface, s: number, v: number, height: number, position: THREE.Vector3, normal: THREE.Vector3) {
  const e = 0.004;
  const v0 = Math.min(Math.max(v, e), 1 - e);
  surface(s + e, v0, du).sub(surface(s - e, v0, here));
  surface(s, v0 + e, dv).sub(surface(s, v0 - e, here));
  normal.crossVectors(dv, du).normalize();
  surface(s, v, position).addScaledVector(normal, height);
}

/** Edge positions are packed closer together so the cut edge can be rounded. */
function spread(count: number) {
  const edge = [0, 0.004, 0.012, 0.025, 0.045];
  const inner = Array.from({ length: count + 1 }, (_, i) => 0.07 + (0.86 * i) / count);
  return [...edge, ...inner, ...edge.map((x) => 1 - x).reverse()];
}

type Patch = (x: number, y: number) => [number, number];
type PieceOptions = { surface?: Surface; lift: number; thickness: number; nx: number; ny: number; grain?: [number, number] };

function piece(patch: Patch, { surface = shoeSurface, lift, thickness, nx, ny, grain = [9, 3] }: PieceOptions) {
  const xs = spread(nx);
  const ys = spread(ny);
  const width = xs.length;
  const flat = xs.map((x) => ys.map((y) => patch(x, y)));
  const world = flat.map((col) => col.map(([s, v]) => surface(s, v, new THREE.Vector3())));

  // Distance walked along the surface from each side, for the rounded edge.
  const fromEdge = (line: THREE.Vector3[]) => {
    const sum = [0];
    for (let i = 1; i < line.length; i++) sum.push(sum[i - 1] + line[i].distanceTo(line[i - 1]));
    return sum.map((value) => Math.min(value, sum[sum.length - 1] - value));
  };
  const down = world.map(fromEdge);
  const across = ys.map((_, j) => fromEdge(world.map((col) => col[j])));

  const positions: number[] = [];
  const uvs: number[] = [];
  const index: number[] = [];
  const position = new THREE.Vector3();
  const normal = new THREE.Vector3();
  const radius = thickness * 1.1;
  ys.forEach((_, j) =>
    xs.forEach((_, i) => {
      const [s, v] = flat[i][j];
      const t = Math.min(1, Math.min(down[i][j], across[j][i]) / radius);
      place(surface, s, v, lift + thickness * Math.sqrt(1 - (1 - t) ** 2), position, normal);
      positions.push(position.x, position.y, position.z);
      uvs.push(s * grain[0], v * grain[1]);
      if (i < width - 1 && j < ys.length - 1) {
        const n = j * width + i;
        index.push(n, n + width, n + 1, n + 1, n + width, n + width + 1);
      }
    }),
  );
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  return geometry;
}

const mix = THREE.MathUtils.lerp;
const quarterFront = (v: number) => mix(0.5, 0.115, v ** 1.25);
const eyestayDepth = (s: number) => mix(0.12, 0.23, THREE.MathUtils.smoothstep(s, 0.12, 0.5));
const capLine = (s: number) => 0.4 * Math.sqrt(Math.max(0.004, 1 - (s / 0.275) ** 2));
const counterTop = (s: number) => 0.66 - 5.2 * s * s;
const eyeletSigmas = [0.185, 0.265, 0.345, 0.425, 0.505];

/** Tileable cell noise, close to the pebble of full-grain leather. */
function grainTexture() {
  const size = 256;
  const cells = 26;
  const step = size / cells;
  let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const points = Array.from({ length: cells * cells }, () => [random(), random()]);
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const cx = Math.floor(x / step);
      const cy = Math.floor(y / step);
      let first = 9;
      let second = 9;
      for (let oy = -1; oy <= 1; oy++) {
        for (let ox = -1; ox <= 1; ox++) {
          const p = points[((cy + oy + cells) % cells) * cells + ((cx + ox + cells) % cells)];
          const distance = Math.hypot(cx + ox + p[0] - x / step, cy + oy + p[1] - y / step);
          if (distance < first) {
            second = first;
            first = distance;
          } else if (distance < second) second = distance;
        }
      }
      const value = Math.min(1, (second - first) * 2.4) * 215 + random() * 40;
      data.set([value, value, value, 255], (y * size + x) * 4);
    }
  }
  const texture = new THREE.DataTexture(data, size, size);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

export type Leather = { main: string; trim: string; thread: string };
export type Part = {
  id: PartId;
  group: THREE.Group;
  /** Where the part floats to when the upper comes apart. */
  away: THREE.Vector3;
  tilt: THREE.Euler;
  /** A point on the part, for its label. */
  anchor: THREE.Vector3;
  stitches?: THREE.InstancedMesh;
  materials: THREE.MeshPhysicalMaterial[];
};

export function buildUpper(detail: number) {
  const root = new THREE.Group();
  const parts = new Map<PartId, Part>();
  const grain = grainTexture();
  const n = (count: number) => Math.max(4, Math.round(count * detail));

  const leather = (roughness: number, bump: number) =>
    new THREE.MeshPhysicalMaterial({ roughness, bumpMap: grain, bumpScale: bump, clearcoat: 0.22, clearcoatRoughness: 0.45 });
  const suede = new THREE.MeshStandardMaterial({ color: "#8f8d8a", roughness: 1, side: THREE.BackSide });
  const liningMaterial = new THREE.MeshStandardMaterial({ color: "#c9c8c6", roughness: 0.9, side: THREE.DoubleSide });
  const thread = new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.6 });
  const lace = new THREE.MeshStandardMaterial({ color: "#f4f4f2", roughness: 0.85 });
  const steel = new THREE.MeshStandardMaterial({ color: "#b9bbbf", roughness: 0.3, metalness: 0.35 });
  const dark = new THREE.MeshStandardMaterial({ color: "#101011", roughness: 1 });
  const main: THREE.MeshPhysicalMaterial[] = [];
  const trim: THREE.MeshPhysicalMaterial[] = [];

  const add = (id: PartId, away: Vec, tilt: Vec, anchor: [number, number], surface: Surface = shoeSurface) => {
    const group = new THREE.Group();
    root.add(group);
    const part: Part = {
      id,
      group,
      away: new THREE.Vector3(...away),
      tilt: new THREE.Euler(...tilt),
      anchor: new THREE.Vector3(),
      materials: [],
    };
    place(surface, anchor[0], anchor[1], 0.25, part.anchor, new THREE.Vector3());
    parts.set(id, part);
    return part;
  };

  const skin = (part: Part, geometry: THREE.BufferGeometry, tone: "main" | "trim") => {
    const material = leather(tone === "main" ? 0.5 : 0.42, tone === "main" ? 0.55 : 0.45);
    (tone === "main" ? main : trim).push(material);
    part.materials.push(material);
    const outer = new THREE.Mesh(geometry, material);
    outer.userData.part = part.id;
    part.group.add(outer, new THREE.Mesh(geometry, suede));
  };

  type Seam = { path: (t: number) => [number, number]; height: number; surface?: Surface };
  const sew = (part: Part, seams: Seam[]) => {
    const matrices: THREE.Matrix4[] = [];
    const p = new THREE.Vector3();
    const q = new THREE.Vector3();
    const normal = new THREE.Vector3();
    const side = new THREE.Vector3();
    const along = new THREE.Vector3();
    for (const { path, height, surface = shoeSurface } of seams) {
      const samples = 240;
      let carried = 0;
      place(surface, ...path(0), height, p, normal);
      for (let i = 1; i <= samples; i++) {
        place(surface, ...path(i / samples), height, q, normal);
        carried += q.distanceTo(p);
        if (carried >= 0.165) {
          carried = 0;
          along.subVectors(q, p).normalize();
          side.crossVectors(along, normal).normalize();
          normal.crossVectors(side, along);
          matrices.push(new THREE.Matrix4().makeBasis(side, along, normal).setPosition(q));
        }
        p.copy(q);
      }
    }
    const mesh = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.024, 0.075, 3, 6), thread, matrices.length);
    matrices.forEach((matrix, i) => mesh.setMatrixAt(i, matrix));
    mesh.computeBoundingSphere();
    part.stitches = mesh;
    part.group.add(mesh);
  };

  // Lining and insole board: the light inside of the shoe.
  const lining = add("lining", [0, 0, 0], [0, 0, 0], [0.8, 0.5]);
  lining.group.add(new THREE.Mesh(piece((x, y) => [mix(-1, 1, x), y], { lift: -0.05, thickness: 0.001, nx: n(80), ny: n(14) }), liningMaterial));
  const outline = new THREE.Shape(Array.from({ length: 64 }, (_, i) => baseAt(i / 32, a)).map(({ x, z }) => new THREE.Vector2(x, z)));
  const board = new THREE.ShapeGeometry(outline);
  const boardPoints = board.attributes.position;
  for (let i = 0; i < boardPoints.count; i++) {
    const x = boardPoints.getX(i);
    boardPoints.setXYZ(i, x - centre.x, toeSpring(x) + 0.03 - centre.y, boardPoints.getY(i));
  }
  board.computeVertexNormals();
  lining.group.add(new THREE.Mesh(board, liningMaterial));

  const vamp = add("vamp", [1.5, 0.75, 0], [0, 0, 0], [0.09, 0.74]);
  skin(vamp, piece((x, y) => [mix(-1, 1, x) * (quarterFront(y) + 0.05), y], { lift: 0, thickness: 0.06, nx: n(56), ny: n(26) }), "main");

  const toe = add("toe", [3.7, 0.15, 0], [0, 0, 0.06], [0.05, 0.22]);
  skin(toe, piece((x, y) => { const s = mix(-0.268, 0.268, x); return [s, y * capLine(s)]; }, { lift: 0.05, thickness: 0.07, nx: n(44), ny: n(16) }), "trim");
  sew(toe, [0.025, 0.05].map((inset) => ({ height: 0.125, path: (t) => { const s = mix(-0.235, 0.235, t); return [s, Math.max(0.01, capLine(s) - inset)]; } })));

  for (const sign of [1, -1]) {
    const left = sign === 1;
    const quarter = add(left ? "quarterL" : "quarterR", [-0.5, -0.1, sign * 2.5], [sign * 0.1, 0, 0], [sign * 0.62, 0.38]);
    // Mirrored pieces run the other way so their faces still point outwards.
    const run = (x: number) => (left ? x : 1 - x);
    skin(quarter, piece((x, y) => [sign * mix(quarterFront(y), 1, run(x)), y], { lift: 0.05, thickness: 0.065, nx: n(48), ny: n(22) }), "main");
    sew(quarter, [
      ...[0.017, 0.034].map((inset) => ({ height: 0.12, path: (t: number): [number, number] => [sign * (quarterFront(t * 0.82) + inset), t * 0.82] })),
      { height: 0.12, path: (t) => [sign * mix(0.6, 0.97, t), 0.83] },
    ]);

    const eyestay = add(left ? "eyestayL" : "eyestayR", [0.3, 1.5, sign * 1.5], [sign * 0.18, 0, 0], [sign * 0.42, 0.9]);
    skin(eyestay, piece((x, y) => { const s = mix(0.12, 0.575, run(x)); return [sign * s, 1 - eyestayDepth(s) * (1 - y)]; }, { lift: 0.11, thickness: 0.06, nx: n(36), ny: n(8) }), "trim");
    sew(eyestay, [
      { height: 0.17, path: (t) => { const s = mix(0.135, 0.56, t); return [sign * s, 1 - eyestayDepth(s) + 0.024]; } },
      { height: 0.17, path: (t) => [sign * mix(0.135, 0.56, t), 0.972] },
    ]);
    for (const s of eyeletSigmas) {
      const position = new THREE.Vector3();
      const normal = new THREE.Vector3();
      place(shoeSurface, sign * s, 1 - eyestayDepth(s) * 0.5, 0.175, position, normal);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.034, 8, 20), steel);
      const hole = new THREE.Mesh(new THREE.CircleGeometry(0.09, 16), dark);
      for (const mesh of [ring, hole]) {
        mesh.position.copy(position);
        mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal);
        eyestay.group.add(mesh);
      }
    }
  }

  const counter = add("counter", [-2.7, 0.1, 0], [0, 0, -0.06], [0.93, 0.35]);
  skin(counter, piece((x, y) => { const s = mix(-0.24, 0.24, x); return [1 + s, y * counterTop(s)]; }, { lift: 0.11, thickness: 0.065, nx: n(32), ny: n(16) }), "trim");
  skin(counter, piece((x, y) => [1 + mix(-0.03, 0.03, x), mix(0.6, 1, y)], { lift: 0.14, thickness: 0.05, nx: n(8), ny: n(12) }), "trim");
  sew(counter, [0.035, 0.065].map((inset) => ({ height: 0.175, path: (t) => { const s = mix(-0.225, 0.225, t); return [1 + s, counterTop(s) - inset]; } })));

  const collar = add("collar", [-0.7, 1.9, 0], [0, 0, 0], [0.74, 1]);
  const rim = new THREE.CatmullRomCurve3(Array.from({ length: 40 }, (_, i) => topAt(mix(0.565, 1.435, i / 39), new THREE.Vector3()).sub(centre)));
  const roll = new THREE.TubeGeometry(rim, n(90), 0.13, n(12), false);
  // Stretch the grain to match the flat pieces instead of running in ridges.
  const rollUv = roll.attributes.uv;
  for (let i = 0; i < rollUv.count; i++) rollUv.setXY(i, rollUv.getX(i) * 6, rollUv.getY(i) * 0.6);
  skin(collar, roll, "trim");
  for (const t of [0, 1]) {
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.13, 14, 10), collar.materials[0]);
    cap.position.copy(rim.getPoint(t));
    collar.group.add(cap);
  }

  const tongue = add("tongue", [0.1, 2.35, 0], [0, 0, -0.08], [0, 0.88], tongueSurface);
  skin(tongue, piece((x, y) => [mix(1, -1, x), y], { surface: tongueSurface, lift: 0, thickness: 0.12, nx: n(16), ny: n(28), grain: [1, 5] }), "main");
  sew(tongue, [{ surface: tongueSurface, height: 0.125, path: (t) => { const angle = Math.PI * t; return [Math.cos(angle) * 0.8, 0.62 + 0.32 * Math.sin(angle) ** 0.5]; } }]);

  const laces = add("laces", [0.5, 3.1, 0], [0, 0, 0], [0.345, 1]);
  for (const s of eyeletSigmas) {
    const ends = [1, -1].map((sign) => {
      const p = new THREE.Vector3();
      place(shoeSurface, sign * s, 1 - eyestayDepth(s) * 0.5, 0.17, p, new THREE.Vector3());
      return p;
    });
    const shoulders = [1, -1].map((sign) => {
      const p = new THREE.Vector3();
      place(shoeSurface, sign * s, 1 - eyestayDepth(s) * 0.12, 0.27, p, new THREE.Vector3());
      return p;
    });
    const middle = shoulders[0].clone().add(shoulders[1]).multiplyScalar(0.5).add(new THREE.Vector3(0.03, 0.05, 0));
    const geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([ends[0], shoulders[0], middle, shoulders[1], ends[1]]), 28, 0.085, 8, false);
    laces.group.add(new THREE.Mesh(geometry, lace));
  }

  const paint = (leather: Leather) => {
    main.forEach((material) => material.color.set(leather.main));
    trim.forEach((material) => material.color.set(leather.trim));
    thread.color.set(leather.thread);
  };

  /** A second upper that shares all geometry and only owns its colours. */
  const twin = () => {
    const copy = root.clone();
    const own = new Map<THREE.Material, THREE.MeshStandardMaterial>([...main, ...trim, thread].map((material) => [material, material.clone()]));
    copy.traverse((object) => {
      if (object instanceof THREE.Mesh) object.material = own.get(object.material) ?? object.material;
    });
    return {
      root: copy,
      paint(leather: Leather) {
        main.forEach((material) => own.get(material)?.color.set(leather.main));
        trim.forEach((material) => own.get(material)?.color.set(leather.trim));
        own.get(thread)?.color.set(leather.thread);
      },
      dispose: () => own.forEach((material) => material.dispose()),
    };
  };

  const dispose = () => {
    const seen = new Set<{ dispose: () => void }>([grain]);
    root.traverse((object) => {
      if (!(object instanceof THREE.Mesh)) return;
      seen.add(object.geometry);
      seen.add(object.material);
      if (object instanceof THREE.InstancedMesh) object.dispose();
    });
    seen.forEach((resource) => resource.dispose());
  };

  return { root, parts, paint, twin, dispose };
}
