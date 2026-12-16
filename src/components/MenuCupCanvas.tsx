import { useEffect, useRef } from "react";
import * as THREE from "three";
import type { CafeMenuItem } from "../data/cafeMenu";

function makeBadgeTexture(item: CafeMenuItem): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = item.palette.coasterPrimary;
  ctx.fillRect(0, 0, 512, 512);

  ctx.fillStyle = "#FFF8EE";
  ctx.beginPath();
  ctx.arc(256, 256, 174, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 7;
  ctx.strokeStyle = item.palette.coasterSecondary;
  ctx.stroke();

  // Sip notch
  ctx.fillStyle = item.palette.coasterSecondary;
  ctx.beginPath();
  ctx.ellipse(256, 120, 34, 14, 0, 0, Math.PI * 2);
  ctx.fill();

  // Brand crest
  ctx.fillStyle = item.palette.coasterSecondary;
  ctx.beginPath();
  ctx.ellipse(256, 184, 58, 25, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#FFF8EE";
  ctx.font = "900 18px FuturaCond, Arial Narrow, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("DAILY", 256, 181);
  ctx.fillStyle = item.palette.bg;
  ctx.fillText("POUR", 256, 199);

  // Item headline
  ctx.fillStyle = item.palette.coasterSecondary;
  const parts = item.shortLabel.split(" ");
  ctx.font = "900 54px FuturaCond, Arial Narrow, sans-serif";
  ctx.fillText(parts[0], 256, 266);
  ctx.font = "900 48px FuturaCond, Arial Narrow, sans-serif";
  ctx.fillText(parts.slice(1).join(" ") || "HOUSE", 256, 318);

  // Spec arc text
  ctx.font = "800 16px FuturaCond, Arial Narrow, sans-serif";
  const ring = item.specText;
  ctx.save();
  ctx.translate(256, 256);
  for (let i = 0; i < ring.length; i++) {
    const a = -Math.PI * 0.78 + (i / Math.max(1, ring.length - 1)) * Math.PI * 1.15;
    ctx.save();
    ctx.rotate(a + Math.PI / 2);
    ctx.fillText(ring[i], 0, -210);
    ctx.restore();
  }
  ctx.restore();

  // Bottom pill tag
  ctx.fillStyle = item.palette.coasterSecondary;
  ctx.font = "900 26px FuturaCond, Arial Narrow, sans-serif";
  ctx.fillText(item.coasterTag, 256, 464);

  // Barcode accent
  for (let i = 0; i < 16; i++) {
    ctx.fillRect(198 + i * 7.2, 344, i % 2 === 0 ? 3.8 : 1.8, 26);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

interface MenuCupCanvasProps {
  item: CafeMenuItem;
  onSpin?: () => void;
}

/**
 * Centerpiece 3D interactive cafe product model inside the Multi-Theme Orbital Slider.
 * Builds a thick tactile medallion / 3D pastry or cup silhouette depending on `item.kind`,
 * draggable & clickable with spring damping.
 */
export function MenuCupCanvas({ item, onSpin }: MenuCupCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const boostRef = useRef(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const w = container.clientWidth || 380;
    const h = container.clientHeight || 380;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, w / h, 0.1, 100);
    camera.position.set(0, 0.15, 6.2);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xfff7ea, 1.4));
    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(3, 5, 5);
    scene.add(key);
    const fill = new THREE.DirectionalLight(new THREE.Color(item.palette.ring), 0.9);
    fill.position.set(-4, -2, 3);
    scene.add(fill);

    const group = new THREE.Group();
    scene.add(group);

    const disposables: Array<{ dispose: () => void }> = [];
    const capTex = makeBadgeTexture(item);
    disposables.push(capTex);

    if (item.kind === "brioche-ring") {
      // Sculpted glossy glazed brioche donut ring + sprinkle confetti
      const doughGeo = new THREE.TorusGeometry(1.12, 0.56, 36, 72);
      const doughMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(item.palette.cupSecondary),
        roughness: 0.55,
      });
      const dough = new THREE.Mesh(doughGeo, doughMat);
      group.add(dough);
      disposables.push(doughGeo, doughMat);

      const glazeGeo = new THREE.TorusGeometry(1.13, 0.52, 32, 72);
      const glazeMat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(item.palette.cupPrimary),
        roughness: 0.14,
        clearcoat: 1,
        clearcoatRoughness: 0.08,
      });
      const glaze = new THREE.Mesh(glazeGeo, glazeMat);
      glaze.position.z = 0.09;
      group.add(glaze);
      disposables.push(glazeGeo, glazeMat);

      // Center seal sticker disc floating inside brioche box/tag feel
      const tagGeo = new THREE.CylinderGeometry(0.55, 0.55, 0.08, 36);
      tagGeo.rotateX(Math.PI / 2);
      const tagMat = new THREE.MeshStandardMaterial({ map: capTex, roughness: 0.3 });
      const tag = new THREE.Mesh(tagGeo, [new THREE.MeshStandardMaterial({ color: 0xffffff }), tagMat, tagMat]);
      tag.position.set(1.15, -1.05, 0.45);
      tag.rotation.z = -0.18;
      group.add(tag);
      disposables.push(tagGeo, tagMat);
    } else {
      // Bold front-facing SweetTape-style tactile 3D cafe medallion roll + cup body silhouette
      const radius = 1.56;
      const depth = 0.88;
      const sideMat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(item.palette.cupPrimary),
        roughness: 0.28,
        clearcoat: 0.55,
        clearcoatRoughness: 0.2,
      });
      const frontMat = new THREE.MeshStandardMaterial({
        map: capTex,
        roughness: 0.25,
      });
      const backMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(item.palette.cupAccent),
        roughness: 0.5,
      });

      const puckGeo = new THREE.CylinderGeometry(radius, radius, depth, 64);
      puckGeo.rotateX(Math.PI / 2);
      const puck = new THREE.Mesh(puckGeo, [sideMat, frontMat, backMat]);
      puck.rotation.z = Math.PI / 2;
      group.add(puck);
      disposables.push(puckGeo, sideMat, frontMat, backMat);

      // Secondary accent inner band (cream / oat / foam stripe)
      const stripeGeo = new THREE.CylinderGeometry(radius * 1.004, radius * 1.004, depth * 0.34, 64, 1, true);
      stripeGeo.rotateX(Math.PI / 2);
      const stripeMat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(item.palette.cupSecondary),
        roughness: 0.35,
        side: THREE.DoubleSide,
      });
      const stripe = new THREE.Mesh(stripeGeo, stripeMat);
      group.add(stripe);
      disposables.push(stripeGeo, stripeMat);

      // Floating tactile accent garnish (ice cube or crema sphere)
      const garnishGeo =
        item.kind === "matcha-glass" || item.kind === "yuzu-tonic"
          ? new THREE.BoxGeometry(0.42, 0.42, 0.42)
          : new THREE.SphereGeometry(0.28, 24, 24);
      const garnishMat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(item.palette.ring),
        roughness: 0.12,
        transmission: item.kind === "yuzu-tonic" ? 0.55 : 0.1,
        transparent: true,
        opacity: 0.9,
      });
      const g1 = new THREE.Mesh(garnishGeo, garnishMat);
      g1.position.set(-1.62, 1.12, 0.35);
      const g2 = new THREE.Mesh(garnishGeo, garnishMat);
      g2.position.set(1.55, -1.08, 0.35);
      g2.scale.setScalar(0.76);
      group.add(g1, g2);
      disposables.push(garnishGeo, garnishMat);
    }

    // Pop-in animation on item change
    group.scale.setScalar(0.68);
    group.rotation.set(-0.1, -0.45, 0.08);

    let dragging = false;
    let prevX = 0;
    let prevY = 0;
    let velX = 0;
    let velY = 0;

    const onDown = (e: PointerEvent) => {
      dragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      velX = dx * 0.012;
      velY = dy * 0.012;
      group.rotation.y += velX;
      group.rotation.x += velY;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onUp = () => {
      dragging = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerup", onUp);

    let raf = 0;
    const clock = new THREE.Clock();
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const t = clock.getElapsedTime();

      group.scale.lerp(new THREE.Vector3(1, 1, 1), 0.12);
      boostRef.current *= 0.92;

      if (!dragging) {
        velX *= 0.92;
        velY *= 0.92;
        group.rotation.y += velX + boostRef.current * 0.14;
        group.rotation.x += velY;
        group.rotation.y += (Math.sin(t * 0.9) * 0.24 - group.rotation.y) * 0.025;
        group.rotation.x += (-0.08 + Math.cos(t * 0.7) * 0.1 - group.rotation.x) * 0.03;
      }

      group.position.y = Math.sin(t * 1.45) * 0.09;
      renderer.render(scene, camera);
    };
    tick();

    const onResize = () => {
      if (!container) return;
      const nw = container.clientWidth || 380;
      const nh = container.clientHeight || 380;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      dom.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("resize", onResize);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (dom.parentNode === container) container.removeChild(dom);
    };
  }, [item]);

  return (
    <div
      ref={containerRef}
      role="button"
      tabIndex={0}
      aria-label={`Interactive 3D ${item.name} — drag or click to spin`}
      onClick={() => {
        boostRef.current = 1.6;
        onSpin?.();
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          boostRef.current = 1.6;
          onSpin?.();
        }
      }}
      className="h-[290px] w-[290px] sm:h-[360px] sm:w-[360px] cursor-grab active:cursor-grabbing select-none"
    />
  );
}
