'use client';

import type * as ThreeModule from 'three';
import type { Object3D, Vector3 } from 'three';
import { useEffect, useRef } from 'react';
import { css } from 'styled-system/css';

// 캔버스 크기. 아래 face 스타일과 맞춘다.
const SIZE = 240;
// 모델 크기에 대한 안경 자리의 비율.
const GLASSES = { min: [0.215, 0.2443, 0.7561], max: [0.7936, 0.5, 0.9786] };

export default function Face() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let stop = () => {};
    let cancelled = false;

    (async () => {
      const THREE = await import('three');
      const { GLTFLoader } = await import('three/examples/jsm/loaders/GLTFLoader.js');
      const { MeshoptDecoder } = await import('three/examples/jsm/libs/meshopt_decoder.module.js');
      const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
      const gltf = await loader.loadAsync('/face.glb');
      if (cancelled) return;

      const model = gltf.scene;
      model.add(glasses(THREE, model));
      const box = new THREE.Box3().setFromObject(model);
      const size = box.getSize(new THREE.Vector3());
      model.position.sub(box.getCenter(new THREE.Vector3()));
      const head = new THREE.Group();
      head.add(model);
      head.scale.setScalar(2.2 / Math.max(size.x, size.y));

      const scene = new THREE.Scene();
      scene.add(head);
      const camera = new THREE.PerspectiveCamera(22, 1, 0.1, 100);
      camera.position.z = 6;
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(SIZE, SIZE);
      const canvas = renderer.domElement;
      el.appendChild(canvas);

      renderer.render(scene, camera);

      stop = () => {
        renderer.dispose();
        canvas.remove();
      };
    })().catch((e) => console.error(e));

    return () => {
      cancelled = true;
      stop();
    };
  }, []);

  return <div ref={ref} className={face} aria-hidden />;
}

type Three = typeof ThreeModule;

// 모델에는 안경이 없어서 얇은 선으로 그린다.
function glasses(THREE: Three, model: Object3D) {
  model.updateMatrixWorld(true);
  const mb = new THREE.Box3().setFromObject(model);
  const ms = mb.getSize(new THREE.Vector3());
  const gb = new THREE.Box3(
    new THREE.Vector3(...GLASSES.min).multiply(ms).add(mb.min),
    new THREE.Vector3(...GLASSES.max).multiply(ms).add(mb.min),
  );
  const c = gb.getCenter(new THREE.Vector3());
  const sz = gb.getSize(new THREE.Vector3());
  const material = new THREE.MeshBasicMaterial({ color: 0x3b3633 });
  const R = 0.0045;
  const a = sz.x * 0.185;
  const b = sz.y * 0.44;
  const dx = sz.x * 0.24;
  const z = gb.max.z - 0.012;
  const tube = (points: Vector3[], closed = false, segments = 24) =>
    new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points, closed), segments, R, 8, closed),
      material,
    );
  const v = (x: number, y: number, zz: number) => new THREE.Vector3(x, y, zz);

  const group = new THREE.Group();
  // 둥근 사각형 렌즈 두 개
  for (const cx of [c.x - dx, c.x + dx]) {
    const points = [];
    for (let i = 0; i < 64; i++) {
      const t = (i / 64) * Math.PI * 2;
      const co = Math.cos(t);
      const si = Math.sin(t);
      const outer = Math.sign(co) === Math.sign(cx - c.x) ? 1 : 0;
      points.push(
        v(
          cx + a * Math.sign(co) * Math.abs(co) ** (2 / 2.3),
          c.y + b * Math.sign(si) * Math.abs(si) ** (2 / 2.3),
          z + 0.01 - 0.008 * Math.abs(co) * outer,
        ),
      );
    }
    group.add(tube(points, true, 128));
  }
  // 코걸이
  group.add(
    tube([v(c.x - dx + a, c.y + b * 0.35, z), v(c.x, c.y + b * 0.5, z + 0.006), v(c.x + dx - a, c.y + b * 0.35, z)]),
  );
  // 다리
  for (const s of [-1, 1]) {
    const x0 = c.x + s * (dx + a);
    const xs = c.x + s * 0.288;
    const y = c.y + b * 0.3;
    group.add(
      tube([v(x0, y, z - 0.005), v(x0 + s * 0.006, y, z - 0.02), v(xs, y, z - 0.06), v(xs + s * 0.004, y, z - 0.2)]),
    );
  }
  return group;
}

const face = css({
  // 그림 크기라 토큰 밖 값을 쓴다.
  w: '[240px]',
  h: '[240px]',
  mx: 'auto',
});
