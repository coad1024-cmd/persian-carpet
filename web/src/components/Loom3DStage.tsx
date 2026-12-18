import React, { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import {
  Maximize2,
  Minimize2,
  Crosshair,
  Play,
  Pause,
  StepForward,
  SkipForward,
  RotateCcw,
  Volume2,
  VolumeX,
  Eye,
  Compass,
} from "lucide-react";
import type { ColorEntry, CompilationBundle, CompiledRow, LoomPhase } from "../types";

export interface PlaybackControls {
  playing: boolean;
  isComplete: boolean;
  speakVachun: boolean;
  onTogglePlay: () => void;
  onStepKnot: () => void;
  onStepRun: () => void;
  onStepPhase: () => void;
  onStepRow: () => void;
  onReset: () => void;
  onToggleVachun: () => void;
}

interface Props {
  bundle: CompilationBundle;
  weaveRow: number;
  phase: LoomPhase;
  knotSubstep: number;
  rowData?: CompiledRow;
  knotMatrixRow?: number[];
  activeCols: { col: number; weaver: "left" | "right" | "single"; colorCode: string }[];
  palette: ColorEntry[];
  activeChant: string;
  playback: PlaybackControls;
  onSeekRow: (row: number) => void;
  onSwitch2D: () => void;
}

type CameraPreset = "workshop" | "front" | "side_shed" | "micro";

function getActiveRunSummary(
  row: number[] | undefined,
  col: number | undefined,
  alchSize: number,
  palette: ColorEntry[]
): string | null {
  if (!row || col === undefined || col < 0 || col >= row.length) return null;
  const c = row[col];
  let start = col;
  while (start > 0 && row[start - 1] === c) start--;
  let end = col;
  while (end + 1 < row.length && row[end + 1] === c) end++;
  const curEntry = palette[c];
  const runLen = end - start + 1;
  const knotInRun = col - start + 1;
  const alchIdx = Math.floor(col / alchSize) + 1;
  let nextTxt = "";
  if (end + 1 < row.length) {
    const nc = row[end + 1];
    let nEnd = end + 1;
    while (nEnd + 1 < row.length && row[nEnd + 1] === nc) nEnd++;
    const nextEntry = palette[nc];
    nextTxt = ` • Up next: ${nEnd - end} × ${nextEntry?.kashmiri_name || nextEntry?.name} [${nextEntry?.code}]`;
  }
  return `Tie ${runLen} × ${curEntry?.kashmiri_name || curEntry?.name} [${curEntry?.code}] (${knotInRun}/${runLen}) • Alch #${alchIdx}${nextTxt}`;
}

export const Loom3DStage: React.FC<Props> = ({
  bundle,
  weaveRow,
  phase,
  knotSubstep,
  rowData,
  knotMatrixRow,
  activeCols,
  palette,
  activeChant,
  playback,
  onSeekRow,
  onSwitch2D,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);

  const [isFullscreen, setIsFullscreen] = useState(false);
  const [followWeaver, setFollowWeaver] = useState(true);
  const [followTarget, setFollowTarget] = useState<"left" | "right">("left");
  const [showBackSide, setShowBackSide] = useState(false);

  // Refs holding mutable scene objects for 60fps loop without re-creating renderer
  const sceneObjsRef = useRef<{
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    renderer: THREE.WebGLRenderer;
    controls: OrbitControls;
    carpetTex: THREE.DataTexture;
    carpetMesh: THREE.Mesh;
    carpetGeo: THREE.PlaneGeometry;
    warpInst: THREE.InstancedMesh;
    knotCollarInst: THREE.InstancedMesh;
    knotTuftInst: THREE.InstancedMesh;
    activeRing: THREE.Mesh;
    weftLine: THREE.Mesh;
    panjaGroup: THREE.Group;
    khurpaGroup: THREE.Group;
    shearsGroup: THREE.Group;
    yarnFeedLine: THREE.Line;
    shedRod: THREE.Mesh;
    yarnBallPositions: Map<string, THREE.Vector3>;
    loomDims: { carpetW: number; carpetH: number; yBottom: number; pitchX: number; pitchY: number };
    lastCamAnchor: THREE.Vector3 | null;
  } | null>(null);

  const H = bundle.spec.height_knots;
  const W = bundle.spec.width_knots;

  // Fullscreen sync
  useEffect(() => {
    const onFs = () => {
      if (!document.fullscreenElement && isFullscreen) setIsFullscreen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isFullscreen) setIsFullscreen(false);
    };
    document.addEventListener("fullscreenchange", onFs);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("fullscreenchange", onFs);
      window.removeEventListener("keydown", onKey);
    };
  }, [isFullscreen]);

  const toggleFullscreen = () => {
    if (!isFullscreen) {
      setIsFullscreen(true);
      stageRef.current?.requestFullscreen?.().catch(() => {});
    } else {
      if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
      setIsFullscreen(false);
    }
  };

  // Build / rebuild 3D Kashmiri Kalbaaf Waan Loom when carpet dimensions or palette change
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = Math.max(320, container.clientWidth);
    const height = Math.max(320, container.clientHeight);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#ece2d0");
    scene.fog = new THREE.Fog("#ece2d0", 9, 22);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.03, 40);
    camera.position.set(1.95, 2.15, 6.15);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.1;
    controls.minDistance = 0.14;
    controls.maxDistance = 14.0;
    controls.target.set(0, 1.95, 0);

    // Warm workshop lighting (sunlit Srinagar karkhana window + warm overhead fill)
    const hemi = new THREE.HemisphereLight("#fff8eb", "#7e6347", 1.15);
    scene.add(hemi);
    const dirLight = new THREE.DirectionalLight("#fff6e3", 1.45);
    dirLight.position.set(3.2, 5.4, 4.2);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.set(1024, 1024);
    scene.add(dirLight);
    const backFill = new THREE.DirectionalLight("#d6e0f0", 0.55);
    backFill.position.set(-2.5, 2.5, -3.5);
    scene.add(backFill);

    // Physical carpet dimensions in 3D world meters
    const aspect = W / Math.max(1, H);
    const carpetH = 2.4;
    const carpetW = Math.min(3.4, Math.max(1.2, carpetH * aspect));
    const yBottom = 0.72;
    const yTop = yBottom + carpetH;
    const postX = carpetW * 0.5 + 0.24;
    const beamYBot = yBottom - 0.18;
    const beamYTop = yTop + 0.26;
    const frameH = beamYTop + 0.52;

    // Workshop timber floor & woven dhurrie mat
    const floorMat = new THREE.MeshStandardMaterial({ color: "#b69872", roughness: 0.92 });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(24, 24), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    // Timber loom frame materials (aged Kashmiri deodar / walnut wood)
    const woodDark = new THREE.MeshStandardMaterial({ color: "#4f321e", roughness: 0.78 });
    const woodBeam = new THREE.MeshStandardMaterial({ color: "#684228", roughness: 0.72 });
    const ironMat = new THREE.MeshStandardMaterial({ color: "#34373c", metalness: 0.75, roughness: 0.35 });
    const cottonMat = new THREE.MeshStandardMaterial({ color: "#efe7d6", roughness: 0.85 });

    // Heavy vertical side posts (Thamb) + base feet
    const postGeo = new THREE.BoxGeometry(0.16, frameH, 0.18);
    const footGeo = new THREE.BoxGeometry(0.26, 0.10, 0.95);
    for (const sx of [-1, 1]) {
      const post = new THREE.Mesh(postGeo, woodDark);
      post.position.set(sx * postX, frameH / 2, 0);
      post.castShadow = true;
      post.receiveShadow = true;
      scene.add(post);

      const foot = new THREE.Mesh(footGeo, woodDark);
      foot.position.set(sx * postX, 0.05, 0.05);
      foot.receiveShadow = true;
      scene.add(foot);
    }

    // Overhead creel crossbar for hanging dyed yarn balls
    const creelBar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.032, postX * 2 + 0.3, 16),
      woodBeam
    );
    creelBar.rotation.z = Math.PI / 2;
    creelBar.position.set(0, frameH - 0.08, 0.24);
    scene.add(creelBar);

    // Top and bottom cylindrical warp roller beams (Waan)
    const rollerGeo = new THREE.CylinderGeometry(0.095, 0.095, postX * 2 - 0.06, 24);
    const topRoller = new THREE.Mesh(rollerGeo, woodBeam);
    topRoller.rotation.z = Math.PI / 2;
    topRoller.position.set(0, beamYTop, 0);
    topRoller.castShadow = true;
    scene.add(topRoller);

    const botRoller = new THREE.Mesh(rollerGeo, woodBeam);
    botRoller.rotation.z = Math.PI / 2;
    botRoller.position.set(0, beamYBot, 0);
    botRoller.castShadow = true;
    scene.add(botRoller);

    // Iron tensioning chains, ratchet pins, and tension lever on both beam ends
    const chainLinkGeo = new THREE.TorusGeometry(0.028, 0.008, 8, 16);
    for (const sx of [-1, 1]) {
      for (let k = 0; k < 6; k++) {
        const link = new THREE.Mesh(chainLinkGeo, ironMat);
        link.position.set(sx * (postX - 0.09), beamYTop + 0.05 + k * 0.042, 0.06);
        if (k % 2 === 1) link.rotation.y = Math.PI / 2;
        scene.add(link);
      }
      // Iron ratchet wheel + tension lever bar
      const ratchet = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.03, 12), ironMat);
      ratchet.rotation.z = Math.PI / 2;
      ratchet.position.set(sx * (postX + 0.10), beamYBot, 0);
      scene.add(ratchet);

      const lever = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.42, 10), ironMat);
      lever.position.set(sx * (postX + 0.12), beamYBot + 0.14, 0.10);
      lever.rotation.x = 0.55;
      scene.add(lever);
    }

    // Low weaver bench (Asami plank) in front of the loom
    const benchPlank = new THREE.Mesh(new THREE.BoxGeometry(carpetW + 0.4, 0.06, 0.34), woodBeam);
    benchPlank.position.set(0, 0.28, 0.62);
    benchPlank.castShadow = true;
    benchPlank.receiveShadow = true;
    scene.add(benchPlank);
    for (const bx of [-carpetW * 0.42, carpetW * 0.42]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.28, 0.30), woodDark);
      leg.position.set(bx, 0.14, 0.62);
      scene.add(leg);
    }

    // Foundational woven Kilim base (Thar) & rolled carpet cuff on the lower beam
    const tharMat = new THREE.MeshStandardMaterial({ color: "#dfd5c3", roughness: 0.9 });
    const tharStrip = new THREE.Mesh(new THREE.BoxGeometry(carpetW + 0.02, 0.12, 0.032), tharMat);
    tharStrip.position.set(0, yBottom - 0.06, 0);
    scene.add(tharStrip);

    const rolledCarpet = new THREE.Mesh(
      new THREE.CylinderGeometry(0.118, 0.118, carpetW + 0.04, 24),
      tharMat
    );
    rolledCarpet.rotation.z = Math.PI / 2;
    rolledCarpet.position.set(0, beamYBot, 0);
    scene.add(rolledCarpet);

    // Hanging dyed wool/silk yarn balls along the overhead creel bar
    const yarnBallPositions = new Map<string, THREE.Vector3>();
    const ballGeo = new THREE.SphereGeometry(0.072, 16, 14);
    const countP = bundle.palette.length;
    bundle.palette.forEach((col, idx) => {
      const bx =
        countP === 1
          ? 0
          : -carpetW * 0.44 + (idx / (countP - 1)) * (carpetW * 0.88);
      const by = frameH - 0.26 - (idx % 2) * 0.09;
      const bz = 0.24;

      // Suspension string from creel bar to yarn ball
      const hanger = new THREE.Mesh(
        new THREE.CylinderGeometry(0.004, 0.004, frameH - 0.08 - by, 6),
        cottonMat
      );
      hanger.position.set(bx, (frameH - 0.08 + by) / 2, bz);
      scene.add(hanger);

      const ballMat = new THREE.MeshStandardMaterial({ color: col.hex, roughness: 0.88 });
      const ball = new THREE.Mesh(ballGeo, ballMat);
      ball.scale.set(1.0, 1.15, 1.0);
      ball.position.set(bx, by, bz);
      ball.castShadow = true;
      scene.add(ball);

      yarnBallPositions.set(col.code, new THREE.Vector3(bx, by - 0.07, bz));
    });

    // Physical Talim Kud parchment strip pinned on the upper right warp frame
    const kudCanvas = document.createElement("canvas");
    kudCanvas.width = 256;
    kudCanvas.height = 512;
    const kctx = kudCanvas.getContext("2d");
    if (kctx) {
      kctx.fillStyle = "#ead6b9";
      kctx.fillRect(0, 0, 256, 512);
      kctx.strokeStyle = "#8c6d4e";
      kctx.lineWidth = 2;
      kctx.strokeRect(2, 2, 252, 508);
      kctx.fillStyle = "#2b1c10";
      kctx.font = "bold 16px serif";
      kctx.fillText("TALIM KUD", 76, 28);
      kctx.font = "13px monospace";
      bundle.rows.slice(0, 24).forEach((r, idx) => {
        const py = 50 + idx * 19;
        kctx.strokeStyle = "#b89a78";
        kctx.beginPath();
        kctx.moveTo(8, py + 4);
        kctx.lineTo(248, py + 4);
        kctx.stroke();
        const txt = r.blocks
          .map((b) => b.map((t) => (t.kind === "run" ? `${t.count}${t.color_code}` : t.op)).join(" "))
          .join(" / ");
        kctx.fillText(`R${r.weave_row + 1}: ${txt.slice(0, 24)}`, 10, py);
      });
    }
    const kudTex = new THREE.CanvasTexture(kudCanvas);
    const kudStrip = new THREE.Mesh(
      new THREE.PlaneGeometry(0.32, 0.64),
      new THREE.MeshStandardMaterial({ map: kudTex, side: THREE.DoubleSide, roughness: 0.85 })
    );
    kudStrip.position.set(postX - 0.28, yTop - 0.34, 0.14);
    kudStrip.rotation.y = -0.18;
    scene.add(kudStrip);

    // 3D Wooden Shed Rod (separates front warp plane from back warp plane!)
    const shedZ = 0.014;
    const shedY = yTop - 0.25;
    const shedRod = new THREE.Mesh(
      new THREE.CylinderGeometry(0.024, 0.024, carpetW + 0.22, 16),
      woodBeam
    );
    shedRod.rotation.z = Math.PI / 2;
    shedRod.position.set(0, shedY, 0);
    scene.add(shedRod);

    // Instanced 3D Warp Pairs (2 warp cylinders per column: front & back warp planes forming 3D shed!)
    const pitchX = carpetW / W;
    const pitchY = carpetH / H;
    const warpRadius = Math.max(0.0014, Math.min(0.005, pitchX * 0.12));
    const warpGeo = new THREE.CylinderGeometry(warpRadius, warpRadius, beamYTop - yBottom + 0.12, 6);
    const warpInst = new THREE.InstancedMesh(warpGeo, cottonMat, W * 2);
    const dummy = new THREE.Object3D();
    for (let c = 0; c < W; c++) {
      const cx = -carpetW / 2 + (c + 0.5) * pitchX;
      // Warp A (front plane)
      dummy.position.set(cx - pitchX * 0.17, (beamYTop + yBottom) / 2, shedZ * 0.40);
      dummy.rotation.set(0.012, 0, 0);
      dummy.updateMatrix();
      warpInst.setMatrixAt(c * 2, dummy.matrix);

      // Warp B (back plane — physically staggered like warp depression!)
      dummy.position.set(cx + pitchX * 0.17, (beamYTop + yBottom) / 2, -shedZ * 0.40);
      dummy.rotation.set(-0.012, 0, 0);
      dummy.updateMatrix();
      warpInst.setMatrixAt(c * 2 + 1, dummy.matrix);
    }
    warpInst.instanceMatrix.needsUpdate = true;
    warpInst.frustumCulled = false;
    scene.add(warpInst);

    // Completed lower carpet pile surface (sits cleanly over the tied warps at z = +0.009)
    const texData = new Uint8Array(W * H * 4);
    const carpetTex = new THREE.DataTexture(texData, W, H, THREE.RGBAFormat);
    carpetTex.magFilter = THREE.NearestFilter;
    carpetTex.minFilter = THREE.LinearFilter;
    carpetTex.needsUpdate = true;

    const carpetGeo = new THREE.PlaneGeometry(carpetW, 1.0);
    const carpetMat = new THREE.MeshStandardMaterial({
      map: carpetTex,
      roughness: 0.92,
      side: THREE.DoubleSide,
      transparent: true,
      alphaTest: 0.1,
    });
    const carpetMesh = new THREE.Mesh(carpetGeo, carpetMat);
    carpetMesh.position.set(0, yBottom, 0.009);
    carpetMesh.receiveShadow = true;
    scene.add(carpetMesh);

    // True 3D Knots in the active upper band (top 10 woven rows protruding cleanly in front of warps!)
    const activeBandRows = 10;
    const maxBandKnots = W * activeBandRows;
    const knotCollarGeo = new THREE.TorusGeometry(pitchX * 0.34, Math.max(0.0024, pitchX * 0.18), 8, 12);
    const knotTuftGeo = new THREE.CylinderGeometry(
      Math.max(0.0030, pitchX * 0.25),
      Math.max(0.0026, pitchX * 0.22),
      Math.max(0.010, pitchY * 0.92),
      8
    );
    const knotMat = new THREE.MeshStandardMaterial({ roughness: 0.85 });
    const knotCollarInst = new THREE.InstancedMesh(knotCollarGeo, knotMat, maxBandKnots);
    const knotTuftInst = new THREE.InstancedMesh(knotTuftGeo, knotMat, maxBandKnots);
    // Pre-allocate instanceColor before first shader compile so Three.js binds USE_INSTANCING_COLOR
    const initColor = new THREE.Color("#ffffff");
    knotCollarInst.setColorAt(0, initColor);
    knotTuftInst.setColorAt(0, initColor);
    knotCollarInst.count = 0;
    knotTuftInst.count = 0;
    knotCollarInst.frustumCulled = false;
    knotTuftInst.frustumCulled = false;
    scene.add(knotCollarInst);
    scene.add(knotTuftInst);

    // Active knot highlight ring
    const activeRing = new THREE.Mesh(
      new THREE.RingGeometry(pitchX * 0.42, pitchX * 0.56, 20),
      new THREE.MeshBasicMaterial({ color: "#c42b1c", side: THREE.DoubleSide })
    );
    scene.add(activeRing);

    // Active 3D Weft thread (shuttle shot across shed)
    const weftLine = new THREE.Mesh(
      new THREE.CylinderGeometry(Math.max(0.003, pitchY * 0.25), Math.max(0.003, pitchY * 0.25), carpetW, 8),
      cottonMat
    );
    weftLine.rotation.z = Math.PI / 2;
    weftLine.visible = false;
    scene.add(weftLine);

    // 3D Iron & Wood Dast-e-Panja (Beating Comb)
    const panjaGroup = new THREE.Group();
    const panjaHead = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.032, 0.035), ironMat);
    panjaHead.position.y = 0.04;
    panjaGroup.add(panjaHead);
    const panjaHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.016, 0.20, 10), woodDark);
    panjaHandle.position.set(0, 0.14, 0.04);
    panjaHandle.rotation.x = 0.4;
    panjaGroup.add(panjaHandle);
    for (let t = -4; t <= 4; t++) {
      const tooth = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.002, 0.055, 6), ironMat);
      tooth.position.set(t * 0.024, 0.005, 0);
      panjaGroup.add(tooth);
    }
    panjaGroup.visible = false;
    scene.add(panjaGroup);

    // 3D Curved Hooked Khurpa / Khoor Knife (sleek proportion angled diagonally so it doesn't obscure knot)
    const khurpaGroup = new THREE.Group();
    const kHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.0045, 0.0055, 0.055, 8), woodBeam);
    kHandle.position.set(0.025, 0.035, 0.022);
    kHandle.rotation.z = -0.65;
    kHandle.rotation.x = 0.35;
    khurpaGroup.add(kHandle);
    const kBlade = new THREE.Mesh(new THREE.BoxGeometry(0.004, 0.032, 0.007), ironMat);
    kBlade.position.set(0.008, 0.011, 0.014);
    kBlade.rotation.z = -0.45;
    khurpaGroup.add(kBlade);
    khurpaGroup.visible = false;
    scene.add(khurpaGroup);

    // 3D Meqraz Trimming Shears
    const shearsGroup = new THREE.Group();
    for (const sgn of [-1, 1]) {
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.012, 0.008), ironMat);
      blade.rotation.y = sgn * 0.18;
      shearsGroup.add(blade);
    }
    shearsGroup.visible = false;
    scene.add(shearsGroup);

    // Dynamic 3D yarn strand pulling from overhead hanging ball down to active knot!
    const yarnFeedGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, frameH - 0.3, 0.24),
      new THREE.Vector3(0, yBottom + 0.5, 0.14),
      new THREE.Vector3(0, yBottom, 0.02),
    ]);
    const yarnFeedLine = new THREE.Line(
      yarnFeedGeo,
      new THREE.LineBasicMaterial({ color: "#a62626", linewidth: 2 })
    );
    yarnFeedLine.visible = false;
    yarnFeedLine.frustumCulled = false;
    scene.add(yarnFeedLine);

    sceneObjsRef.current = {
      scene,
      camera,
      renderer,
      controls,
      carpetTex,
      carpetMesh,
      carpetGeo,
      warpInst,
      knotCollarInst,
      knotTuftInst,
      activeRing,
      weftLine,
      panjaGroup,
      khurpaGroup,
      shearsGroup,
      yarnFeedLine,
      shedRod,
      yarnBallPositions,
      loomDims: { carpetW, carpetH, yBottom, pitchX, pitchY },
      lastCamAnchor: null,
    };

    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const resize = () => {
      if (!mountRef.current) return;
      const w = Math.max(320, mountRef.current.clientWidth);
      const h = Math.max(320, mountRef.current.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      controls.dispose();
      renderer.dispose();
      sceneObjsRef.current = null;
    };
  }, [bundle, W, H]);

  // Update woven carpet texture, 3D active-band knots, active tools & camera tracking
  useEffect(() => {
    const objs = sceneObjsRef.current;
    if (!objs) return;

    const {
      carpetTex,
      carpetMesh,
      knotCollarInst,
      knotTuftInst,
      activeRing,
      weftLine,
      panjaGroup,
      khurpaGroup,
      shearsGroup,
      yarnFeedLine,
      yarnBallPositions,
      controls,
      camera,
      loomDims,
    } = objs;

    const { carpetW, carpetH, yBottom, pitchX, pitchY } = loomDims;
    const isComplete = phase === "COMPLETE";
    const activeBandRows = 10;
    const solidRows = isComplete ? H : Math.max(0, weaveRow - activeBandRows + 1);

    // 1. Update DataTexture rows 0..solidRows-1 (DataTexture row 0 is bottom of plane)
    const palRgb = bundle.palette.map((p) => {
      const hex = p.hex.replace("#", "");
      return [
        parseInt(hex.slice(0, 2), 16) || 0,
        parseInt(hex.slice(2, 4), 16) || 0,
        parseInt(hex.slice(4, 6), 16) || 0,
      ];
    });
    const texArr = carpetTex.image.data as Uint8Array;
    const mat = bundle.knot_matrix;

    for (let w = 0; w < H; w++) {
      const imgY = H - 1 - w;
      const visible = w < solidRows;
      for (let c = 0; c < W; c++) {
        const pIdx = (w * W + c) * 4;
        if (visible) {
          const [r, g, b] = palRgb[mat[imgY][c]] || [200, 200, 200];
          const shade = showBackSide ? 0.84 : 1.0;
          texArr[pIdx] = Math.round(r * shade);
          texArr[pIdx + 1] = Math.round(g * shade);
          texArr[pIdx + 2] = Math.round(b * shade);
          texArr[pIdx + 3] = 255;
        } else {
          texArr[pIdx + 3] = 0;
        }
      }
    }
    carpetTex.needsUpdate = true;
    carpetMesh.scale.y = carpetH;
    carpetMesh.position.y = yBottom + carpetH / 2;

    // 2. Populate TRUE 3D knots (collar + tuft) for the active upper band [solidRows .. weaveRow]
    const mid = Math.floor(W / 2);
    const isActiveRowColDone = (c: number) => {
      if (isComplete || phase !== "KNOTTING") return true;
      if (bundle.spec.execution_mode === "two_weaver_inward" && W >= 2) {
        const leftEnd = Math.min(knotSubstep + 1, mid);
        const rightStart = W - Math.min(knotSubstep + 1, W - mid);
        return c < leftEnd || c >= rightStart;
      }
      return c <= knotSubstep;
    };

    const dummy = new THREE.Object3D();
    const colorObj = new THREE.Color();
    let kCount = 0;
    const maxW = isComplete ? H - 1 : weaveRow;

    for (let w = solidRows; w <= maxW; w++) {
      const imgY = H - 1 - w;
      const wy = yBottom + (w + 0.5) * pitchY;
      for (let c = 0; c < W; c++) {
        if (!isComplete && w === weaveRow && !isActiveRowColDone(c)) continue;
        if (kCount >= knotCollarInst.instanceMatrix.count) break;

        const wx = -carpetW / 2 + (c + 0.5) * pitchX;
        const colorHex = bundle.palette[mat[imgY][c]]?.hex || "#ccc";
        colorObj.set(colorHex);

        // Collar wraps cleanly around front & back warp cylinders (z = +0.006)
        dummy.position.set(wx, wy, 0.006);
        dummy.rotation.set(Math.PI / 2, 0, bundle.spec.knot_type === "senneh" ? 0.25 : 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        knotCollarInst.setMatrixAt(kCount, dummy.matrix);
        knotCollarInst.setColorAt(kCount, colorObj);

        // Pile tuft protruding forward (+z = +0.014) in front of warp threads!
        dummy.position.set(wx, wy, showBackSide ? -0.010 : 0.014);
        dummy.rotation.set(Math.PI / 2 + 0.18, 0, 0);
        dummy.updateMatrix();
        knotTuftInst.setMatrixAt(kCount, dummy.matrix);
        knotTuftInst.setColorAt(kCount, colorObj);
        kCount++;
      }
    }
    knotCollarInst.count = kCount;
    knotCollarInst.instanceMatrix.needsUpdate = true;
    if (knotCollarInst.instanceColor) knotCollarInst.instanceColor.needsUpdate = true;
    knotTuftInst.count = kCount;
    knotTuftInst.instanceMatrix.needsUpdate = true;
    if (knotTuftInst.instanceColor) knotTuftInst.instanceColor.needsUpdate = true;

    // 3. Position active knot indicator, live hanging yarn feed, and tools (Khurpa / Panja / Shears / Weft)
    const activeRowY = yBottom + (Math.min(weaveRow, H - 1) + 0.5) * pitchY;
    const primary = activeCols.find((a) => a.weaver === followTarget) || activeCols[0];

    activeRing.visible = !isComplete && phase === "KNOTTING" && Boolean(primary);
    weftLine.visible = !isComplete && (phase === "WEFT_PASS_1" || phase === "WEFT_PASS_2");
    panjaGroup.visible = !isComplete && phase === "BEAT_UP";
    shearsGroup.visible = !isComplete && phase === "SHEAR";
    khurpaGroup.visible = !isComplete && phase === "KNOTTING" && Boolean(primary);
    yarnFeedLine.visible = !isComplete && phase === "KNOTTING" && Boolean(primary);

    if (primary && !isComplete && phase === "KNOTTING") {
      const kx = -carpetW / 2 + (primary.col + 0.5) * pitchX;
      activeRing.position.set(kx, activeRowY, showBackSide ? -0.025 : 0.022);
      khurpaGroup.position.set(kx + pitchX * 1.6, activeRowY + pitchY * 0.4, 0.02);

      const ballPos = yarnBallPositions.get(primary.colorCode);
      if (ballPos) {
        const entry = palette.find((p) => p.code === primary.colorCode);
        (yarnFeedLine.material as THREE.LineBasicMaterial).color.set(entry?.hex || "#a62626");
        const posAttr = yarnFeedLine.geometry.getAttribute("position") as THREE.BufferAttribute;
        posAttr.setXYZ(0, ballPos.x, ballPos.y, ballPos.z);
        posAttr.setXYZ(1, (ballPos.x + kx) * 0.5, (ballPos.y + activeRowY) * 0.5 - 0.1, 0.16);
        posAttr.setXYZ(2, kx, activeRowY, 0.02);
        posAttr.needsUpdate = true;
      }
    }

    if (weftLine.visible) {
      weftLine.position.set(0, activeRowY + pitchY * 0.2, 0.005);
      (weftLine.material as THREE.MeshStandardMaterial).color.set(
        phase === "WEFT_PASS_1" ? "#d5c4a1" : "#3a578a"
      );
    }
    if (panjaGroup.visible) {
      const px = primary ? -carpetW / 2 + (primary.col + 0.5) * pitchX : 0;
      panjaGroup.position.set(px, activeRowY + 0.04, 0.045);
    }
    if (shearsGroup.visible) {
      shearsGroup.position.set(0, activeRowY, 0.045);
    }

    // 4. Follow Weaver 3D camera tracking
    if (followWeaver && !isComplete) {
      const trackCol = primary
        ? primary.col
        : bundle.spec.execution_mode === "two_weaver_inward"
          ? followTarget === "left"
            ? Math.floor(W * 0.25)
            : Math.floor(W * 0.75)
          : Math.floor(W / 2);
      const anchor = new THREE.Vector3(
        -carpetW / 2 + (trackCol + 0.5) * pitchX,
        activeRowY,
        0
      );
      if (objs.lastCamAnchor) {
        const delta = anchor.clone().sub(objs.lastCamAnchor);
        // Only apply smooth delta when zoomed in closer than full workshop overview
        if (camera.position.distanceTo(controls.target) < 2.2) {
          camera.position.add(delta);
          controls.target.add(delta);
        }
      }
      objs.lastCamAnchor = anchor;
    } else {
      objs.lastCamAnchor = null;
    }
  }, [bundle, weaveRow, phase, knotSubstep, activeCols, followWeaver, followTarget, showBackSide, palette, H, W]);

  const setCameraPreset = (preset: CameraPreset) => {
    const objs = sceneObjsRef.current;
    if (!objs) return;
    const { camera, controls, loomDims } = objs;
    const { carpetW, carpetH, yBottom, pitchX, pitchY } = loomDims;
    const activeRowY = yBottom + (Math.min(weaveRow, H - 1) + 0.5) * pitchY;
    const primary = activeCols.find((a) => a.weaver === followTarget) || activeCols[0];
    const kx = primary ? -carpetW / 2 + (primary.col + 0.5) * pitchX : 0;

    if (preset === "workshop") {
      controls.target.set(0, yBottom + carpetH * 0.52, 0);
      camera.position.set(1.95, yBottom + carpetH * 0.58, 6.15);
      setShowBackSide(false);
    } else if (preset === "front") {
      controls.target.set(0, yBottom + carpetH * 0.52, 0);
      camera.position.set(0, yBottom + carpetH * 0.52, 5.45);
      setShowBackSide(false);
    } else if (preset === "side_shed") {
      controls.target.set(0, activeRowY + 0.25, 0);
      camera.position.set(carpetW * 0.95, activeRowY + 0.45, 1.55);
    } else if (preset === "micro") {
      controls.target.set(kx, activeRowY, 0);
      camera.position.set(kx + 0.06, activeRowY - 0.03, showBackSide ? -0.26 : 0.26);
      setFollowWeaver(true);
      objs.lastCamAnchor = new THREE.Vector3(kx, activeRowY, 0);
    }
    controls.update();
  };

  const primary = activeCols[0];
  const runSummary = useMemo(
    () =>
      phase === "KNOTTING"
        ? getActiveRunSummary(knotMatrixRow, primary?.col, bundle.spec.alch_size, palette)
        : activeChant,
    [phase, knotMatrixRow, primary, bundle.spec.alch_size, palette, activeChant]
  );

  return (
    <div
      ref={stageRef}
      className={isFullscreen ? "panel-card loom-stage-card fullscreen" : "panel-card loom-stage-card"}
    >
      <div className="loom-toolbar">
        <div>
          <h2>3D Kashmiri Loom — Kalbaaf Waan ({W}×{H} knots)</h2>
          <span className="sub-caption">
            Drag to orbit 3D loom • Scroll to zoom to warp cylinders • Alch={bundle.spec.alch_size}
          </span>
        </div>

        <div className="row-actions" style={{ flexWrap: "wrap" }}>
          <button
            type="button"
            className="btn-secondary btn-sm"
            onClick={onSwitch2D}
            title="Switch to flat 2D Raster & ΔE Error Heatmap"
          >
            2D Raster / ΔE
          </button>
          <button
            type="button"
            className={isFullscreen ? "btn-primary btn-sm" : "btn-secondary btn-sm"}
            onClick={toggleFullscreen}
          >
            {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
            {isFullscreen ? "Exit Full Screen" : "Full Screen"}
          </button>
        </div>
      </div>

      <div className="zoom-controls-bar">
        <div className="row-actions" style={{ flexWrap: "wrap" }}>
          <button type="button" className="btn-secondary btn-sm" onClick={() => setCameraPreset("workshop")}>
            <Compass size={13} /> Workshop 3D
          </button>
          <button type="button" className="btn-secondary btn-sm" onClick={() => setCameraPreset("front")}>
            <Eye size={13} /> Front Loom
          </button>
          <button type="button" className="btn-secondary btn-sm" onClick={() => setCameraPreset("side_shed")}>
            Side Shed
          </button>
          <button
            type="button"
            className="btn-primary btn-sm"
            onClick={() => setCameraPreset("micro")}
            title="Zoom directly onto the active warp pair and 3D knot"
          >
            <Crosshair size={13} /> Micro Knot
          </button>
        </div>

        <div className="row-actions" style={{ flexWrap: "wrap" }}>
          <label className="checkbox-row" style={{ marginBottom: 0 }}>
            <input
              type="checkbox"
              checked={followWeaver}
              onChange={(e) => setFollowWeaver(e.target.checked)}
            />
            <span>Follow Weaver</span>
          </label>
          {bundle.spec.execution_mode === "two_weaver_inward" && followWeaver && (
            <select
              className="mini-select"
              value={followTarget}
              onChange={(e) => setFollowTarget(e.target.value as "left" | "right")}
              aria-label="Follow weaver side"
            >
              <option value="left">Left (L→R)</option>
              <option value="right">Right (R→L)</option>
            </select>
          )}

          {isFullscreen && (
            <div className="fs-playback-inline">
              <button type="button" className="btn-primary btn-sm" onClick={playback.onTogglePlay}>
                {playback.playing ? <Pause size={13} /> : <Play size={13} />}
                {playback.playing ? "Pause" : playback.isComplete ? "Replay" : "Weave"}
              </button>
              <button type="button" className="btn-secondary btn-sm" onClick={playback.onStepKnot} disabled={playback.isComplete}>
                <StepForward size={13} /> Knot
              </button>
              <button type="button" className="btn-secondary btn-sm" onClick={playback.onStepRun} disabled={playback.isComplete}>
                +Run
              </button>
              <button type="button" className="btn-secondary btn-sm" onClick={playback.onStepPhase} disabled={playback.isComplete}>
                <SkipForward size={13} /> Phase
              </button>
              <button type="button" className="btn-secondary btn-sm" onClick={playback.onStepRow} disabled={playback.isComplete}>
                Row +1
              </button>
              <button type="button" className="btn-ghost btn-sm" onClick={playback.onReset} title="Reset">
                <RotateCcw size={13} />
              </button>
              <button
                type="button"
                className={playback.speakVachun ? "btn-primary btn-sm" : "btn-ghost btn-sm"}
                onClick={playback.onToggleVachun}
              >
                {playback.speakVachun ? <Volume2 size={13} /> : <VolumeX size={13} />}
              </button>
            </div>
          )}
        </div>
      </div>

      <div
        ref={mountRef}
        className={isFullscreen ? "loom-3d-mount fullscreen-3d" : "loom-3d-mount"}
      />

      <div className="scrub-bar">
        <span className="mono-small">R1 (Bottom)</span>
        <input
          type="range"
          min={0}
          max={Math.max(0, H - 1)}
          value={Math.min(weaveRow, H - 1)}
          onChange={(e) => onSeekRow(Number(e.target.value))}
        />
        <span className="mono-small">R{H} (Top)</span>
      </div>

      {isFullscreen && (
        <div className="fs-instruction-footer">
          <div className="fs-inst-text">
            <span className="mono-badge">R{weaveRow + 1} • {phase}</span>
            <span>{runSummary}</span>
          </div>
          {rowData && (
            <div
              className="fs-kud-strip kud-svg-slot"
              dangerouslySetInnerHTML={{ __html: rowData.row_svg }}
            />
          )}
        </div>
      )}
    </div>
  );
};
