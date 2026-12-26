import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useTheme } from "@/src/providers/ThemeProvider";

function starSprite() {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 30);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.35, "rgba(255,255,255,0.55)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function starField(count, spread, size, color, map) {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * spread;
    positions[i * 3 + 1] = (Math.random() - 0.5) * spread;
    positions[i * 3 + 2] = (Math.random() - 0.5) * spread;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({
    color,
    size,
    map,
    transparent: true,
    opacity: 0.95,
    depthWrite: false,
    alphaTest: 0.02,
    sizeAttenuation: true,
  });
  return new THREE.Points(geo, mat);
}

export default function SpaceCanvas({ hero = false, dim = false }) {
  const mount = useRef(null);
  const { mode } = useTheme();

  useEffect(() => {
    const el = mount.current;
    if (!el) return;

    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dark = mode !== "light";
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(dark ? 0x070b14 : 0xe8eef8, dark ? 0.035 : 0.028);

    const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 80);
    camera.position.set(0, 0, 8);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    renderer.setClearColor(dark ? 0x070b14 : 0xe8eef8, 1);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    el.appendChild(renderer.domElement);

    const starColor = dark ? 0xd7e6ff : 0x7f97b8;
    const sprite = starSprite();
    const far = starField(900, 50, 0.09, starColor, sprite);
    const mid = starField(400, 32, 0.13, 0x2f74e8, sprite);
    const near = starField(120, 18, 0.18, dark ? 0x6aa2f0 : 0x2f74e8, sprite);
    scene.add(far, mid, near);

    const light = new THREE.PointLight(0x2f74e8, dark ? 2.4 : 1.4, 24);
    light.position.set(2, 1.5, 6);
    scene.add(light);
    scene.add(new THREE.AmbientLight(0xffffff, dark ? 0.25 : 0.7));

    const loader = new THREE.TextureLoader();
    const group = new THREE.Group();
    scene.add(group);

    let logo;
    let logoBaseY = 0;
    const placeLogo = () => {
      const w = el.clientWidth || innerWidth;
      const narrow = w < 900;
      logoBaseY = hero ? (narrow ? -1.6 : 0.15) : 0;
      group.position.set(hero ? (narrow ? 1.6 : 3.15) : 0, logoBaseY, 0);
      if (logo) logo.scale.setScalar(hero ? (narrow ? 0.34 : 0.78) : 1);
      if (logo) logo.visible = !(hero && narrow);
    };
    if (hero) {
      loader.load(`${import.meta.env.BASE_URL}ura-logo.png?v=3`, (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.premultiplyAlpha = false;
        tex.needsUpdate = true;
        const mat = new THREE.MeshBasicMaterial({
          map: tex,
          transparent: true,
          alphaTest: 0.35,
          depthWrite: false,
          depthTest: false,
          fog: false,
          side: THREE.DoubleSide,
        });
        const geo = new THREE.PlaneGeometry(3.4, 3.4);
        logo = new THREE.Mesh(geo, mat);
        group.add(logo);
        placeLogo();
      });
    }

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let boost = 0;
    let travel = 0;
    let raf = 0;
    let last = performance.now();

    const resize = () => {
      const w = el.clientWidth || innerWidth;
      const h = el.clientHeight || innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      placeLogo();
    };
    resize();

    const onMove = (e) => {
      pointer.tx = (e.clientX / innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / innerHeight - 0.5) * 2;
    };
    const onDown = () => {
      boost = Math.min(2.2, boost + 1);
    };
    const onScroll = () => {
      boost = Math.min(1.6, boost + 0.15);
    };

    addEventListener("pointermove", onMove, { passive: true });
    addEventListener("pointerdown", onDown);
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", resize);

    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 4);
      pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 4);
      boost *= Math.pow(0.08, dt);
      if (!reduce) travel += (0.35 + boost * 2.4) * dt;

      camera.position.x = pointer.x * 0.55;
      camera.position.y = -pointer.y * 0.35;
      camera.lookAt(pointer.x * 0.2, -pointer.y * 0.1, 0);

      far.rotation.z = travel * 0.01;
      mid.position.z = ((travel * 0.8) % 8) - 4;
      near.position.z = ((travel * 1.4) % 6) - 3;

      group.rotation.y = pointer.x * 0.35;
      group.rotation.x = pointer.y * 0.2;
      if (!reduce) group.position.y = logoBaseY + Math.sin(now / 900) * 0.08;

      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };

    if (reduce) {
      renderer.render(scene, camera);
    } else {
      raf = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", onMove);
      removeEventListener("pointerdown", onDown);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", resize);
      renderer.dispose();
      el.removeChild(renderer.domElement);
    };
  }, [mode, hero]);

  return (
    <div
      ref={mount}
      className="space-canvas"
      style={{ opacity: dim ? 0.28 : 1 }}
      aria-hidden="true"
    />
  );
}
