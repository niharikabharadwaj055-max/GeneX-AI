import React, { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { Compass, Eye, RotateCw, Sparkles, Target } from "lucide-react";

const BASE_COLORS = {
  A: 0x10b981, // Emerald
  T: 0xf43f5e, // Rose
  G: 0xf59e0b, // Amber
  C: 0x06b6d4, // Cyan
  N: 0x94a3b8,
};

const COMPLEMENT = { A: "T", T: "A", G: "C", C: "G", N: "N" };

export default function DnaDigitalTwin3D({
  sequence,
  orfs = [],
  mutations = [],
  selectedOrf,
  focusPositionBp,
}) {
  const mountRef = useRef(null);
  const cameraRef = useRef(null);
  const controlsRef = useRef(null);
  const bpPositionsRef = useRef([]);

  const [autoRotate, setAutoRotate] = useState(true);
  const [colorMode, setColorMode] = useState("hybrid"); // hybrid | nucleotide | region
  const [inspectedBp, setInspectedBp] = useState(null);

  const activeOrf = selectedOrf || orfs[0] || null;

  const mutationMap = useMemo(() => {
    const map = new Map();
    mutations.forEach((m) => {
      const pos = Number(m.qry_pos || m.ref_pos);
      if (pos > 0) map.set(pos, m);
    });
    return map;
  }, [mutations]);

  // Display up to 160 bp in 3D for smooth 60fps geometry; center around top ORF or first mutation if longer
  const viewSlice = useMemo(() => {
    if (!sequence) return { seq: "", startBp: 1 };
    const maxBp = 140;
    if (sequence.length <= maxBp) {
      return { seq: sequence, startBp: 1 };
    }
    let anchor = 1;
    if (focusPositionBp) {
      anchor = Math.max(1, focusPositionBp - Math.floor(maxBp / 2));
    } else if (mutations.length > 0) {
      const firstMut = Number(mutations[0].qry_pos || mutations[0].ref_pos || 1);
      anchor = Math.max(1, firstMut - Math.floor(maxBp / 2));
    } else if (activeOrf) {
      anchor = Math.max(1, Number(activeOrf.start_bp) - 10);
    }
    const start0 = Math.min(anchor - 1, Math.max(0, sequence.length - maxBp));
    return {
      seq: sequence.slice(start0, start0 + maxBp),
      startBp: start0 + 1,
    };
  }, [sequence, activeOrf, mutations, focusPositionBp]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container || !viewSlice.seq) return;

    const width = container.clientWidth || 720;
    const height = container.clientHeight || 460;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050811, 0.015);

    const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 300);
    camera.position.set(16, 4, 24);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.autoRotate = autoRotate;
    controls.autoRotateSpeed = 1.1;
    controls.minDistance = 7;
    controls.maxDistance = 68;
    controlsRef.current = controls;

    // Studio scientific lighting
    scene.add(new THREE.AmbientLight(0xdbeafe, 0.65));
    const keyLight = new THREE.DirectionalLight(0x38bdf8, 1.45);
    keyLight.position.set(18, 22, 16);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x8b5cf6, 1.0);
    rimLight.position.set(-18, -12, -16);
    scene.add(rimLight);

    // Subtle particle field for depth
    const starGeo = new THREE.BufferGeometry();
    const starVerts = [];
    for (let i = 0; i < 240; i++) {
      starVerts.push(
        (Math.random() - 0.5) * 90,
        (Math.random() - 0.5) * 90,
        (Math.random() - 0.5) * 90
      );
    }
    starGeo.setAttribute("position", new THREE.Float32BufferAttribute(starVerts, 3));
    scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0x334155, size: 0.14 })));

    // Build DNA double helix
    const dnaGroup = new THREE.Group();
    const seq = viewSlice.seq;
    const n = seq.length;
    const risePerBp = 0.48;
    const twistPerBp = (Math.PI * 2) / 10.5;
    const radius = 2.6;
    const yOffset = -((n - 1) * risePerBp) / 2;

    const strandAPoints = [];
    const strandBPoints = [];
    const interactiveMeshes = [];
    const bpWorldCoords = [];

    const sphereGeo = new THREE.SphereGeometry(0.24, 14, 14);
    const mutRingGeo = new THREE.TorusGeometry(0.58, 0.06, 10, 28);
    const orfHaloGeo = new THREE.TorusGeometry(radius + 0.52, 0.03, 8, 32);

    for (let i = 0; i < n; i++) {
      const bpIndex = viewSlice.startBp + i;
      const base = seq[i];
      const compBase = COMPLEMENT[base] || "N";
      const angle = i * twistPerBp;
      const y = yOffset + i * risePerBp;

      const x1 = Math.cos(angle) * radius;
      const z1 = Math.sin(angle) * radius;
      const x2 = Math.cos(angle + Math.PI) * radius;
      const z2 = Math.sin(angle + Math.PI) * radius;

      const p1 = new THREE.Vector3(x1, y, z1);
      const p2 = new THREE.Vector3(x2, y, z2);
      strandAPoints.push(p1);
      strandBPoints.push(p2);
      bpWorldCoords.push({ bp: bpIndex, y });

      const inOrf =
        activeOrf && bpIndex >= Number(activeOrf.start_bp) && bpIndex <= Number(activeOrf.end_bp);
      const mutInfo = mutationMap.get(bpIndex);

      let colorA = BASE_COLORS[base] || BASE_COLORS.N;
      let colorB = BASE_COLORS[compBase] || BASE_COLORS.N;

      if (colorMode === "region") {
        colorA = mutInfo ? 0xf43f5e : inOrf ? 0x06b6d4 : 0x334155;
        colorB = mutInfo ? 0xfb7185 : inOrf ? 0x38bdf8 : 0x1e293b;
      }

      // Base spheres
      const matA = new THREE.MeshStandardMaterial({
        color: colorA,
        emissive: mutInfo ? 0xf43f5e : inOrf ? 0x0e7490 : 0x000000,
        emissiveIntensity: mutInfo ? 0.8 : inOrf ? 0.28 : 0,
        roughness: 0.3,
        metalness: 0.25,
      });
      const matB = new THREE.MeshStandardMaterial({
        color: colorB,
        emissive: mutInfo ? 0xf43f5e : inOrf ? 0x0e7490 : 0x000000,
        emissiveIntensity: mutInfo ? 0.8 : inOrf ? 0.28 : 0,
        roughness: 0.3,
        metalness: 0.25,
      });

      const nodeA = new THREE.Mesh(sphereGeo, matA);
      nodeA.position.copy(p1);
      nodeA.userData = { bp: bpIndex, base, compBase, inOrf, mutInfo };
      dnaGroup.add(nodeA);
      interactiveMeshes.push(nodeA);

      const nodeB = new THREE.Mesh(sphereGeo, matB);
      nodeB.position.copy(p2);
      nodeB.userData = { bp: bpIndex, base, compBase, inOrf, mutInfo };
      dnaGroup.add(nodeB);
      interactiveMeshes.push(nodeB);

      // Hydrogen bond rung cylinder
      const rungLen = p1.distanceTo(p2);
      const rungGeo = new THREE.CylinderGeometry(0.065, 0.065, rungLen, 8);
      const rungMat = new THREE.MeshStandardMaterial({
        color: mutInfo ? 0xf43f5e : inOrf ? 0x22d3ee : 0x475569,
        emissive: mutInfo ? 0xe11d48 : inOrf ? 0x0891b2 : 0x000000,
        emissiveIntensity: mutInfo ? 0.65 : inOrf ? 0.22 : 0,
        transparent: true,
        opacity: inOrf || mutInfo ? 0.92 : 0.62,
      });
      const rung = new THREE.Mesh(rungGeo, rungMat);
      rung.position.copy(p1).add(p2).multiplyScalar(0.5);
      rung.quaternion.setFromUnitVectors(
        new THREE.Vector3(0, 1, 0),
        p2.clone().sub(p1).normalize()
      );
      rung.userData = { bp: bpIndex, base, compBase, inOrf, mutInfo };
      dnaGroup.add(rung);
      interactiveMeshes.push(rung);

      // Mutation pulsing beacon
      if (mutInfo) {
        const mutRing = new THREE.Mesh(
          mutRingGeo,
          new THREE.MeshBasicMaterial({ color: 0xf43f5e, transparent: true, opacity: 0.9 })
        );
        mutRing.position.set(0, y, 0);
        mutRing.rotation.x = Math.PI / 2;
        mutRing.scale.setScalar(5.3);
        mutRing.userData = { isBeacon: true, baseScale: 5.3 };
        dnaGroup.add(mutRing);
      } else if (inOrf && i % 6 === 0) {
        const halo = new THREE.Mesh(
          orfHaloGeo,
          new THREE.MeshBasicMaterial({ color: 0x06b6d4, transparent: true, opacity: 0.22 })
        );
        halo.position.set(0, y, 0);
        halo.rotation.x = Math.PI / 2;
        dnaGroup.add(halo);
      }
    }

    bpPositionsRef.current = bpWorldCoords;

    // Sugar-phosphate backbones
    if (strandAPoints.length > 2) {
      const curveA = new THREE.CatmullRomCurve3(strandAPoints);
      const curveB = new THREE.CatmullRomCurve3(strandBPoints);
      const backboneMatA = new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x0284c7,
        emissiveIntensity: 0.25,
        roughness: 0.35,
      });
      const backboneMatB = new THREE.MeshStandardMaterial({
        color: 0xa78bfa,
        emissive: 0x6d28d9,
        emissiveIntensity: 0.25,
        roughness: 0.35,
      });
      dnaGroup.add(new THREE.Mesh(new THREE.TubeGeometry(curveA, n * 3, 0.11, 8, false), backboneMatA));
      dnaGroup.add(new THREE.Mesh(new THREE.TubeGeometry(curveB, n * 3, 0.11, 8, false), backboneMatB));
    }

    scene.add(dnaGroup);

    // Click picking
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const handleClick = (ev) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(interactiveMeshes, false);
      if (hits.length > 0 && hits[0].object.userData?.bp) {
        setInspectedBp(hits[0].object.userData);
      }
    };
    renderer.domElement.addEventListener("click", handleClick);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    let animId = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      dnaGroup.children.forEach((child) => {
        if (child.userData?.isBeacon) {
          const s = child.userData.baseScale + Math.sin(t * 4.5) * 0.45;
          child.scale.set(s, s, 1);
        }
      });
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      renderer.domElement.removeEventListener("click", handleClick);
      controls.dispose();
      renderer.dispose();
    };
  }, [viewSlice, activeOrf, mutationMap, colorMode, autoRotate]);

  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate;
    }
  }, [autoRotate]);

  const focusOnTarget = (targetBp) => {
    const hit = bpPositionsRef.current.find((p) => p.bp >= targetBp);
    if (hit && cameraRef.current && controlsRef.current) {
      controlsRef.current.target.set(0, hit.y, 0);
      cameraRef.current.position.set(11, hit.y + 2, 13);
      controlsRef.current.update();
    }
  };

  const resetCamera = () => {
    if (cameraRef.current && controlsRef.current) {
      controlsRef.current.target.set(0, 0, 0);
      cameraRef.current.position.set(16, 4, 24);
      controlsRef.current.update();
    }
  };

  return (
    <div className="panel">
      <div className="panel-header">
        <div>
          <h3 className="panel-title">
            <Sparkles size={17} color="#06b6d4" />
            Interactive DNA Digital Twin (WebGL 3D Helix)
          </h3>
          <div className="muted">
            Rendering bp {viewSlice.startBp}–{viewSlice.startBp + viewSlice.seq.length - 1} of{" "}
            {sequence.length} bp • Drag to rotate, scroll to zoom, click any base pair to inspect
          </div>
        </div>
        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
          <button
            className={`btn-ghost ${colorMode === "hybrid" ? "active" : ""}`}
            onClick={() => setColorMode("hybrid")}
          >
            <Eye size={14} /> Base + Region
          </button>
          <button
            className={`btn-ghost ${colorMode === "region" ? "active" : ""}`}
            onClick={() => setColorMode("region")}
          >
            <Compass size={14} /> ORF / Mutation Heatmap
          </button>
          <button
            className={`btn-ghost ${autoRotate ? "active" : ""}`}
            onClick={() => setAutoRotate((v) => !v)}
          >
            <RotateCw size={14} /> {autoRotate ? "Spinning" : "Paused"}
          </button>
          <button className="btn-ghost" onClick={resetCamera}>
            Reset View
          </button>
        </div>
      </div>

      <div className="twin-container">
        <div ref={mountRef} style={{ width: "100%", height: "100%" }} />

        <div className="twin-overlay-top">
          <div className="legend-row" style={{ background: "rgba(8,13,26,0.8)", padding: "6px 12px", borderRadius: 10, border: "1px solid rgba(148,163,184,0.16)" }}>
            <span><span className="legend-dot" style={{ background: "#10b981" }} />A</span>
            <span><span className="legend-dot" style={{ background: "#f43f5e" }} />T</span>
            <span><span className="legend-dot" style={{ background: "#f59e0b" }} />G</span>
            <span><span className="legend-dot" style={{ background: "#06b6d4" }} />C</span>
            <span><span className="legend-dot" style={{ background: "#22d3ee" }} />Highlighted ORF</span>
            <span><span className="legend-dot" style={{ background: "#e11d48" }} />Mutation Beacon</span>
          </div>

          <div style={{ display: "flex", gap: 6 }}>
            {activeOrf && (
              <button
                className="btn-ghost"
                onClick={() => focusOnTarget(Number(activeOrf.start_bp))}
              >
                <Target size={13} /> Focus {activeOrf.orf_id}
              </button>
            )}
            {mutations.length > 0 && (
              <button
                className="btn-ghost"
                style={{ borderColor: "rgba(244,63,94,0.45)", color: "#fda4af" }}
                onClick={() => focusOnTarget(Number(mutations[0].qry_pos || mutations[0].ref_pos))}
              >
                <Target size={13} /> Jump to {mutations[0].id}
              </button>
            )}
          </div>
        </div>

        <div className="twin-inspector">
          {inspectedBp ? (
            <>
              <div>
                <strong className="mono" style={{ color: "#22d3ee" }}>
                  Position {inspectedBp.bp} bp
                </strong>{" "}
                — Pair: <span className="mono">{inspectedBp.base} ═ {inspectedBp.compBase}</span>{" "}
                ({inspectedBp.base === "G" || inspectedBp.base === "C" ? "3 H-bonds" : "2 H-bonds"})
              </div>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                {inspectedBp.inOrf && (
                  <span className="pill cyan">Inside {activeOrf?.orf_id} ({activeOrf?.frame})</span>
                )}
                {inspectedBp.mutInfo ? (
                  <span className="pill danger">
                    {inspectedBp.mutInfo.id}: {inspectedBp.mutInfo.hgvs_dna} ({inspectedBp.mutInfo.aa_change})
                  </span>
                ) : (
                  <span className="pill live">Wild-type / Concordant</span>
                )}
              </div>
            </>
          ) : (
            <div className="muted">
              Tip: Click any base-pair sphere or hydrogen bond on the 3D helix to inspect nucleotide pairing, ORF overlap, and mutation status.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
