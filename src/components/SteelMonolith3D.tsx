"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

interface SteelMonolith3DProps {
  className?: string;
  modelUrl?: string;
}

/**
 * Generates a high-contrast monochrome softbox studio environment map
 * so the faceted chrome/obsidian steel monolith reflects stark white
 * highlights and deep black facets like the studio reference render.
 */
function buildStudioEnvMap(renderer: THREE.WebGLRenderer): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x0c0d0f);

  const panelGeo = new THREE.PlaneGeometry(10, 10);

  const addPanel = (
    color: number,
    intensity: number,
    pos: [number, number, number],
    lookAt: [number, number, number],
    scale: [number, number, number]
  ) => {
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color).multiplyScalar(intensity),
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(panelGeo, mat);
    mesh.position.set(...pos);
    mesh.scale.set(...scale);
    mesh.lookAt(...lookAt);
    envScene.add(mesh);
  };

  // Bright overhead softbox
  addPanel(0xffffff, 2.4, [0, 8, 2], [0, 0, 0], [1.4, 0.9, 1]);
  // Crisp left studio strip
  addPanel(0xeff3f8, 2.0, [-9, 2.5, 4], [0, 0, 0], [0.45, 1.5, 1]);
  // Strong right rim strip
  addPanel(0xffffff, 2.6, [9, 3, -2], [0, 0, 0], [0.5, 1.6, 1]);
  // Lower cool steel bounce
  addPanel(0xc8d0da, 1.1, [0, -7, 5], [0, 0, 0], [1.6, 0.7, 1]);
  // Front specular glint bar
  addPanel(0xffffff, 1.9, [2, 1.5, 9], [0, 0, 0], [0.35, 1.1, 1]);
  // Rear dark silver accent
  addPanel(0x9aa4b2, 1.2, [-4, -1, -9], [0, 0, 0], [0.9, 0.9, 1]);

  const rt = pmrem.fromScene(envScene, 0.025);
  panelGeo.dispose();
  pmrem.dispose();
  return rt.texture;
}

/**
 * Creates a deterministically sculpted faceted steel monolith geometry
 * resembling raw forged/crystalline industrial steel ore.
 */
function createMonolithGeometry(): THREE.BufferGeometry {
  const base = new THREE.IcosahedronGeometry(1.52, 3);
  const pos = base.attributes.position as THREE.BufferAttribute;
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    // Elongate vertically and taper top/bottom asymmetrically
    const yNorm = v.y / 1.52;
    const taper =
      yNorm > 0
        ? Math.max(0.28, 1 - yNorm * 0.62)
        : Math.max(0.32, 1 + yNorm * 0.56);

    v.x *= taper * 0.88;
    v.z *= taper * 0.72;
    v.y *= 1.38;

    // Slight crystalline diagonal shear like the reference silhouette
    v.x += yNorm * 0.28;

    // Deterministic faceted rock/forged-steel displacement
    const n1 = Math.sin(v.x * 2.9 + v.y * 1.7) * Math.cos(v.z * 2.4 - v.y * 1.2);
    const n2 = Math.cos(v.y * 4.3 + v.z * 2.1) * Math.sin(v.x * 3.8 + 0.6);
    const n3 = Math.sin((v.x + v.y + v.z) * 5.2);
    const disp = 1 + n1 * 0.14 + n2 * 0.08 + n3 * 0.035;

    v.multiplyScalar(disp);
    pos.setXYZ(i, v.x, v.y, v.z);
  }

  // Convert to non-indexed so every triangle has crisp flat crystalline facets
  const faceted = base.toNonIndexed();
  base.dispose();
  faceted.computeVertexNormals();

  // Assign dramatic chrome / obsidian-steel vertex shading per triangle
  const fPos = faceted.attributes.position as THREE.BufferAttribute;
  const colors = new Float32Array(fPos.count * 3);
  const c = new THREE.Color();

  for (let i = 0; i < fPos.count; i += 3) {
    const cx = (fPos.getX(i) + fPos.getX(i + 1) + fPos.getX(i + 2)) / 3;
    const cy = (fPos.getY(i) + fPos.getY(i + 1) + fPos.getY(i + 2)) / 3;
    const cz = (fPos.getZ(i) + fPos.getZ(i + 1) + fPos.getZ(i + 2)) / 3;

    const hash = Math.abs(Math.sin(cx * 12.9898 + cy * 78.233 + cz * 37.719) * 43758.5453) % 1;
    // Stark contrast: ~30% deep obsidian steel, ~30% gunmetal, ~40% bright chrome
    if (hash < 0.28) {
      c.setHex(0x111317);
    } else if (hash < 0.56) {
      c.setHex(0x6b727d);
    } else if (hash < 0.82) {
      c.setHex(0xd4dae2);
    } else {
      c.setHex(0xf7f9fc);
    }

    for (let j = 0; j < 3; j++) {
      colors[(i + j) * 3] = c.r;
      colors[(i + j) * 3 + 1] = c.g;
      colors[(i + j) * 3 + 2] = c.b;
    }
  }

  faceted.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  return faceted;
}

