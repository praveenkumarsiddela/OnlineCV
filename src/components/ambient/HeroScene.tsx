import { useEffect, useRef, useState } from 'react';

/**
 * The hero's 3D "data core": a particle shell with a connection web, floating
 * wireframe solids and falling data points. Three.js loads lazily after first
 * paint, renders only while the hero is visible, and caps pixel ratio.
 * Callers skip it for reduced motion; WebGL failure falls back to CSS.
 */
export default function HeroScene() {
  const host = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import('three');
      if (disposed) return;

      let renderer: import('three').WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: window.devicePixelRatio < 1.5, alpha: true, powerPreference: 'high-performance' });
      } catch {
        return; // No WebGL: the CSS background stays.
      }
      const mobile = window.innerWidth < 768;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.25 : 1.5));
      renderer.setClearColor(0x000000, 0);
      el.appendChild(renderer.domElement);
      renderer.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%';

      const scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x050505, 0.09);
      const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
      camera.position.set(0, 0, 9);

      // Round glowing sprite for points.
      const sprite = (() => {
        const c = document.createElement('canvas');
        c.width = c.height = 64;
        const g = c.getContext('2d')!;
        const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
        grd.addColorStop(0, 'rgba(255,255,255,1)');
        grd.addColorStop(0.25, 'rgba(255,80,80,0.9)');
        grd.addColorStop(1, 'rgba(229,9,20,0)');
        g.fillStyle = grd;
        g.fillRect(0, 0, 64, 64);
        const t = new THREE.CanvasTexture(c);
        t.colorSpace = THREE.SRGBColorSpace;
        return t;
      })();

      const core = new THREE.Group();
      scene.add(core);

      // Particle shell on a Fibonacci sphere with a little noise.
      const N = mobile ? 520 : 900;
      const R = 2.6;
      const pos = new Float32Array(N * 3);
      const pts: import('three').Vector3[] = [];
      for (let i = 0; i < N; i++) {
        const y = 1 - (i / (N - 1)) * 2;
        const r = Math.sqrt(1 - y * y);
        const th = Math.PI * (3 - Math.sqrt(5)) * i;
        const jitter = R * (0.92 + Math.random() * 0.16);
        const v = new THREE.Vector3(Math.cos(th) * r * jitter, y * jitter, Math.sin(th) * r * jitter);
        pts.push(v);
        pos.set([v.x, v.y, v.z], i * 3);
      }
      const shellGeo = new THREE.BufferGeometry();
      shellGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      const shellMat = new THREE.PointsMaterial({
        size: 0.075,
        map: sprite,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        color: 0xff3344,
      });
      core.add(new THREE.Points(shellGeo, shellMat));

      // Connection web between near neighbours.
      const linePos: number[] = [];
      const maxD = mobile ? 0.62 : 0.5;
      for (let i = 0; i < N; i += 2) {
        let links = 0;
        for (let j = i + 1; j < N && links < 3; j++) {
          if (pts[i].distanceTo(pts[j]) < maxD) {
            linePos.push(pts[i].x, pts[i].y, pts[i].z, pts[j].x, pts[j].y, pts[j].z);
            links++;
          }
        }
      }
      const webGeo = new THREE.BufferGeometry();
      webGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePos, 3));
      const webMat = new THREE.LineBasicMaterial({ color: 0xe50914, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false });
      core.add(new THREE.LineSegments(webGeo, webMat));

      // Inner glowing core.
      const innerGeo = new THREE.IcosahedronGeometry(1.05, 1);
      const inner = new THREE.LineSegments(
        new THREE.EdgesGeometry(innerGeo),
        new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35 }),
      );
      core.add(inner);
      const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: sprite, color: 0xe50914, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false }));
      glow.scale.set(5, 5, 1);
      core.add(glow);

      // Orbit rings.
      const ringMat = new THREE.LineBasicMaterial({ color: 0xe50914, transparent: true, opacity: 0.4 });
      const rings: import('three').Line[] = [];
      [3.3, 3.9].forEach((rr, k) => {
        const curve = new THREE.EllipseCurve(0, 0, rr, rr, 0, Math.PI * 2);
        const g = new THREE.BufferGeometry().setFromPoints(curve.getPoints(160));
        const ring = new THREE.Line(g, ringMat.clone());
        (ring.material as import('three').LineBasicMaterial).opacity = k ? 0.18 : 0.35;
        ring.rotation.x = Math.PI / 2.4 + k * 0.4;
        ring.rotation.y = k * 0.6;
        core.add(ring);
        rings.push(ring);
      });

      // Floating wireframe solids around the core.
      const solids: { mesh: import('three').LineSegments; speed: number; base: import('three').Vector3 }[] = [];
      const solidDefs: [import('three').BufferGeometry, number, number, number, number][] = [
        [new THREE.OctahedronGeometry(0.45), -4.6, 1.9, -1.5, 0x8b0000],
        [new THREE.TetrahedronGeometry(0.4), 4.4, -1.8, -0.5, 0xe50914],
        [new THREE.BoxGeometry(0.5, 0.5, 0.5), -3.8, -2.4, 0.4, 0xffffff],
        [new THREE.DodecahedronGeometry(0.35), 4.2, 2.3, -2, 0xff3b3b],
      ];
      solidDefs.forEach(([g, x, y, z, color], i) => {
        const m = new THREE.LineSegments(new THREE.EdgesGeometry(g), new THREE.LineBasicMaterial({ color, transparent: true, opacity: color === 0xffffff ? 0.35 : 0.8 }));
        m.position.set(x, y, z);
        scene.add(m);
        solids.push({ mesh: m, speed: 0.3 + i * 0.12, base: m.position.clone() });
      });

      // Falling data points behind everything.
      const S = mobile ? 90 : 180;
      const streamPos = new Float32Array(S * 3);
      const speeds = new Float32Array(S);
      for (let i = 0; i < S; i++) {
        streamPos[i * 3] = (Math.random() - 0.5) * 16;
        streamPos[i * 3 + 1] = (Math.random() - 0.5) * 10;
        streamPos[i * 3 + 2] = -3 - Math.random() * 5;
        speeds[i] = 0.6 + Math.random() * 1.6;
      }
      const streamGeo = new THREE.BufferGeometry();
      streamGeo.setAttribute('position', new THREE.BufferAttribute(streamPos, 3));
      const streams = new THREE.Points(
        streamGeo,
        new THREE.PointsMaterial({ size: 0.06, map: sprite, color: 0xff5555, transparent: true, opacity: 0.7, depthWrite: false, blending: THREE.AdditiveBlending }),
      );
      scene.add(streams);

      // Layout: on wide screens the core sits behind the portrait (right side).
      const layout = () => {
        const w = el.clientWidth;
        const h = el.clientHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        const wide = w >= 1024;
        core.position.set(wide ? 2.4 : 0, wide ? 0.1 : 0.9, 0);
        const s = wide ? 1 : w < 640 ? 0.78 : 0.9;
        core.scale.setScalar(s);
      };
      layout();
      const ro = new ResizeObserver(layout);
      ro.observe(el);

      // Pointer.
      let mx = 0;
      let my = 0;
      const onMove = (e: PointerEvent) => {
        mx = (e.clientX / window.innerWidth) * 2 - 1;
        my = (e.clientY / window.innerHeight) * 2 - 1;
      };
      window.addEventListener('pointermove', onMove, { passive: true });

      // Render only while visible.
      let visible = true;
      const io = new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        if (visible && !raf) loop();
      });
      io.observe(el);

      // While the page is scrolling the scene draws every other frame, so the
      // scroll itself always gets the frame budget. Past the hero it stops.
      let lastScroll = 0;
      let frame = 0;
      const onScroll = () => {
        lastScroll = performance.now();
        if (window.scrollY < window.innerHeight * 0.9 && visible && !raf) loop();
      };
      window.addEventListener('scroll', onScroll, { passive: true });

      const clock = new THREE.Clock();
      let raf = 0;
      const loop = () => {
        if (!visible || document.hidden || window.scrollY > window.innerHeight * 0.9) {
          raf = 0;
          return;
        }
        raf = requestAnimationFrame(loop);
        if (performance.now() - lastScroll < 160 && frame++ % 2) return;
        const dt = Math.min(clock.getDelta(), 0.05);
        const t = clock.elapsedTime;
        core.rotation.y += dt * 0.08;
        core.rotation.x += (my * 0.25 - core.rotation.x) * 0.04;
        core.rotation.z += (-mx * 0.12 - core.rotation.z) * 0.04;
        inner.rotation.y -= dt * 0.35;
        inner.rotation.x += dt * 0.18;
        rings[0].rotation.z += dt * 0.2;
        rings[1].rotation.z -= dt * 0.12;
        glow.material.opacity = 0.45 + Math.sin(t * 1.6) * 0.12;
        solids.forEach(({ mesh, speed, base }, i) => {
          mesh.rotation.x += dt * speed;
          mesh.rotation.y += dt * speed * 0.7;
          mesh.position.y = base.y + Math.sin(t * speed + i) * 0.25;
          mesh.position.x = base.x + mx * 0.3 * (i % 2 ? 1 : -1);
        });
        const p = streamGeo.attributes.position as import('three').BufferAttribute;
        for (let i = 0; i < S; i++) {
          let y = p.getY(i) - speeds[i] * dt;
          if (y < -5) y = 5;
          p.setY(i, y);
        }
        p.needsUpdate = true;
        camera.position.x += (mx * 0.5 - camera.position.x) * 0.03;
        camera.position.y += (-my * 0.3 - camera.position.y) * 0.03;
        camera.lookAt(0, 0, 0);
        renderer.render(scene, camera);
      };
      const onVis = () => {
        if (!document.hidden && visible && !raf) loop();
      };
      document.addEventListener('visibilitychange', onVis);
      loop();
      setReady(true);

      cleanup = () => {
        cancelAnimationFrame(raf);
        io.disconnect();
        ro.disconnect();
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('scroll', onScroll);
        document.removeEventListener('visibilitychange', onVis);
        scene.traverse((o) => {
          const m = o as import('three').Mesh;
          m.geometry?.dispose?.();
          const mat = m.material as import('three').Material | import('three').Material[] | undefined;
          if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
          else mat?.dispose?.();
        });
        sprite.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return (
    <div
      ref={host}
      aria-hidden="true"
      className="absolute inset-0 transition-opacity duration-[1500ms]"
      style={{ opacity: ready ? 1 : 0 }}
    />
  );
}
