'use client';

import type * as ThreeModule from 'three';
import type { Object3D, Vector3 } from 'three';
import { useEffect, useRef } from 'react';
import { css } from 'styled-system/css';

// 캔버스 크기. 아래 face 스타일과 맞춘다.
const SIZE = 240;
// 모델 크기에 대한 안경 자리의 비율.
const GLASSES = { min: [0.215, 0.2443, 0.7561], max: [0.7936, 0.5, 0.9786] };
// 고개를 돌리는 최대 각도(라디안)와 따라가는 빠르기.
const TURN = { x: 0.3, y: 0.5 };
const EASE = 0.08;
// 손가락을 뗀 뒤 돌아오기까지 기다리는 시간.
const RETURN_MS = 1000;
// 스크롤하면 작아지며 오른쪽 아래 구석으로 간다. 화면 높이의 70%를 내리면 도착한다.
// scale은 휴대폰과 넓은 화면에서 줄어든 크기, right와 bottom은 구석에서 띄우는 거리(px).
const DOCK = { until: 0.7, scale: { phone: 0.32, wide: 0.42 }, right: 12, bottom: 24 };
// 휴대폰 첫 화면에서는 둘레의 궤도가 보이도록 얼굴을 200px로 줄인다.
const PHONE = 200;
// 휴대폰에서 구석에 있을 때 바라보는 방향. 글이 있는 왼쪽 위를 본다.
const READ = { x: -0.1, y: -0.35 };

const clamp = (v: number) => Math.max(-1, Math.min(1, v));
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

export default function Face() {
  const slot = useRef<HTMLDivElement>(null);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const spot = slot.current;
    const el = ref.current;
    if (!spot || !el) return;
    let stop = () => {};
    let cancelled = false;

    const wide = matchMedia('(min-width: 720px)');
    let docked = 0;
    const place = () => {
      const s = spot.getBoundingClientRect();
      const { clientWidth: w, clientHeight: h } = document.documentElement;
      const scale = wide.matches ? DOCK.scale.wide : DOCK.scale.phone;
      const start = wide.matches ? 1 : PHONE / SIZE;
      docked = ease(Math.min(1, scrollY / (h * DOCK.until)));
      const x0 = s.left;
      const y0 = s.top + scrollY;
      const x1 = w - SIZE * scale - DOCK.right;
      const y1 = h - SIZE * scale - DOCK.bottom;
      el.style.transform = `translate(${x0 + (x1 - x0) * docked}px, ${y0 + (y1 - y0) * docked}px) scale(${start + (scale - start) * docked})`;
    };
    place();
    window.addEventListener('scroll', place, { passive: true });
    window.addEventListener('resize', place);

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
      head.rotation.order = 'YXZ';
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

      // 커서나 화면을 쓸어 넘기는 손가락을 바라본다. 움직임 줄이기 설정에서는 정면만 본다.
      if (!matchMedia('(prefers-reduced-motion: no-preference)').matches) {
        stop = () => {
          renderer.dispose();
          canvas.remove();
        };
        return;
      }
      const target = { x: 0, y: 0 };
      let frame = 0;
      let back = 0;
      let touching = false;
      const tick = () => {
        head.rotation.x += (target.x - head.rotation.x) * EASE;
        head.rotation.y += (target.y - head.rotation.y) * EASE;
        renderer.render(scene, camera);
        const done = Math.abs(target.x - head.rotation.x) < 0.001 && Math.abs(target.y - head.rotation.y) < 0.001;
        frame = done ? 0 : requestAnimationFrame(tick);
      };
      const turn = (x: number, y: number) => {
        target.x = x;
        target.y = y;
        if (!frame) frame = requestAnimationFrame(tick);
      };
      const look = (clientX: number, clientY: number) => {
        const r = canvas.getBoundingClientRect();
        const dx = (clientX - (r.left + r.width / 2)) / (window.innerWidth / 2);
        const dy = (clientY - (r.top + r.height / 2)) / (window.innerHeight / 2);
        turn(clamp(dy) * TURN.x, clamp(dx) * TURN.y);
      };
      // 손가락이 없을 때 볼 곳. 휴대폰은 구석으로 갈수록 글 쪽을 본다.
      const rest = () => (wide.matches ? turn(0, 0) : turn(READ.x * docked, READ.y * docked));
      // 터치는 아래 touch 이벤트가 맡는다. pointer 이벤트는 스크롤이 시작되면 끊긴다.
      let cursor: { x: number; y: number } | null = null;
      const onPointer = (e: PointerEvent) => {
        if (e.pointerType === 'touch') return;
        cursor = { x: e.clientX, y: e.clientY };
        look(cursor.x, cursor.y);
      };
      const onTouch = (e: TouchEvent) => {
        touching = true;
        clearTimeout(back);
        back = 0;
        const t = e.touches[0];
        if (t) look(t.clientX, t.clientY);
      };
      const onTouchEnd = () => {
        touching = false;
        clearTimeout(back);
        back = window.setTimeout(() => {
          back = 0;
          rest();
        }, RETURN_MS);
      };
      // 스크롤로 얼굴 자리가 바뀌어도 커서를 계속 바라본다.
      const onScroll = () => {
        if (cursor) look(cursor.x, cursor.y);
        else if (!touching && !back) rest();
      };
      window.addEventListener('pointermove', onPointer);
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('touchstart', onTouch, { passive: true });
      window.addEventListener('touchmove', onTouch, { passive: true });
      window.addEventListener('touchend', onTouchEnd);
      window.addEventListener('touchcancel', onTouchEnd);

      stop = () => {
        window.removeEventListener('pointermove', onPointer);
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('touchstart', onTouch);
        window.removeEventListener('touchmove', onTouch);
        window.removeEventListener('touchend', onTouchEnd);
        window.removeEventListener('touchcancel', onTouchEnd);
        clearTimeout(back);
        cancelAnimationFrame(frame);
        renderer.dispose();
        canvas.remove();
      };
    })().catch((e) => console.error(e));

    return () => {
      cancelled = true;
      stop();
      window.removeEventListener('scroll', place);
      window.removeEventListener('resize', place);
    };
  }, []);

  return (
    <div ref={slot} className={face} aria-hidden>
      <div ref={ref} className={float} />
    </div>
  );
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

// 그림 크기라 토큰 밖 값을 쓴다.
const face = css({ w: { base: '[200px]', md: '[240px]' }, h: { base: '[200px]', md: '[240px]' }, mx: 'auto' });
const float = css({
  position: 'fixed',
  top: '0',
  left: '0',
  zIndex: '5',
  w: '[240px]',
  h: '[240px]',
  transformOrigin: 'top left',
  willChange: 'transform',
});
