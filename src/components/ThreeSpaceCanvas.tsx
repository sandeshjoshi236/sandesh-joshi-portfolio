import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const _dummy = new THREE.Object3D();
const _color = new THREE.Color();

interface ThreeSpaceCanvasProps {
  theme: 'dark' | 'light';
}

export function ThreeSpaceCanvas({ theme }: ThreeSpaceCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const sceneMaterialsRef = useRef<{
    scene: THREE.Scene;
    coreMat: THREE.MeshStandardMaterial;
    wireMat: THREE.MeshBasicMaterial;
    ringMatA: THREE.MeshStandardMaterial;
    ringMatB: THREE.MeshStandardMaterial;
    octMat: THREE.MeshStandardMaterial;
    octRingMat: THREE.MeshStandardMaterial;
    nodeField: THREE.InstancedMesh;
    hemiLight: THREE.HemisphereLight;
    nodeCount: number;
  } | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setWebglUnavailable(true);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'low-power',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
    renderer.setSize(
      container.clientWidth || window.innerWidth,
      container.clientHeight || window.innerHeight,
    );
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x030509, 0.048);

    const camera = new THREE.PerspectiveCamera(
      48,
      (container.clientWidth || window.innerWidth) /
        (container.clientHeight || window.innerHeight),
      0.1,
      65,
    );
    camera.position.set(0, 0.2, 11.5);

    // Lightweight direct lights (avoids heavy PMREM cubemap generation on startup)
    const hemiLight = new THREE.HemisphereLight(0x38bdf8, 0x050814, 0.95);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xe0f2fe, 2.2);
    keyLight.position.set(6, 7, 8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x2563eb, 1.8);
    rimLight.position.set(-7, -4, -6);
    scene.add(rimLight);

    const artifactGroup = new THREE.Group();
    artifactGroup.position.set(3.2, 0.4, -2.5);
    scene.add(artifactGroup);

    const coreGeo = new THREE.IcosahedronGeometry(1.35, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x0b1630,
      metalness: 0.78,
      roughness: 0.28,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    artifactGroup.add(coreMesh);

    const wireGeo = new THREE.IcosahedronGeometry(1.62, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      wireframe: true,
      transparent: true,
      opacity: 0.28,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    artifactGroup.add(wireMesh);

    const ringGeoA = new THREE.TorusGeometry(2.25, 0.032, 10, 56);
    const ringMatA = new THREE.MeshStandardMaterial({
      color: 0x3b82f6,
      metalness: 0.7,
      roughness: 0.3,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.45,
    });
    const ringA = new THREE.Mesh(ringGeoA, ringMatA);
    ringA.rotation.x = Math.PI * 0.35;
    artifactGroup.add(ringA);

    const ringGeoB = new THREE.TorusGeometry(2.65, 0.024, 10, 56);
    const ringMatB = new THREE.MeshStandardMaterial({
      color: 0x06b6d4,
      metalness: 0.65,
      roughness: 0.38,
      emissive: 0x0891b2,
      emissiveIntensity: 0.35,
    });
    const ringB = new THREE.Mesh(ringGeoB, ringMatB);
    ringB.rotation.y = Math.PI * 0.4;
    ringB.rotation.x = -Math.PI * 0.2;
    artifactGroup.add(ringB);

    const leftGroup = new THREE.Group();
    leftGroup.position.set(-5.2, -1.6, -4.5);
    scene.add(leftGroup);

    const octGeo = new THREE.OctahedronGeometry(0.95, 0);
    const octMat = new THREE.MeshStandardMaterial({
      color: 0x0f1d3a,
      metalness: 0.78,
      roughness: 0.32,
    });
    const octMesh = new THREE.Mesh(octGeo, octMat);
    leftGroup.add(octMesh);

    const octRingGeo = new THREE.TorusGeometry(1.38, 0.022, 8, 42);
    const octRingMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      metalness: 0.6,
      roughness: 0.44,
    });
    const octRing = new THREE.Mesh(octRingGeo, octRingMat);
    octRing.rotation.x = Math.PI * 0.42;
    leftGroup.add(octRing);

    const nodeCount = 56;
    const nodeGeo = new THREE.OctahedronGeometry(0.075, 0);
    const nodeMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const nodeField = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);

    const nodeSeeds: { x: number; y: number; z: number; scale: number; phase: number }[] = [];
    for (let i = 0; i < nodeCount; i++) {
      const x = (Math.random() - 0.5) * 24;
      const y = (Math.random() - 0.5) * 14;
      const z = -2 - Math.random() * 14;
      const scale = 0.65 + Math.random() * 0.9;
      const phase = Math.random() * Math.PI * 2;
      nodeSeeds.push({ x, y, z, scale, phase });

      _dummy.position.set(x, y, z);
      _dummy.scale.setScalar(scale);
      _dummy.updateMatrix();
      nodeField.setMatrixAt(i, _dummy.matrix);

      if (i % 3 === 0) _color.setHex(0x22d3ee);
      else if (i % 3 === 1) _color.setHex(0x3b82f6);
      else _color.setHex(0x64748b);
      nodeField.setColorAt(i, _color);
    }
    nodeField.instanceMatrix.needsUpdate = true;
    if (nodeField.instanceColor) nodeField.instanceColor.needsUpdate = true;
    nodeField.computeBoundingSphere();
    scene.add(nodeField);

    sceneMaterialsRef.current = {
      scene,
      coreMat,
      wireMat,
      ringMatA,
      ringMatB,
      octMat,
      octRingMat,
      nodeField,
      hemiLight,
      nodeCount,
    };

    // Sync initial theme colors immediately
    const initialLight = theme === 'light';
    scene.fog = new THREE.FogExp2(initialLight ? 0xf4f7fc : 0x030509, initialLight ? 0.042 : 0.048);
    coreMat.color.setHex(initialLight ? 0xcbd5e1 : 0x0b1630);
    wireMat.color.setHex(initialLight ? 0x2563eb : 0x22d3ee);
    wireMat.opacity = initialLight ? 0.2 : 0.28;
    ringMatA.color.setHex(initialLight ? 0x2563eb : 0x3b82f6);
    ringMatA.emissiveIntensity = initialLight ? 0.14 : 0.45;
    ringMatB.color.setHex(initialLight ? 0x0891b2 : 0x06b6d4);
    ringMatB.emissiveIntensity = initialLight ? 0.12 : 0.35;
    octMat.color.setHex(initialLight ? 0xdbeafe : 0x0f1d3a);
    octRingMat.color.setHex(initialLight ? 0x2563eb : 0x38bdf8);

    let pointerX = 0;
    let pointerY = 0;
    let contextLost = false;
    let tabHidden = document.hidden;
    let frameId = 0;
    let disposed = false;

    const onPointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onResize = () => {
      if (!container) return;
      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    const onVisibility = () => {
      tabHidden = document.hidden;
      if (!tabHidden && !disposed && !contextLost) {
        clock.getDelta();
        frameId = requestAnimationFrame(tick);
      }
    };

    const onContextLost = (event: Event) => {
      event.preventDefault();
      contextLost = true;
    };

    const onContextRestored = () => {
      contextLost = false;
      tick();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    const clock = new THREE.Clock();

    function tick() {
      if (disposed || contextLost || tabHidden) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;

      artifactGroup.rotation.y += dt * 0.16;
      artifactGroup.rotation.x = THREE.MathUtils.damp(
        artifactGroup.rotation.x,
        pointerY * 0.22,
        3.2,
        dt,
      );
      artifactGroup.position.x = THREE.MathUtils.damp(
        artifactGroup.position.x,
        3.2 + pointerX * 0.4,
        2.8,
        dt,
      );
      ringA.rotation.z += dt * 0.28;
      ringB.rotation.z -= dt * 0.22;
      wireMesh.rotation.y -= dt * 0.11;

      leftGroup.rotation.y -= dt * 0.18;
      leftGroup.position.y = -1.6 + Math.sin(elapsed * 0.75) * 0.25;
      octRing.rotation.z += dt * 0.26;

      camera.position.x = THREE.MathUtils.damp(camera.position.x, pointerX * 0.5, 2.5, dt);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, 0.2 - pointerY * 0.3, 2.5, dt);
      camera.lookAt(0, 0, -2);

      for (let i = 0; i < nodeCount; i++) {
        const seed = nodeSeeds[i];
        _dummy.position.set(
          seed.x,
          seed.y + Math.sin(elapsed * 0.45 + seed.phase) * 0.2,
          seed.z,
        );
        _dummy.rotation.set(elapsed * 0.28 + seed.phase, elapsed * 0.18, 0);
        _dummy.scale.setScalar(seed.scale);
        _dummy.updateMatrix();
        nodeField.setMatrixAt(i, _dummy.matrix);
      }
      nodeField.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(tick);
    }

    frameId = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      sceneMaterialsRef.current = null;
      cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);

      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      ringGeoA.dispose();
      ringMatA.dispose();
      ringGeoB.dispose();
      ringMatB.dispose();
      octGeo.dispose();
      octMat.dispose();
      octRingGeo.dispose();
      octRingMat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  useEffect(() => {
    const mats = sceneMaterialsRef.current;
    if (!mats) return;

    const isLight = theme === 'light';
    mats.scene.fog = new THREE.FogExp2(isLight ? 0xf4f7fc : 0x030509, isLight ? 0.042 : 0.048);
    mats.hemiLight.color.setHex(isLight ? 0x60a5fa : 0x38bdf8);
    mats.hemiLight.groundColor.setHex(isLight ? 0xe2e8f0 : 0x050814);
    mats.coreMat.color.setHex(isLight ? 0xcbd5e1 : 0x0b1630);
    mats.wireMat.color.setHex(isLight ? 0x2563eb : 0x22d3ee);
    mats.wireMat.opacity = isLight ? 0.2 : 0.28;
    mats.ringMatA.color.setHex(isLight ? 0x2563eb : 0x3b82f6);
    mats.ringMatA.emissiveIntensity = isLight ? 0.14 : 0.45;
    mats.ringMatB.color.setHex(isLight ? 0x0891b2 : 0x06b6d4);
    mats.ringMatB.emissiveIntensity = isLight ? 0.12 : 0.35;
    mats.octMat.color.setHex(isLight ? 0xdbeafe : 0x0f1d3a);
    mats.octRingMat.color.setHex(isLight ? 0x2563eb : 0x38bdf8);

    for (let i = 0; i < mats.nodeCount; i++) {
      if (i % 3 === 0) _color.setHex(isLight ? 0x0284c7 : 0x22d3ee);
      else if (i % 3 === 1) _color.setHex(0x2563eb);
      else _color.setHex(isLight ? 0x94a3b8 : 0x64748b);
      mats.nodeField.setColorAt(i, _color);
    }
    if (mats.nodeField.instanceColor) mats.nodeField.instanceColor.needsUpdate = true;
  }, [theme]);

  if (webglUnavailable) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 transition-opacity duration-500 ${
        theme === 'light' ? 'opacity-25' : 'opacity-45'
      }`}
    />
  );
}
