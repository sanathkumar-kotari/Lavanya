import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ThreeSceneCanvas({ theme }) {
  const mountRef = useRef(null);
  const themeRef = useRef(theme);
  const materialsRef = useRef(null);

  useEffect(() => {
    themeRef.current = theme;
    if (!materialsRef.current) return;

    const isDark = theme === 'dark';
    const {
      outerMat,
      innerMat,
      ring1Mat,
      ring2Mat,
      particleMat,
      nodeMat,
    } = materialsRef.current;

    outerMat.color.set(isDark ? 0x34d399 : 0x059669);
    outerMat.opacity = isDark ? 0.22 : 0.18;

    innerMat.color.set(isDark ? 0x38bdf8 : 0x0284c7);
    innerMat.opacity = isDark ? 0.26 : 0.2;

    ring1Mat.color.set(isDark ? 0x34d399 : 0x059669);
    ring1Mat.opacity = isDark ? 0.24 : 0.16;

    ring2Mat.color.set(isDark ? 0x38bdf8 : 0x0284c7);
    ring2Mat.opacity = isDark ? 0.18 : 0.14;

    particleMat.color.set(isDark ? 0x6ee7b7 : 0x0d9488);
    particleMat.opacity = isDark ? 0.45 : 0.32;

    nodeMat.color.set(isDark ? 0x38bdf8 : 0x0284c7);
    nodeMat.opacity = isDark ? 0.75 : 0.5;
  }, [theme]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const isMobileViewport =
      window.innerWidth < 768 ||
      window.matchMedia('(pointer: coarse)').matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobileViewport,
        alpha: true,
        powerPreference: isMobileViewport ? 'default' : 'high-performance',
      });
    } catch {
      return undefined;
    }

    const width = window.innerWidth;
    const height = window.innerHeight;
    renderer.setSize(width, height);
    renderer.setPixelRatio(
      isMobileViewport ? 1 : Math.min(window.devicePixelRatio, 2)
    );
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 12);

    const isDark = themeRef.current === 'dark';

    const coreGroup = new THREE.Group();
    coreGroup.position.set(isMobileViewport ? 0 : 3.4, 0.2, -1);
    scene.add(coreGroup);

    const outerGeo = new THREE.IcosahedronGeometry(
      isMobileViewport ? 2.1 : 2.35,
      isMobileViewport ? 0 : 1
    );
    const outerMat = new THREE.MeshBasicMaterial({
      color: isDark ? 0x34d399 : 0x059669,
      wireframe: true,
      transparent: true,
      opacity: isDark ? 0.22 : 0.18,
    });
    const outerMesh = new THREE.Mesh(outerGeo, outerMat);
    coreGroup.add(outerMesh);

    const innerGeo = new THREE.OctahedronGeometry(1.3, 0);
    const innerMat = new THREE.MeshBasicMaterial({
      color: isDark ? 0x38bdf8 : 0x0284c7,
      wireframe: true,
      transparent: true,
      opacity: isDark ? 0.26 : 0.2,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    coreGroup.add(innerMesh);

    const ring1Geo = new THREE.TorusGeometry(
      3.2,
      0.014,
      12,
      isMobileViewport ? 64 : 120
    );
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: isDark ? 0x34d399 : 0x059669,
      transparent: true,
      opacity: isDark ? 0.24 : 0.16,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI * 0.35;
    ring1.rotation.y = Math.PI * 0.15;
    coreGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(
      3.85,
      0.01,
      12,
      isMobileViewport ? 64 : 120
    );
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: isDark ? 0x38bdf8 : 0x0284c7,
      transparent: true,
      opacity: isDark ? 0.18 : 0.14,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = -Math.PI * 0.28;
    ring2.rotation.y = -Math.PI * 0.3;
    coreGroup.add(ring2);

    const nodePositions = outerGeo.attributes.position;
    const nodeGeo = new THREE.BufferGeometry();
    nodeGeo.setAttribute('position', nodePositions.clone());
    const nodeMat = new THREE.PointsMaterial({
      color: isDark ? 0x38bdf8 : 0x0284c7,
      size: 0.075,
      transparent: true,
      opacity: isDark ? 0.75 : 0.5,
    });
    const nodePoints = new THREE.Points(nodeGeo, nodeMat);
    coreGroup.add(nodePoints);

    const particleCount = isMobileViewport ? 80 : 260;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 24;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 14 - 2;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: isDark ? 0x6ee7b7 : 0x0d9488,
      size: 0.055,
      transparent: true,
      opacity: isDark ? 0.45 : 0.32,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    materialsRef.current = {
      outerMat,
      innerMat,
      ring1Mat,
      ring2Mat,
      particleMat,
      nodeMat,
    };

    let mouseX = 0;
    let mouseY = 0;
    let targetScroll = 0;
    let currentScroll = 0;
    let scrollVelocity = 0;
    let maxScrollCache = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );

    const onMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onScroll = () => {
      targetScroll = window.scrollY / maxScrollCache;
    };

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      maxScrollCache = Math.max(1, document.documentElement.scrollHeight - h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    if (!isMobileViewport) {
      window.addEventListener('mousemove', onMouseMove, { passive: true });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    onScroll();

    let rafId;
    const clock = new THREE.Clock();
    let lastFrameTime = 0;
    const minFrameMs = isMobileViewport ? 33 : 0; // ~30fps on mobile to keep touch scroll locked at 60fps+

    const animate = (now = 0) => {
      rafId = requestAnimationFrame(animate);
      if (minFrameMs && now - lastFrameTime < minFrameMs) return;
      lastFrameTime = now;

      const elapsed = clock.getElapsedTime();
      const prevScroll = currentScroll;
      currentScroll += (targetScroll - currentScroll) * 0.07;
      scrollVelocity +=
        ((currentScroll - prevScroll) * 16 - scrollVelocity) * 0.1;

      const isNarrow = window.innerWidth < 1024;
      const baseX = isNarrow
        ? Math.sin(currentScroll * Math.PI * 2) * 0.55
        : 3.6 - Math.sin(currentScroll * Math.PI) * 7.2;
      const baseY = isNarrow
        ? 0.9 - currentScroll * 1.6
        : 0.35 - currentScroll * 1.1;
      const baseScale = isNarrow
        ? 0.65
        : 1 - currentScroll * 0.14 - Math.abs(scrollVelocity) * 0.05;

      coreGroup.position.x +=
        (baseX + mouseX * 0.45 - coreGroup.position.x) * 0.06;
      coreGroup.position.y +=
        (baseY + mouseY * 0.35 - coreGroup.position.y) * 0.06;
      coreGroup.position.z =
        -1 - currentScroll * 2.2 - (isNarrow ? 0 : Math.abs(scrollVelocity) * 1.2);
      coreGroup.scale.setScalar(Math.max(0.5, baseScale));

      if (!prefersReducedMotion) {
        outerMesh.rotation.y = elapsed * 0.16 + currentScroll * 4.5;
        outerMesh.rotation.x =
          elapsed * 0.1 + currentScroll * 2.4 + scrollVelocity * 0.6;

        nodePoints.rotation.copy(outerMesh.rotation);

        innerMesh.rotation.y = -elapsed * 0.28 - currentScroll * 5.2;
        innerMesh.rotation.z = elapsed * 0.18 + scrollVelocity * 0.8;

        ring1.rotation.z = elapsed * 0.22 + currentScroll * 3.2;
        ring1.rotation.x = Math.PI * 0.35 + scrollVelocity * 0.5;
        ring2.rotation.z = -elapsed * 0.15 - currentScroll * 2.6;

        particles.rotation.y =
          elapsed * 0.025 + mouseX * 0.08 + currentScroll * 0.4;
        particles.rotation.x = mouseY * 0.05 + currentScroll * 0.5;
      }

      if (!isMobileViewport) {
        camera.position.x += (mouseX * 0.35 - camera.position.x) * 0.04;
        camera.position.y +=
          (mouseY * 0.25 - scrollVelocity * 0.35 - camera.position.y) * 0.04;
        camera.lookAt(0, 0, 0);
      }

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      if (!isMobileViewport) {
        window.removeEventListener('mousemove', onMouseMove);
      }
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);

      outerGeo.dispose();
      outerMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      materialsRef.current = null;
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-85"
    />
  );
}
