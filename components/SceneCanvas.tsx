"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const PALETTE = ["#ff6a3a", "#f2c14e", "#5fbfa5", "#ffb08f"].map((c) => new THREE.Color(c));

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Shared = {
  scroll: { current: number };
  pointer: { x: number; y: number };
  reduced: boolean;
  mobile: boolean;
};

/* ---------- soft round points with cursor response ---------- */
const pointVert = /* glsl */ `
  attribute float aSize;
  attribute vec3 aColor;
  uniform float uScale;
  uniform vec2 uPointer;
  uniform float uPixelRatio;
  varying vec3 vColor;
  varying float vBoost;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vec4 clip = projectionMatrix * mv;
    vec2 ndc = clip.xy / clip.w;
    float d = distance(ndc, uPointer);
    float boost = smoothstep(0.35, 0.0, d);
    vBoost = boost;
    vColor = aColor;
    gl_PointSize = aSize * uPixelRatio * uScale * (1.0 + boost * 1.4) / -mv.z;
    gl_Position = clip;
  }
`;
const pointFrag = /* glsl */ `
  uniform float uOpacity;
  varying vec3 vColor;
  varying float vBoost;
  void main() {
    float r = length(gl_PointCoord - 0.5);
    if (r > 0.5) discard;
    float core = smoothstep(0.5, 0.0, r);
    float a = pow(core, 1.6) * uOpacity;
    vec3 c = mix(vColor, vec3(1.0), pow(core, 4.0) * 0.55 + vBoost * 0.35);
    gl_FragColor = vec4(c, a * (1.0 + vBoost * 0.8));
  }
`;

function makePointMaterial(opacity: number, scale: number) {
  return new THREE.ShaderMaterial({
    vertexShader: pointVert,
    fragmentShader: pointFrag,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uScale: { value: scale },
      uPointer: { value: new THREE.Vector2(10, 10) },
      uOpacity: { value: opacity },
      uPixelRatio: { value: 1 },
    },
  });
}

/* ---------- the illuminated central structure ---------- */
const coreVert = /* glsl */ `
  varying vec3 vN; varying vec3 vV;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vN = normalize(normalMatrix * normal);
    vV = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`;
const coreFrag = /* glsl */ `
  uniform float uTime;
  varying vec3 vN; varying vec3 vV;
  void main() {
    float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.2);
    vec3 a = vec3(1.0, 0.42, 0.23);
    vec3 b = vec3(0.95, 0.76, 0.31);
    vec3 c = mix(a, b, 0.5 + 0.5 * sin(uTime * 0.6));
    gl_FragColor = vec4(c * (0.25 + f * 1.3), 0.18 + f * 0.75);
  }
`;

function Core({ shared }: { shared: Shared }) {
  const g = useRef<THREE.Group>(null!);
  const outer = useRef<THREE.LineSegments>(null!);
  const mid = useRef<THREE.LineSegments>(null!);
  const inner = useRef<THREE.Mesh>(null!);
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: coreVert,
        fragmentShader: coreFrag,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: { uTime: { value: 0 } },
      }),
    []
  );
  const edgesA = useMemo(() => new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.25, 1)), []);
  const edgesB = useMemo(() => new THREE.EdgesGeometry(new THREE.DodecahedronGeometry(1.85, 0)), []);

  useFrame((s, dt) => {
    mat.uniforms.uTime.value = s.clock.elapsedTime;
    if (!shared.reduced) {
      outer.current.rotation.y += dt * 0.12;
      outer.current.rotation.x += dt * 0.05;
      mid.current.rotation.y -= dt * 0.08;
      mid.current.rotation.z += dt * 0.04;
      inner.current.rotation.y += dt * 0.25;
      const voice = (window as unknown as { __ypmLevel?: number }).__ypmLevel ?? 0;
      const p = 1 + Math.sin(s.clock.elapsedTime * 1.1) * 0.025 + voice * 0.35;
      inner.current.scale.setScalar(p);
      outer.current.scale.setScalar(1 + voice * 0.12);
    }
    g.current.rotation.x = THREE.MathUtils.lerp(g.current.rotation.x, shared.pointer.y * 0.25, 0.04);
    g.current.rotation.y = THREE.MathUtils.lerp(g.current.rotation.y, shared.pointer.x * 0.35, 0.04);
  });

  return (
    <group ref={g}>
      <lineSegments ref={outer} geometry={edgesA}>
        <lineBasicMaterial color="#ffa57d" transparent opacity={0.55} blending={THREE.AdditiveBlending} depthWrite={false} />
      </lineSegments>
      <lineSegments ref={mid} geometry={edgesB}>
        <lineBasicMaterial color="#5fbfa5" transparent opacity={0.22} blending={THREE.AdditiveBlending} depthWrite={false} />
      </lineSegments>
      <mesh ref={inner} material={mat}>
        <icosahedronGeometry args={[0.72, 3]} />
      </mesh>
    </group>
  );
}

