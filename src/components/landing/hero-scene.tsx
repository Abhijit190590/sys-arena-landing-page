"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import Image from "next/image";
import * as THREE from "three";

/** A cursor-responsive emblem with a subtle floating motion. */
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
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    } catch (error) {
      console.error("[HeroScene] WebGL is unavailable; the static logo fallback remains visible.", error);
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.z = 6.2;

    const assembly = new THREE.Group();
    const logoGroup = new THREE.Group();
    assembly.add(logoGroup);
    scene.add(assembly);
    const orbitHighlights = Array.from(container.querySelectorAll<HTMLElement>("[data-orbit-highlight]"));
    const orbitTweens: gsap.core.Tween[] = [];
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
    const logo = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 3.2), logoMaterial);
    logo.position.z = 0.04;
    logo.renderOrder = 1;
    logoGroup.add(logo);

    const render = () => renderer.render(scene, camera);
    let alive = true;
    // Render only while the hero is on screen: the ticker idles once the section scrolls away.
    let rendering = false;
    const startRendering = () => {
      if (rendering) return;
      rendering = true;
      gsap.ticker.add(render);
    };
    const stopRendering = () => {
      if (!rendering) return;
      rendering = false;
      gsap.ticker.remove(render);
    };
    if (!reducedMotion) {
      gsap.to(logoGroup.position, {
        y: 0.045,
        duration: 3.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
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

    const spring = { duration: 0.72, ease: "elastic.out(1, 0.78)" };
    const tiltX = gsap.quickTo(assembly.rotation, "x", spring);
    const tiltY = gsap.quickTo(assembly.rotation, "y", spring);
    const tiltZ = gsap.quickTo(assembly.rotation, "z", spring);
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
      gsap.killTweensOf(assembly.rotation);
      gsap.killTweensOf(assembly.position);
      orbitTweens.forEach((tween) => tween.kill());
      stopRendering();
      texture.dispose();
      logo.geometry.dispose();
      logoMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="scene3d relative aspect-square w-72 max-w-full touch-pan-y sm:w-[360px] lg:w-[440px]"
      role="img"
      aria-label="SYS-ARENA logo with subtle pointer-responsive movement."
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
