import { useEffect, useRef } from "react";
import * as THREE from "three";

function createCupCapTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  // Warm cream base
  ctx.fillStyle = "#FFB61D";
  ctx.fillRect(0, 0, 512, 512);

  // Inner circle cream label
  ctx.fillStyle = "#FFF7E8";
  ctx.beginPath();
  ctx.arc(256, 256, 178, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = "#231109";
  ctx.stroke();

  // Sip cutout
  ctx.fillStyle = "#231109";
  ctx.beginPath();
  ctx.ellipse(256, 118, 36, 15, 0, 0, Math.PI * 2);
  ctx.fill();

  // Badge pill
  ctx.fillStyle = "#231109";
  ctx.beginPath();
  ctx.ellipse(256, 186, 62, 28, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#FFF8EE";
  ctx.font = "900 20px FuturaCond, Arial Narrow, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("DAILY", 256, 183);
  ctx.fillStyle = "#FF7A3D";
  ctx.fillText("POUR", 256, 203);

  // Bold center title
  ctx.fillStyle = "#231109";
  ctx.font = "900 58px FuturaCond, Arial Narrow, sans-serif";
  ctx.fillText("HOUSE", 256, 272);
  ctx.fillText("ROAST", 256, 326);

  // Curved ring text
  ctx.font = "800 18px FuturaCond, Arial Narrow, sans-serif";
  const ringTop = "ROASTED IN SMALL BATCHES • FRESH DAILY";
  ctx.save();
  ctx.translate(256, 256);
  for (let i = 0; i < ringTop.length; i++) {
    const a = -Math.PI * 0.8 + (i / (ringTop.length - 1)) * Math.PI * 1.1;
    ctx.save();
    ctx.rotate(a + Math.PI / 2);
    ctx.fillText(ringTop[i], 0, -210);
    ctx.restore();
  }
  ctx.restore();

  // Bottom rim tag
  ctx.fillStyle = "#231109";
  ctx.font = "800 28px FuturaCond, Arial Narrow, sans-serif";
  ctx.fillText("ESPRESSO • BAR", 256, 466);

  // Barcode stripes
  ctx.fillStyle = "#231109";
  for (let i = 0; i < 16; i++) {
    ctx.fillRect(196 + i * 7.5, 355, i % 3 === 0 ? 4 : 2, 30);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

interface HeroCafeCanvasProps {
  onCupClick?: () => void;
}

/**
 * Interactive 3D roastery stamp canister / cup puck that sits at the curved
 * SweetTape-style hero horizon, rotates lazily with cursor inertia, and spins on click.
 */
export function HeroCafeCanvas({ onCupClick }: HeroCafeCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const spinVelocityRef = useRef(0);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 380;
    const height = container.clientHeight || 360;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 100);
    camera.position.set(0, 0.35, 6.2);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    container.appendChild(renderer.domElement);

    const amb = new THREE.AmbientLight(0xfff4e0, 1.35);
    scene.add(amb);

    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(4, 6, 5);
    scene.add(key);

    const rim = new THREE.DirectionalLight(0xffb61d, 1.1);
    rim.position.set(-5, -2, 3);
    scene.add(rim);

    const group = new THREE.Group();
    scene.add(group);

    // Thick tactile cylinder resembling SweetTape's tilted 3D cylindrical roll,
    // styled as a signature Daily Pour ceramic canister / coffee puck
    const radius = 1.48;
    const depth = 1.05;
    const sideMat = new THREE.MeshPhysicalMaterial({
      color: 0xe6d6bc,
      roughness: 0.38,
      metalness: 0.04,
      clearcoat: 0.35,
      clearcoatRoughness: 0.3,
    });
    const capTex = createCupCapTexture();
    const capMat = new THREE.MeshStandardMaterial({
      map: capTex,
      roughness: 0.32,
      metalness: 0.05,
    });
    const backMat = new THREE.MeshStandardMaterial({
      color: 0x3b1e0e,
      roughness: 0.55,
    });

    // Cylinder aligned toward camera along Z (rotateZ PI/2 aligns cap UV upright)
    const bodyGeo = new THREE.CylinderGeometry(radius, radius, depth, 64, 1, false);
    bodyGeo.rotateX(Math.PI / 2);
    const bodyMesh = new THREE.Mesh(bodyGeo, [sideMat, capMat, backMat]);
    bodyMesh.rotation.z = Math.PI / 2;
    group.add(bodyMesh);

    // Raised gold/brass seal rim
    const ringGeo = new THREE.TorusGeometry(radius * 0.985, 0.055, 20, 64);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xffb61d,
      roughness: 0.25,
      metalness: 0.35,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.position.z = depth / 2 + 0.01;
    group.add(ringMesh);

    // Subtle espresso inner ridge
    const innerRingGeo = new THREE.TorusGeometry(radius * 0.72, 0.025, 16, 48);
    const innerRingMat = new THREE.MeshStandardMaterial({ color: 0x231109, roughness: 0.5 });
    const innerRing = new THREE.Mesh(innerRingGeo, innerRingMat);
    innerRing.position.z = depth / 2 + 0.015;
    group.add(innerRing);

    // 3 orbiting mini roasted coffee beans
    const beanGroup = new THREE.Group();
    const beanGeo = new THREE.SphereGeometry(0.14, 16, 12);
    beanGeo.scale(1.35, 0.85, 0.95);
    const beanMat = new THREE.MeshStandardMaterial({ color: 0x3a1c0d, roughness: 0.4 });
    const beans: THREE.Mesh[] = [];
    for (let i = 0; i < 3; i++) {
      const b = new THREE.Mesh(beanGeo, beanMat);
      const a = (i / 3) * Math.PI * 2;
      b.position.set(Math.cos(a) * 2.05, Math.sin(a) * 2.05, 0.3);
      b.rotation.set(a, i * 0.9, 0.4);
      beanGroup.add(b);
      beans.push(b);
    }
    group.add(beanGroup);

    // Initial SweetTape-style three-quarter tilt
    group.rotation.set(-0.18, 0.46, 0.08);

    let targetX = 0.46;
    let targetY = -0.18;

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      targetX = 0.42 + nx * 0.32;
      targetY = -0.16 + ny * 0.22;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });

    let frame = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      frame = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      spinVelocityRef.current *= 0.94;
      group.rotation.y += (targetX - group.rotation.y) * 0.06 + spinVelocityRef.current * 0.16;
      group.rotation.x += (targetY - group.rotation.x) * 0.06;
      group.rotation.z = Math.sin(t * 1.1) * 0.05;
      group.position.y = Math.sin(t * 1.6) * 0.08;

      beanGroup.rotation.z = t * 0.35;
      beans.forEach((b, idx) => {
        b.rotation.x = t * 0.8 + idx;
        b.rotation.y = t * 0.6 + idx;
      });

      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 380;
      const h = container.clientHeight || 360;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      capTex.dispose();
      bodyGeo.dispose();
      ringGeo.dispose();
      innerRingGeo.dispose();
      beanGeo.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      role="button"
      tabIndex={0}
      aria-label="Interactive Daily Pour house roast medallion — click to spin"
      onClick={() => {
        spinVelocityRef.current = 1.8;
        onCupClick?.();
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          spinVelocityRef.current = 1.8;
          onCupClick?.();
        }
      }}
      className="h-[280px] w-[300px] sm:h-[330px] sm:w-[360px] select-none transition-transform duration-300 hover:scale-105"
    />
  );
}