/* ---------- knowledge graph: nodes, edges, data streams ---------- */
function Graph({ shared }: { shared: Shared }) {
  const group = useRef<THREE.Group>(null!);
  const streamPts = useRef<THREE.Points>(null!);
  const { gl } = useThree();
  const N = shared.mobile ? 46 : 92;
  const P = shared.mobile ? 50 : 110;

  const data = useMemo(() => {
    const rnd = mulberry32(11);
    const pos: THREE.Vector3[] = [];
    for (let i = 0; i < N; i++) {
      const u = rnd() * 2 - 1;
      const th = rnd() * Math.PI * 2;
      const s = Math.sqrt(1 - u * u);
      const r = 2.7 + rnd() * 2.0;
      pos.push(new THREE.Vector3(s * Math.cos(th) * r, u * r * 0.85, s * Math.sin(th) * r));
    }
    const edgeSet = new Set<string>();
    const edges: [number, number][] = [];
    for (let i = 0; i < N; i++) {
      const near = pos
        .map((p, j) => ({ j, d: p.distanceTo(pos[i]) }))
        .filter((o) => o.j !== i)
        .sort((a, b) => a.d - b.d)
        .slice(0, 2);
      for (const { j, d } of near) {
        if (d > 2.6) continue;
        const k = i < j ? `${i}-${j}` : `${j}-${i}`;
        if (!edgeSet.has(k)) {
          edgeSet.add(k);
          edges.push([i, j]);
        }
      }
    }
    const nodeCol = pos.map((_, i) => PALETTE[Math.floor(rnd() * PALETTE.length)]);

    const nPos = new Float32Array(N * 3);
    const nCol = new Float32Array(N * 3);
    const nSize = new Float32Array(N);
    pos.forEach((p, i) => {
      nPos.set([p.x, p.y, p.z], i * 3);
      nCol.set([nodeCol[i].r, nodeCol[i].g, nodeCol[i].b], i * 3);
      nSize[i] = 0.9 + rnd() * 1.4;
    });

    const lPos = new Float32Array(edges.length * 6);
    const lCol = new Float32Array(edges.length * 6);
    edges.forEach(([a, b], i) => {
      lPos.set([pos[a].x, pos[a].y, pos[a].z, pos[b].x, pos[b].y, pos[b].z], i * 6);
      lCol.set([nodeCol[a].r, nodeCol[a].g, nodeCol[a].b, nodeCol[b].r, nodeCol[b].g, nodeCol[b].b], i * 6);
    });

    const sPos = new Float32Array(P * 3);
    const sCol = new Float32Array(P * 3);
    const sSize = new Float32Array(P);
    const st = Array.from({ length: P }, () => ({
      e: Math.floor(rnd() * edges.length),
      t: rnd(),
      v: 0.15 + rnd() * 0.3,
      dir: rnd() > 0.5 ? 1 : -1,
    }));
    for (let i = 0; i < P; i++) {
      sCol.set([1, 0.82, 0.6], i * 3);
      sSize[i] = 0.7 + rnd() * 0.5;
    }
    return { pos, edges, nPos, nCol, nSize, lPos, lCol, sPos, sCol, sSize, st };
  }, [N, P]);

  const nodeMat = useMemo(() => makePointMaterial(1, 60), []);
  const streamMat = useMemo(() => makePointMaterial(0.95, 42), []);

  useFrame((s, dt) => {
    const pr = gl.getPixelRatio();
    nodeMat.uniforms.uPixelRatio.value = pr;
    streamMat.uniforms.uPixelRatio.value = pr;
    nodeMat.uniforms.uPointer.value.set(shared.pointer.x, shared.pointer.y);
    streamMat.uniforms.uPointer.value.set(shared.pointer.x, shared.pointer.y);

    if (!shared.reduced) {
      group.current.rotation.y += dt * 0.035;
      const attr = streamPts.current.geometry.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < P; i++) {
        const o = data.st[i];
        o.t += o.v * dt * o.dir;
        if (o.t > 1 || o.t < 0) {
          o.e = Math.floor(Math.random() * data.edges.length);
          o.t = o.dir > 0 ? 0 : 1;
        }
        const [a, b] = data.edges[o.e];
        const pa = data.pos[a];
        const pb = data.pos[b];
        attr.setXYZ(i, pa.x + (pb.x - pa.x) * o.t, pa.y + (pb.y - pa.y) * o.t, pa.z + (pb.z - pa.z) * o.t);
      }
      attr.needsUpdate = true;
    }
    // scroll: slow orbit and drift
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, shared.scroll.current * 0.9, 0.05);
  });

  return (
    <group ref={group}>
      <points material={nodeMat}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" array={data.nPos} count={N} itemSize={3} />
          <bufferAttribute attach="attributes-aColor" array={data.nCol} count={N} itemSize={3} />
          <bufferAttribute attach="attributes-aSize" array={data.nSize} count={N} itemSize={1} />
        </bufferGeometry>
      </points>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" array={data.lPos} count={data.edges.length * 2} itemSize={3} />
          <bufferAttribute attach="attributes-color" array={data.lCol} count={data.edges.length * 2} itemSize={3} />
        </bufferGeometry>
        <lineBasicMaterial vertexColors transparent opacity={0.26} blending={THREE.AdditiveBlending} depthWrite={false} />
      </lineSegments>
      <points ref={streamPts} material={streamMat}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" array={data.sPos} count={P} itemSize={3} />
          <bufferAttribute attach="attributes-aColor" array={data.sCol} count={P} itemSize={3} />
          <bufferAttribute attach="attributes-aSize" array={data.sSize} count={P} itemSize={1} />
        </bufferGeometry>
      </points>
    </group>
  );
}

