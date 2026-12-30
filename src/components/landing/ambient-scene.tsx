"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

type Ripple = {
  group: THREE.Group;
  particles: THREE.Points;
  velocities: Float32Array;
  age: number;
};

export function AmbientScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: false,
        powerPreference: "high-performance",
      });
    } catch (error) {
      console.error("[AmbientScene] WebGL is unavailable; the static fallback remains visible.", error);
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1 : 1.35),
    );
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x0b1a1d, 0);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0b1a1d, 0.045);
    const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 80);
    camera.position.set(0, 0, 13);

    const world = new THREE.Group();
    scene.add(world);

    const imperialTeal = 0x176b68;
    const deepTeal = 0x102428;
    const oceanJade = 0x39958b;
    const mutedSeafoam = 0x8bafa7;
    const platinum = 0xc8d5d1;
    const ivory = 0xf2f1e9;
    const gold = 0xbba477;

    const structureMaterial = new THREE.MeshPhysicalMaterial({
      color: imperialTeal,
      emissive: deepTeal,
      emissiveIntensity: 0.42,
      metalness: 0.74,
      roughness: 0.21,
      transparent: true,
      opacity: 0.24,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const edgeMaterial = new THREE.LineBasicMaterial({
      color: mutedSeafoam,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
    });

    const structures: THREE.Group[] = [];
    const addStructure = (
      geometry: THREE.BufferGeometry,
      position: THREE.Vector3,
      scale: number,
      rotation: THREE.Euler,
      edgeColor?: number,
    ) => {
      const group = new THREE.Group();
      const mesh = new THREE.Mesh(geometry, structureMaterial);
      const lineMaterial = edgeMaterial.clone();
      if (edgeColor) lineMaterial.color.setHex(edgeColor);
      const edges = new THREE.LineSegments(
        new THREE.EdgesGeometry(geometry, 18),
        lineMaterial,
      );
      group.add(mesh, edges);
      group.position.copy(position);
      group.userData.baseY = position.y;
      group.scale.setScalar(scale);
      group.rotation.copy(rotation);
      world.add(group);
      structures.push(group);
    };

    addStructure(
      new THREE.IcosahedronGeometry(1.35, 1),
      new THREE.Vector3(-5.2, 2.4, -2),
      1,
      new THREE.Euler(0.2, 0.4, 0.1),
      imperialTeal,
    );
    addStructure(
      new THREE.TorusKnotGeometry(1.15, 0.12, 96, 10, 2, 3),
      new THREE.Vector3(5.1, -1.8, -3.2),
      0.82,
      new THREE.Euler(0.7, 0.2, -0.35),
      gold,
    );
    addStructure(
      new THREE.OctahedronGeometry(1.15, 1),
      new THREE.Vector3(4.6, 3.2, -5),
      0.72,
      new THREE.Euler(0.1, 0.8, 0.3),
      platinum,
    );
    addStructure(
      new THREE.TorusGeometry(1.1, 0.035, 8, 72),
      new THREE.Vector3(-4.6, -3.3, -4.2),
      1.15,
      new THREE.Euler(1.1, 0.2, 0.15),
      mutedSeafoam,
    );

    const particleCount = window.innerWidth < 768 ? 70 : 130;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 26;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 16;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 14;
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    const particleMaterial = new THREE.PointsMaterial({
      color: mutedSeafoam,
      size: 0.026,
      transparent: true,
      opacity: 0.25,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    world.add(particles);

    addStructure(
      new THREE.TorusGeometry(1.25, 0.028, 8, 72),
      new THREE.Vector3(-2.8, 4.5, -6),
      0.82,
      new THREE.Euler(1.05, 0.35, -0.2),
      oceanJade,
    );
    addStructure(
      new THREE.IcosahedronGeometry(0.82, 0),
      new THREE.Vector3(2.1, -4.2, -5.5),
      0.9,
      new THREE.Euler(0.35, 0.7, 0.2),
      ivory,
    );

    scene.add(new THREE.AmbientLight(0xf2f1e9, 0.38));
    const keyLight = new THREE.DirectionalLight(0x39958b, 1.65);
    keyLight.position.set(-4, 6, 8);
    scene.add(keyLight);
    const accentLight = new THREE.PointLight(0xbba477, 5.2, 18, 2);
    accentLight.position.set(6, -3, 6);
    scene.add(accentLight);

    const ripples: Ripple[] = [];
    const raycaster = new THREE.Raycaster();
    const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    const pointer = new THREE.Vector2();
    const interactionPoint = new THREE.Vector3();

    const createRipple = (clientX: number, clientY: number) => {
      pointer.x = (clientX / window.innerWidth) * 2 - 1;
      pointer.y = -(clientY / window.innerHeight) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      if (!raycaster.ray.intersectPlane(plane, interactionPoint)) return;

      const group = new THREE.Group();
      group.position.copy(interactionPoint);
      const ringMaterial = new THREE.MeshBasicMaterial({
        color: 0x39958b,
        transparent: true,
        opacity: 0.32,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const ring = new THREE.Mesh(new THREE.RingGeometry(0.08, 0.12, 64), ringMaterial);
      group.add(ring);

      const count = 18;
      const positions = new Float32Array(count * 3);
      const velocities = new Float32Array(count * 3);
      for (let i = 0; i < count; i += 1) {
        const angle = (i / count) * Math.PI * 2 + Math.random() * 0.18;
        const radius = Math.random() * 0.12;
        positions[i * 3] = Math.cos(angle) * radius;
        positions[i * 3 + 1] = Math.sin(angle) * radius;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 0.12;
        velocities[i * 3] = Math.cos(angle) * (0.006 + Math.random() * 0.008);
        velocities[i * 3 + 1] = Math.sin(angle) * (0.006 + Math.random() * 0.008);
        velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.006;
      }
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      const material = new THREE.PointsMaterial({
        color: 0x176b68,
        size: 0.055,
        transparent: true,
        opacity: 0.48,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const points = new THREE.Points(geometry, material);
      group.add(points);
      scene.add(group);
      ripples.push({ group, particles: points, velocities, age: 0 });
    };

    const interactiveSelector =
      "a,button,input,textarea,select,label,[role='button'],[contenteditable='true'],form";
    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === "touch" || reducedMotion) return;
      const target = event.target;
      if (target instanceof Element && target.closest(interactiveSelector)) return;
      createRipple(event.clientX, event.clientY);
    };

    const pointerTarget = { x: 0, y: 0 };
    const onPointerMove = (event: PointerEvent) => {
      if (reducedMotion || event.pointerType !== "mouse") return;
      pointerTarget.x = (event.clientX / window.innerWidth - 0.5) * 2;
      pointerTarget.y = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    // Movement is scaled by elapsed time, so capping the frame rate does not change its speed.
    const render = (step = 1) => {
      const now = performance.now() * 0.001;
      const drift = reducedMotion ? 0 : now;
      world.rotation.x += ((-pointerTarget.y * 0.035) - world.rotation.x) * 0.018 * step;
      world.rotation.y += ((pointerTarget.x * 0.045) - world.rotation.y) * 0.018 * step;
      structures.forEach((structure, index) => {
        structure.rotation.y += reducedMotion ? 0 : (0.0008 + index * 0.00012) * step;
        structure.position.y =
          (structure.userData.baseY as number) +
          (reducedMotion ? 0 : Math.sin(drift * (0.24 + index * 0.025) + index) * 0.12);
      });
      particles.rotation.y = drift * 0.008;

      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const ripple = ripples[i];
        ripple.age += step;
        const progress = ripple.age / 82;
        const ring = ripple.group.children[0] as THREE.Mesh;
        const ringMaterial = ring.material as THREE.MeshBasicMaterial;
        ring.scale.setScalar(1 + progress * 12);
        ringMaterial.opacity = Math.max(0, 0.32 * (1 - progress));
        const positionAttribute = ripple.particles.geometry.getAttribute("position") as THREE.BufferAttribute;
        for (let p = 0; p < positionAttribute.count; p += 1) {
          positionAttribute.array[p * 3] += ripple.velocities[p * 3] * step;
          positionAttribute.array[p * 3 + 1] += ripple.velocities[p * 3 + 1] * step;
          positionAttribute.array[p * 3 + 2] += ripple.velocities[p * 3 + 2] * step;
        }
        positionAttribute.needsUpdate = true;
        const particleMaterial = ripple.particles.material as THREE.PointsMaterial;
        particleMaterial.opacity = Math.max(0, 0.48 * (1 - progress));
        if (progress >= 1) {
          scene.remove(ripple.group);
          ripple.group.traverse((child) => {
            if (child instanceof THREE.Mesh || child instanceof THREE.Points) {
              child.geometry.dispose();
              if (Array.isArray(child.material)) child.material.forEach((material) => material.dispose());
              else child.material.dispose();
            }
          });
          ripples.splice(i, 1);
        }
      }
      renderer.render(scene, camera);
    };

    const resize = () => {
      const width = Math.max(1, window.innerWidth);
      const height = Math.max(1, window.innerHeight);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      render();
    };

    // Slow background drift looks the same at 30 frames a second for half the work.
    let frame = 0;
    let lastFrameAt = 0;
    const tick = (time: number) => {
      frame = requestAnimationFrame(tick);
      const elapsed = time - lastFrameAt;
      if (elapsed < 32) return;
      lastFrameAt = time;
      render(Math.min(4, (elapsed * 60) / 1000));
    };
    const start = () => {
      if (frame) return;
      lastFrameAt = performance.now();
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const onVisibilityChange = () => {
      if (document.hidden) stop();
      else if (!reducedMotion) start();
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    resize();
    canvas.style.opacity = "1";
    container.dataset.ready = "true";
    if (!reducedMotion) start();
    else render();

    return () => {
      stop();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.LineSegments || object instanceof THREE.Points) {
          object.geometry.dispose();
          if (Array.isArray(object.material)) object.material.forEach((material) => material.dispose());
          else object.material.dispose();
        }
      });
      edgeMaterial.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    };
  }, []);

  return (
    <div ref={containerRef} className="ambient-scene" aria-hidden="true" data-ready="false">
      <div className="ambient-fallback" />
      <canvas ref={canvasRef} className="ambient-canvas" />
    </div>
  );
}
