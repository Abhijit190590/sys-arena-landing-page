"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import Image from "next/image";
import * as THREE from "three";

/** The SYS-ARENA mark inside a slow, pointer-responsive orbital arena. */
export function HeroScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fallbackRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch (error) {
      console.error("[HeroScene] WebGL is unavailable; the static logo fallback remains visible.", error);
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1 : 1.35),
    );
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.z = 6.2;

    const assembly = new THREE.Group();
    const coreGroup = new THREE.Group();
    const orbitalGroup = new THREE.Group();
    const logoGroup = new THREE.Group();
    coreGroup.scale.setScalar(1.12);
    orbitalGroup.scale.setScalar(1.12);
    assembly.add(coreGroup, orbitalGroup);
    assembly.add(logoGroup);
    scene.add(assembly);
    const orbitHighlights = Array.from(container.querySelectorAll<HTMLElement>("[data-orbit-highlight]"));
    const orbitTweens: gsap.core.Tween[] = [];

    const coreGeometry = new THREE.IcosahedronGeometry(1.3, 2);
    const core = new THREE.Mesh(
      coreGeometry,
      new THREE.MeshBasicMaterial({
        color: 0x176b68,
        transparent: true,
        opacity: 0.12,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
    );
    coreGroup.add(core);
    coreGroup.add(
      new THREE.LineSegments(
        new THREE.WireframeGeometry(coreGeometry),
        new THREE.LineBasicMaterial({
          color: 0xa8d8d4,
          transparent: true,
          opacity: 0.62,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        }),
      ),
    );

    const nodeCount = window.innerWidth < 768 ? 28 : 48;
    const nodePositions = new Float32Array(nodeCount * 3);
    for (let i = 0; i < nodeCount; i += 1) {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const angle = i * 2.399963;
      nodePositions[i * 3] = Math.cos(angle) * radius * 1.32;
      nodePositions[i * 3 + 1] = y * 1.32;
      nodePositions[i * 3 + 2] = Math.sin(angle) * radius * 1.32;
    }
    const nodeGeometry = new THREE.BufferGeometry();
    nodeGeometry.setAttribute("position", new THREE.BufferAttribute(nodePositions, 3));
    coreGroup.add(
      new THREE.Points(
        nodeGeometry,
        new THREE.PointsMaterial({
          color: 0x58b5a2,
          size: 0.035,
          transparent: true,
          opacity: 0.82,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        }),
      ),
    );

    const addOrbit = (tilt: THREE.Euler, color: number, opacity: number) => {
      const orbit = new THREE.Mesh(
        new THREE.TorusGeometry(1.68, 0.008, 3, 128),
        new THREE.MeshBasicMaterial({
          color,
          transparent: true,
          opacity,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        }),
      );
      orbit.rotation.copy(tilt);
      orbitalGroup.add(orbit);
    };
    addOrbit(new THREE.Euler(1.15, 0.18, 0.12), 0x58b5a2, 0.72);
    addOrbit(new THREE.Euler(0.35, 1.08, -0.5), 0xa8d8d4, 0.48);
    addOrbit(new THREE.Euler(1.72, -0.42, 0.86), 0xbba477, 0.38);

    const texture = new THREE.TextureLoader().load(
      "/logo-mark.png",
      () => {
        if (!alive) return;
        if (fallbackRef.current) fallbackRef.current.style.opacity = "0";
        canvas.style.opacity = "1";
        render();
      },
      undefined,
      (error) => {
        console.error("[HeroScene] Could not load /logo-mark.png; the static logo fallback remains visible.", error);
      },
    );
    texture.colorSpace = THREE.SRGBColorSpace;

    const logoMaterial = new THREE.MeshBasicMaterial({
      map: texture,
      transparent: true,
      depthTest: true,
      depthWrite: true,
      toneMapped: false,
    });
    const logo = new THREE.Mesh(new THREE.PlaneGeometry(2.05, 2.35), logoMaterial);
    logo.position.z = 0.62;
    logo.renderOrder = 3;
    logoGroup.add(logo);

    const render = () => renderer.render(scene, camera);
    // Capped at 30 frames a second: these are slow rotations, so faster drawing only costs battery.
    let lastFrameAt = 0;
    const renderFrame = (time: number) => {
      if (time - lastFrameAt < 0.032) return;
      lastFrameAt = time;
      render();
    };
    const loops: gsap.core.Tween[] = [];
    let alive = true;
    // Render only while the hero is on screen: the ticker idles once the section scrolls away.
    let rendering = false;
    const startRendering = () => {
      if (rendering) return;
      rendering = true;
      gsap.ticker.add(renderFrame);
      [...loops, ...orbitTweens].forEach((tween) => tween.resume());
    };
    const stopRendering = () => {
      if (!rendering) return;
      rendering = false;
      gsap.ticker.remove(renderFrame);
      [...loops, ...orbitTweens].forEach((tween) => tween.pause());
    };
    if (!reducedMotion) {
      loops.push(
        gsap.to(logoGroup.position, {
          y: 0.045,
          duration: 3.8,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        }),
        gsap.to(coreGroup.rotation, {
          y: Math.PI * 2,
          duration: 34,
          repeat: -1,
          ease: "none",
        }),
        gsap.to(orbitalGroup.rotation, {
          z: Math.PI * 2,
          duration: 72,
          repeat: -1,
          ease: "none",
        }),
      );
      orbitHighlights.forEach((highlight, index) => {
        orbitTweens.push(
          gsap.to(highlight, {
            rotation: 360,
            duration: 54 + index * 15,
            ease: "none",
            repeat: -1,
          }),
        );
      });
      startRendering();
    }
    // Render only while the hero is visible, so the canvas costs nothing after it scrolls away.
    const visibility = new IntersectionObserver(
      ([entry]) => (entry?.isIntersecting ? startRendering() : stopRendering()),
    );
    if (!reducedMotion) visibility.observe(container);

    const pointerEase = { duration: 0.8, ease: "power3.out" };
    const tiltX = gsap.quickTo(assembly.rotation, "x", pointerEase);
    const tiltY = gsap.quickTo(assembly.rotation, "y", pointerEase);
    const tiltZ = gsap.quickTo(assembly.rotation, "z", pointerEase);
    const moveX = gsap.quickTo(assembly.position, "x", { duration: 0.65, ease: "power3.out" });
    const moveY = gsap.quickTo(assembly.position, "y", { duration: 0.65, ease: "power3.out" });
    const onPointerMove = (event: PointerEvent) => {
      if (reducedMotion) return;
      const rect = container.getBoundingClientRect();
      const x = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width) * 2 - 1));
      const y = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height) * 2 - 1));
      tiltX(-y * 0.075);
      tiltY(x * 0.13);
      tiltZ(-x * 0.018);
      moveX(x * 0.075);
      moveY(-y * 0.055);
    };

    const returnToCenter = () => {
      tiltX(0);
      tiltY(0);
      tiltZ(0);
      moveX(0);
      moveY(0);
    };

    const onPointerLeave = (event: PointerEvent) => {
      if (event.pointerType !== "touch") returnToCenter();
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType !== "touch") return;
      container.setPointerCapture(event.pointerId);
      onPointerMove(event);
    };

    const onPointerUp = (event: PointerEvent) => {
      if (event.pointerType === "touch") returnToCenter();
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const width = Math.max(1, rect.width);
      const height = Math.max(1, rect.height);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      render();
    };

    const observer = new ResizeObserver(resize);
    observer.observe(container);
    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerleave", onPointerLeave);
    container.addEventListener("pointerdown", onPointerDown);
    container.addEventListener("pointerup", onPointerUp);
    container.addEventListener("pointercancel", onPointerUp);
    resize();

    return () => {
      alive = false;
      observer.disconnect();
      visibility.disconnect();
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
      container.removeEventListener("pointerdown", onPointerDown);
      container.removeEventListener("pointerup", onPointerUp);
      container.removeEventListener("pointercancel", onPointerUp);
      gsap.killTweensOf(logoGroup.position);
      gsap.killTweensOf(coreGroup.rotation);
      gsap.killTweensOf(orbitalGroup.rotation);
      gsap.killTweensOf(assembly.rotation);
      gsap.killTweensOf(assembly.position);
      orbitTweens.forEach((tween) => tween.kill());
      stopRendering();
      scene.traverse((object) => {
        if (
          object instanceof THREE.Mesh ||
          object instanceof THREE.Points ||
          object instanceof THREE.LineSegments
        ) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material)
            ? object.material
            : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      texture.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="scene3d relative aspect-square w-72 max-w-full touch-pan-y sm:w-[360px] lg:w-[440px]"
      role="img"
      aria-label="SYS-ARENA logo inside an animated orbital wireframe."
    >
      <div className="hero-orbits" aria-hidden="true">
        <span className="hero-orbit hero-orbit--horizontal">
          <span className="hero-orbit__highlight" data-orbit-highlight />
        </span>
        <span className="hero-orbit hero-orbit--diagonal-a">
          <span className="hero-orbit__highlight" data-orbit-highlight />
        </span>
        <span className="hero-orbit hero-orbit--diagonal-b">
          <span className="hero-orbit__highlight" data-orbit-highlight />
        </span>
      </div>
      <Image
        ref={fallbackRef}
        src="/logo-mark.png"
        alt=""
        width={256}
        height={256}
        priority
        className="hero-logo-fallback"
        aria-hidden="true"
      />
      <canvas ref={canvasRef} className="hero-logo-canvas relative z-10 h-full w-full" aria-hidden="true" />
    </div>
  );
}