/* ---------- far dust for depth ---------- */
function Dust({ shared }: { shared: Shared }) {
  const ref = useRef<THREE.Points>(null!);
  const n = shared.mobile ? 160 : 380;
  const { gl } = useThree();
  const mat = useMemo(() => makePointMaterial(0.5, 36), []);
  const geo = useMemo(() => {
    const rnd = mulberry32(5);
    const p = new Float32Array(n * 3);
    const c = new Float32Array(n * 3);
    const s = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const r = 7 + rnd() * 9;
      const th = rnd() * Math.PI * 2;
      const u = rnd() * 2 - 1;
      const q = Math.sqrt(1 - u * u);
      p.set([q * Math.cos(th) * r, u * r * 0.7, q * Math.sin(th) * r], i * 3);
      const col = PALETTE[Math.floor(rnd() * 4)];
      c.set([col.r * 0.7, col.g * 0.7, col.b * 0.7], i * 3);
      s[i] = 0.6 + rnd() * 0.9;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(p, 3));
    g.setAttribute("aColor", new THREE.BufferAttribute(c, 3));
    g.setAttribute("aSize", new THREE.BufferAttribute(s, 1));
    return g;
  }, [n]);
  useFrame((_, dt) => {
    mat.uniforms.uPixelRatio.value = gl.getPixelRatio();
    if (!shared.reduced) ref.current.rotation.y -= dt * 0.012;
  });
  return <points ref={ref} geometry={geo} material={mat} />;
}

/* ---------- camera rig: cursor parallax and scroll choreography ---------- */
function Rig({ shared, children }: { shared: Shared; children: React.ReactNode }) {
  const g = useRef<THREE.Group>(null!);
  const { camera, size } = useThree();
  useFrame(() => {
    const aspect = size.width / size.height;
    const wide = aspect > 1.15;
    const s = shared.scroll.current;
    // hero: structure sits to the right on wide screens, centered above text on narrow ones
    const heroX = wide ? 2.5 : 0;
    const heroY = wide ? 0 : 1.4;
    const farX = wide ? 3.6 : 0;
    const t = THREE.MathUtils.smoothstep(s, 0, 0.12);
    const tx = THREE.MathUtils.lerp(heroX, farX, t);
    const ty = THREE.MathUtils.lerp(heroY, wide ? 0 : 0.8, t);
    g.current.position.x = THREE.MathUtils.lerp(g.current.position.x, tx, 0.06);
    g.current.position.y = THREE.MathUtils.lerp(g.current.position.y, ty, 0.06);
    const sc = wide ? 1 : 0.78;
    g.current.scale.setScalar(THREE.MathUtils.lerp(g.current.scale.x, sc, 0.06));
    const camZ = (wide ? 9.5 : 11.5) + s * 2.5;
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, camZ, 0.05);
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, shared.pointer.x * 0.5, 0.04);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, shared.pointer.y * 0.35, 0.04);
    camera.lookAt(0, 0, 0);
  });
  return <group ref={g}>{children}</group>;
}

export default function SceneCanvas({ onReady }: { onReady?: () => void }) {
  const shared = useMemo<Shared>(() => {
    const mobile = typeof window !== "undefined" && window.matchMedia("(max-width: 768px)").matches;
    const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return { scroll: { current: 0 }, pointer: { x: 10, y: 10 }, reduced, mobile };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      shared.scroll.current = max > 0 ? Math.min(1, window.scrollY / max) : 0;
    };
    const onMove = (e: PointerEvent) => {
      shared.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      shared.pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    const onLeave = () => {
      shared.pointer.x = 10;
      shared.pointer.y = 10;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [shared]);

  return (
    <Canvas
      dpr={shared.mobile ? [1, 1.25] : [1, 1.6]}
      camera={{ position: [0, 0, 9.5], fov: 45, near: 0.1, far: 60 }}
      gl={{ antialias: !shared.mobile, alpha: true, powerPreference: "high-performance" }}
      onCreated={() => onReady?.()}
      aria-hidden
    >
      <Rig shared={shared}>
        <Core shared={shared} />
        <Graph shared={shared} />
      </Rig>
      <Dust shared={shared} />
    </Canvas>
  );
}