export function SteelMonolith3D({
  className = "",
  modelUrl = "/models/steel-hero.glb",
}: SteelMonolith3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setFallback(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const envTex = buildStudioEnvMap(renderer);
    scene.environment = envTex;

    const camera = new THREE.PerspectiveCamera(
      34,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 0.08, 12.4);

    // Lighting rig tuned for crisp metallic edge separation
    const ambient = new THREE.AmbientLight(0xffffff, 0.45);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(5, 8, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xdce6f5, 2.4);
    rimLight.position.set(-7, 4, -5);
    scene.add(rimLight);

    const bottomBounce = new THREE.PointLight(0xffffff, 18, 12, 2);
    bottomBounce.position.set(0, -2.5, 2.5);
    scene.add(bottomBounce);

    // Root floating sculpture group
    const rootGroup = new THREE.Group();
    rootGroup.position.y = 0.36;
    scene.add(rootGroup);

    // 1. Sculpted faceted steel monolith
    const monolithGeo = createMonolithGeometry();
    const monolithMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      metalness: 0.96,
      roughness: 0.13,
      flatShading: true,
      envMapIntensity: 1.55,
    });
    const monolith = new THREE.Mesh(monolithGeo, monolithMat);
    monolith.rotation.z = -0.18;
    rootGroup.add(monolith);

    // Razor-thin specular crystalline edge overlay
    const edgeGeo = new THREE.EdgesGeometry(monolithGeo, 22);
    const edgeMat = new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.24,
    });
    const edges = new THREE.LineSegments(edgeGeo, edgeMat);
    monolith.add(edges);

    // Optional Hi3D v1.0 / external GLB model drop-in:
    // Place any refined .glb at public/models/steel-hero.glb and it will
    // automatically replace the procedural monolith with full studio lighting,
    // orbital rings, floating motion, and mouse/scroll parallax.
    let loadedModel: THREE.Group | null = null;
    if (modelUrl) {
      fetch(modelUrl, { method: "HEAD" })
        .then((res) => {
          if (!res.ok) return;
          const loader = new GLTFLoader();
          loader.load(
            modelUrl,
            (gltf) => {
              const obj = gltf.scene;
              // Normalize scale & center onto origin
              const box = new THREE.Box3().setFromObject(obj);
              const size = new THREE.Vector3();
              const center = new THREE.Vector3();
              box.getSize(size);
              box.getCenter(center);
              const maxDim = Math.max(size.x, size.y, size.z, 0.001);
              const scale = 3.6 / maxDim;
              obj.position.sub(center);
              obj.scale.setScalar(scale);

              obj.traverse((child) => {
                if ((child as THREE.Mesh).isMesh) {
                  const m = child as THREE.Mesh;
                  const mat = m.material;
                  if (mat instanceof THREE.MeshStandardMaterial) {
                    mat.envMapIntensity = 1.5;
                    mat.needsUpdate = true;
                  } else {
                    m.material = new THREE.MeshStandardMaterial({
                      color: 0xcfd5dd,
                      metalness: 0.94,
                      roughness: 0.16,
                      envMapIntensity: 1.5,
                    });
                  }
                }
              });

              monolith.visible = false;
              rootGroup.add(obj);
              loadedModel = obj;
            },
            undefined,
            () => {
              // Keep procedural monolith on load error
            }
          );
        })
        .catch(() => {
          // No custom GLB present — keep procedural monolith
        });
    }

    // 2. Primary tilted mirror-chrome orbital ring
    const ringGeo = new THREE.TorusGeometry(2.38, 0.048, 24, 140);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xf4f6f9,
      metalness: 1.0,
      roughness: 0.07,
      envMapIntensity: 1.8,
    });
    const mainRing = new THREE.Mesh(ringGeo, ringMat);
    mainRing.rotation.set(1.22, -0.45, 0.35);
    rootGroup.add(mainRing);

    // 3. Secondary thin dark-steel counter ring
    const thinRingGeo = new THREE.TorusGeometry(2.58, 0.011, 12, 140);
    const thinRingMat = new THREE.MeshStandardMaterial({
      color: 0x1b1e23,
      metalness: 0.95,
      roughness: 0.25,
    });
    const thinRing = new THREE.Mesh(thinRingGeo, thinRingMat);
    thinRing.rotation.set(1.36, 0.38, -0.25);
    rootGroup.add(thinRing);

    // Small precision orbiting steel nodes on the rings
    const nodeGeo = new THREE.OctahedronGeometry(0.08, 0);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0x111317,
      metalness: 1,
      roughness: 0.1,
    });
    const nodeA = new THREE.Mesh(nodeGeo, nodeMat);
    nodeA.position.set(2.38, 0, 0);
    mainRing.add(nodeA);

    const nodeB = new THREE.Mesh(nodeGeo, ringMat);
    nodeB.position.set(-2.58, 0, 0);
    thinRing.add(nodeB);

    // 4. Floating micro chrome shards orbiting gently
    const shardGeo = new THREE.OctahedronGeometry(0.065, 0);
    const shards: { mesh: THREE.Mesh; radius: number; speed: number; offset: number; yBase: number }[] = [];
    for (let i = 0; i < 14; i++) {
      const mat = i % 2 === 0 ? ringMat : nodeMat;
      const m = new THREE.Mesh(shardGeo, mat);
      const s = 0.5 + (i % 4) * 0.35;
      m.scale.set(s, s * 1.6, s * 0.7);
      scene.add(m);
      shards.push({
        mesh: m,
        radius: 2.3 + (i % 5) * 0.38,
        speed: 0.16 + (i % 3) * 0.09,
        offset: (i / 14) * Math.PI * 2,
        yBase: ((i % 7) - 3) * 0.52 + 0.2,
      });
    }

    // 5. Sleek dark metallic circular pedestal disc beneath monolith
    const pedestalGroup = new THREE.Group();
    pedestalGroup.position.y = -2.18;
    pedestalGroup.scale.setScalar(0.94);
    scene.add(pedestalGroup);

    const pedBaseGeo = new THREE.CylinderGeometry(1.75, 1.88, 0.14, 72);
    const pedDarkMat = new THREE.MeshStandardMaterial({
      color: 0x131519,
      metalness: 0.92,
      roughness: 0.22,
      envMapIntensity: 1.4,
    });
    const pedBase = new THREE.Mesh(pedBaseGeo, pedDarkMat);
    pedestalGroup.add(pedBase);

    const pedMidGeo = new THREE.CylinderGeometry(1.52, 1.64, 0.09, 72);
    const pedMid = new THREE.Mesh(pedMidGeo, ringMat);
    pedMid.position.y = 0.11;
    pedestalGroup.add(pedMid);

    const pedTopGeo = new THREE.CylinderGeometry(1.38, 1.44, 0.05, 72);
    const pedTop = new THREE.Mesh(pedTopGeo, pedDarkMat);
    pedTop.position.y = 0.17;
    pedestalGroup.add(pedTop);

    // Subtle glowing chrome rim ring around pedestal edge
    const pedHaloGeo = new THREE.TorusGeometry(1.86, 0.016, 16, 96);
    const pedHaloMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.85,
    });
    const pedHalo = new THREE.Mesh(pedHaloGeo, pedHaloMat);
    pedHalo.rotation.x = Math.PI / 2;
    pedHalo.position.y = -0.02;
    pedestalGroup.add(pedHalo);

    // Pointer tracking + scroll progress
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointer.tx = nx;
      pointer.ty = ny;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    let scrollRatio = 0;
    const onScroll = () => {
      scrollRatio = Math.min(1, window.scrollY / Math.max(window.innerHeight, 1));
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    // Dynamic frustum framing so the pedestal rim, monolith, and orbital rings
    // NEVER clip at the top, bottom, or sides on any viewport aspect ratio.
    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      const aspect = w / h;
      camera.aspect = aspect;

      const vFovRad = (camera.fov * Math.PI) / 180;
      const tanV = Math.tan(vFovRad / 2);
      const tanH = tanV * aspect;

      // Pedestal front bottom rim sits near y=-2.30, z=+1.76; monolith top + bob near y=+2.75
      const zForHeight = 1.9 + 3.05 / tanV;
      // Orbital rings/shards span roughly ±3.25 units horizontally
      const zForWidth = 1.1 + 3.25 / Math.max(tanH, 0.15);

      camera.position.z = Math.max(12.2, zForHeight, zForWidth);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);
    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(container);
    onResize();

    // Animation loop
    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      pointer.x += (pointer.tx - pointer.x) * 0.055;
      pointer.y += (pointer.ty - pointer.y) * 0.055;

      if (!reducedMotion) {
        // Floating hover + slow majestic sculptural rotation
        rootGroup.position.y = 0.36 + Math.sin(t * 1.15) * 0.16 + scrollRatio * 0.32;
        const rotY = t * 0.22 + pointer.x * 0.42 + scrollRatio * 1.1;
        const rotX = Math.sin(t * 0.55) * 0.08 + pointer.y * 0.22;
        monolith.rotation.y = rotY;
        monolith.rotation.x = rotX;
        if (loadedModel) {
          loadedModel.rotation.y = rotY;
          loadedModel.rotation.x = rotX;
        }

        mainRing.rotation.z = 0.35 + t * 0.32;
        mainRing.rotation.y = -0.45 + Math.sin(t * 0.4) * 0.18 + pointer.x * 0.2;
        thinRing.rotation.z = -0.25 - t * 0.22;
        thinRing.rotation.x = 1.36 + Math.cos(t * 0.35) * 0.12 + pointer.y * 0.16;

        shards.forEach((s, i) => {
          const angle = t * s.speed + s.offset;
          s.mesh.position.x = Math.cos(angle) * s.radius;
          s.mesh.position.z = Math.sin(angle) * (s.radius * 0.55);
          s.mesh.position.y = s.yBase + Math.sin(t * 1.4 + i) * 0.22;
          s.mesh.rotation.x = t * 0.7 + i;
          s.mesh.rotation.y = t * 0.5 + i * 0.4;
        });

        pedestalGroup.rotation.y = t * 0.08 + pointer.x * 0.15;
        pedHaloMat.opacity = 0.65 + Math.sin(t * 1.8) * 0.2;
      }

      camera.position.x = pointer.x * 0.35;
      camera.position.y = 0.08 - pointer.y * 0.18;
      camera.lookAt(0, -0.08, 0);

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      monolithGeo.dispose();
      monolithMat.dispose();
      edgeGeo.dispose();
      edgeMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      thinRingGeo.dispose();
      thinRingMat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      shardGeo.dispose();
      pedBaseGeo.dispose();
      pedDarkMat.dispose();
      pedMidGeo.dispose();
      pedTopGeo.dispose();
      pedHaloGeo.dispose();
      pedHaloMat.dispose();
      envTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (fallback) {
    return (
      <div className={`flex items-center justify-center ${className}`}>
        <img
          src="/images/hero-steel.jpg"
          alt="Floating 3D steel monolith"
          className="h-[88%] w-auto object-contain mix-blend-multiply"
        />
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      aria-label="Interactive 3D floating chrome steel monolith"
      className={`w-full h-full cursor-grab active:cursor-grabbing ${className}`}
    />
  );
}
