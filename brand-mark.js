import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const rotationRate = 0.215;
const rendererSize = 96;
const orbitRate = 0.085;
const energizedRotationRate = 0.695;
const energizedOrbitRate = 0.475;

function createLogoGeometry(THREE, resources) {
  const own = (resource) => (resources.add(resource), resource);
  const geometry = (points, { halfWidth = 0.35, depth = 0.065, twist = 0.4, segments = 128, closed = false, taper = true } = {}) => {
    const curve = new THREE.CatmullRomCurve3(points.map((point) => new THREE.Vector3(...point)), closed, "centripetal");
    const frames = curve.computeFrenetFrames(segments, closed);
    const sides = 16;
    const positions = [];
    const buckets = [[], [], []];
    const point = new THREE.Vector3();
    const normal = new THREE.Vector3();
    const binormal = new THREE.Vector3();

    for (let i = 0; i <= segments; i += 1) {
      const t = i / segments;
      point.copy(curve.getPointAt(t));
      const roll = Math.PI / 2 + twist * Math.sin(t * Math.PI * (closed ? 2 : 1.65));
      normal.copy(frames.normals[i]).multiplyScalar(Math.cos(roll)).addScaledVector(frames.binormals[i], Math.sin(roll));
      binormal.copy(frames.binormals[i]).multiplyScalar(Math.cos(roll)).addScaledVector(frames.normals[i], -Math.sin(roll));
      const spread = taper ? 0.42 + 0.58 * Math.sin(Math.PI * (0.035 + t * 0.93)) : 1;

      for (let j = 0; j < sides; j += 1) {
        const angle = (j / sides) * Math.PI * 2;
        const cosine = Math.cos(angle);
        const sine = Math.sin(angle);
        const x = Math.sign(cosine) * Math.pow(Math.abs(cosine), 0.4) * halfWidth * spread;
        const y = Math.sign(sine) * Math.pow(Math.abs(sine), 0.4) * depth;
        positions.push(
          point.x + normal.x * x + binormal.x * y,
          point.y + normal.y * x + binormal.y * y,
          point.z + normal.z * x + binormal.z * y,
        );

        if (i < segments) {
          const next = (j + 1) % sides;
          const a0 = i * sides + j;
          const a1 = i * sides + next;
          const b0 = (i + 1) * sides + j;
          const b1 = (i + 1) * sides + next;
          const midpoint = Math.sin(((j + 0.5) / sides) * Math.PI * 2);
          const material = midpoint < -0.6 ? 2 : midpoint > 0.6 ? 0 : 1;
          buckets[material].push(a0, a1, b0, a1, b1, b0);
        }
      }
    }

    if (!closed) {
      for (const start of [0, segments * sides]) {
        for (let j = 1; j < sides - 1; j += 1) {
          if (start === 0) buckets[1].push(start, start + j, start + j + 1);
          else buckets[1].push(start, start + j + 1, start + j);
        }
      }
    }

    const result = own(new THREE.BufferGeometry());
    result.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    const indices = [];
    buckets.forEach((bucket, material) => {
      result.addGroup(indices.length, bucket.length, material);
      indices.push(...bucket);
    });
    result.setIndex(indices);
    result.computeVertexNormals();
    return result;
  };

  const silver = own(new THREE.MeshPhysicalMaterial({ color: 0xbfc3c3, metalness: 0.98, roughness: 0.19, clearcoat: 1, clearcoatRoughness: 0.16, envMapIntensity: 1.8 }));
  const graphite = own(new THREE.MeshPhysicalMaterial({ color: 0x25292a, metalness: 0.9, roughness: 0.21, clearcoat: 1, clearcoatRoughness: 0.16, envMapIntensity: 1.4 }));
  const ceramic = own(new THREE.MeshPhysicalMaterial({ color: 0xf47256, metalness: 0.2, roughness: 0.24, clearcoat: 1, emissive: 0xf47256, emissiveIntensity: 0.13 }));
  const mark = new THREE.Group();
  const makeMesh = (shape, material) => {
    const mesh = new THREE.Mesh(shape, material);
    mark.add(mesh);
    return mesh;
  };

  const ribbon = makeMesh(geometry([
    [-1.85, -1.34, 0.03], [-1.15, 0.3, -0.16], [-0.13, 1.98, -0.1],
    [0.25, 1.89, 0.1], [1.83, -1.23, 0.48], [1.48, -1.57, 0.18],
    [0.09, -0.97, -0.45], [-1.41, -1.59, -0.28],
  ], { halfWidth: 0.43, depth: 0.1, twist: 0.48, closed: true, taper: false }), [silver, graphite, ceramic]);
  ribbon.rotation.z = -0.085;

  makeMesh(geometry([
    [-1.14, -0.88, 0.27], [-0.45, -0.54, 0.69], [0.39, -0.54, 0.64], [1.09, -0.89, 0.3],
  ], { halfWidth: 0.12, depth: 0.055, twist: 0.25, segments: 48 }), [silver, graphite, ceramic]);

  const heart = makeMesh(own(new THREE.SphereGeometry(0.19, 32, 24)), ceramic);
  heart.position.set(0.02, -0.51, 0.72);
  const beadGeometry = own(new THREE.SphereGeometry(0.092, 20, 16));
  const beadMaterial = own(new THREE.MeshPhysicalMaterial({
    color: 0xffd5c4,
    metalness: 0.12,
    roughness: 0.18,
    clearcoat: 1,
    clearcoatRoughness: 0.08,
    emissive: 0xf47256,
    emissiveIntensity: 0.7,
  }));

  const orbitRings = [
    { radius: 2.54, tube: 0.06, opacity: 0.48, tilt: 0.55, phase: 0, roll: 0 },
    { radius: 2.78, tube: 0.048, opacity: 0.36, tilt: 1.17, phase: 0.8, roll: 0.5 },
    { radius: 3.02, tube: 0.038, opacity: 0.28, tilt: 1.79, phase: 1.6, roll: 1 },
  ].map((spec, index) => {
    const material = own(new THREE.MeshBasicMaterial({
      color: 0xf78c70,
      transparent: true,
      opacity: spec.opacity,
      depthWrite: false,
      toneMapped: false,
    }));
    const ring = makeMesh(own(new THREE.TorusGeometry(spec.radius, spec.tube, 6, 128)), material);
    ring.position.y = 0.18;
    ring.rotation.set(spec.tilt, spec.phase, spec.roll);
    ring.userData.orbitIndex = index;
    ring.userData.baseRotation = [spec.tilt, spec.phase, spec.roll];
    ring.userData.opacity = spec.opacity;
    ring.userData.baseScale = 1;

    const track = new THREE.Group();
    track.position.y = 0.18;
    mark.add(track);
    const bead = new THREE.Mesh(beadGeometry, beadMaterial);
    track.add(bead);
    ring.userData.satellite = {
      track,
      bead,
      radius: spec.radius - 0.13,
      angle: spec.phase + index * 0.72,
      baseScale: 0.92 - index * 0.1,
    };
    return ring;
  });
  const pulseMaterial = own(new THREE.MeshBasicMaterial({
    color: 0xffad8d,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    toneMapped: false,
  }));
  const pulseRing = makeMesh(own(new THREE.TorusGeometry(2.34, 0.024, 6, 160)), pulseMaterial);
  pulseRing.position.y = 0.18;
  pulseRing.visible = false;
  mark.userData.orbitRings = orbitRings;
  mark.userData.energyCore = heart;
  mark.userData.energyMaterial = ceramic;
  mark.userData.energyBeadMaterial = beadMaterial;
  mark.userData.pulseRing = pulseRing;

  return mark;
}

export function mountBrandMarks() {
  const hosts = Array.from(document.querySelectorAll("[data-brand-mark]"));
  if (!hosts.length || !("WebGLRenderingContext" in window)) return;

  const outputs = hosts.map((host) => {
    const canvas = host.querySelector(".brand-mark-canvas");
    const context = canvas && canvas.getContext("2d", { alpha: true });
    if (!canvas || !context) return null;
    return { host, canvas, context };
  }).filter(Boolean);
  if (!outputs.length) return;

  const resources = new Set();
  let renderer;
  let frame = 0;
  let lastTime = 0;
  let orbitAngle = 0;
  let energyLevel = 0;
  let energyTarget = 0;
  let pulseAge = 1;
  let disposed = false;
  let reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const visibleOutputs = new Set();
  const hostInteractions = new Map(outputs.map(({ host }) => [host, new Set()]));
  const pressedPointers = new Map();
  const interactionCleanups = [];

  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "low-power",
      stencil: false,
    });
    renderer.setPixelRatio(1);
    renderer.setSize(rendererSize, rendererSize, false);
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
  } catch {
    return;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 20);
  camera.position.set(0, 0, 9.4);

  let environmentTarget;
  let environment;
  let pmrem;
  try {
    environment = new RoomEnvironment();
    pmrem = new THREE.PMREMGenerator(renderer);
    environmentTarget = resources.add(pmrem.fromScene(environment, 0.025));
    scene.environment = environmentTarget.texture;
    scene.environmentIntensity = 1.12;
    environment.dispose();
    pmrem.dispose();
  } catch {
    environment?.dispose();
    pmrem?.dispose();
  }

  const fill = new THREE.HemisphereLight(0xe7e5e1, 0x232020, 1.35);
  const key = new THREE.DirectionalLight(0xfff4e9, 4.2);
  key.position.set(-4, 6, 5);
  const rim = new THREE.DirectionalLight(0xe7f4ff, 5.1);
  rim.position.set(3, 4, -5);
  const accent = new THREE.PointLight(0xfc714d, 7, 9, 2);
  accent.position.set(-1.8, 0.25, 2.1);
  scene.add(fill, key, rim, accent);

  const mark = createLogoGeometry(THREE, resources);
  mark.rotation.x = 0.035;
  scene.add(mark);

  function resizeOutput(output) {
    const rect = output.canvas.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(1, Math.round(rect.width * ratio));
    const height = Math.max(1, Math.round(rect.height * ratio));
    if (output.canvas.width !== width || output.canvas.height !== height) {
      output.canvas.width = width;
      output.canvas.height = height;
    }
  }

  function paint(now) {
    frame = 0;
    if (disposed || document.hidden || !visibleOutputs.size) return;
    const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 1 / 60;
    lastTime = now;
    energyLevel = reducedMotion
      ? energyTarget
      : THREE.MathUtils.damp(energyLevel, energyTarget, energyTarget > energyLevel ? 16 : 8, dt);
    if (!reducedMotion) {
      mark.rotation.y += dt * (rotationRate + energyLevel * (energizedRotationRate - rotationRate));
      orbitAngle += dt * (orbitRate + energyLevel * (energizedOrbitRate - orbitRate));
      pulseAge += dt;
    }
    mark.userData.energyMaterial.emissiveIntensity = 0.13 + energyLevel * 1.2;
    mark.userData.energyCore.scale.setScalar(1 + energyLevel * 0.2);
    mark.userData.energyBeadMaterial.emissiveIntensity = 0.7 + energyLevel * 1.8;
    accent.intensity = 7 + energyLevel * 12;

    mark.userData.orbitRings.forEach((ring) => {
      const [tilt, phase, roll] = ring.userData.baseRotation;
      const direction = ring.userData.orbitIndex === 1 ? -1 : 1;
      ring.rotation.set(tilt, phase + orbitAngle * direction, roll);
      ring.scale.setScalar(ring.userData.baseScale * (1 + energyLevel * 0.025));
      ring.material.opacity = Math.min(0.92, ring.userData.opacity * (1 + energyLevel * 0.9));

      const satellite = ring.userData.satellite;
      satellite.track.rotation.copy(ring.rotation);
      if (!reducedMotion) satellite.angle += dt * (0.36 + energyLevel * 1.05);
      satellite.bead.position.set(
        satellite.radius * Math.cos(satellite.angle),
        satellite.radius * Math.sin(satellite.angle),
        0.025,
      );
      satellite.bead.scale.setScalar(satellite.baseScale * (1 + energyLevel * 0.55));
    });

    const pulseProgress = Math.min(pulseAge / 0.72, 1);
    const pulseStrength = reducedMotion
      ? energyLevel * 0.18
      : pulseAge < 0.72 ? Math.sin(pulseProgress * Math.PI) : 0;
    mark.userData.pulseRing.visible = pulseStrength > 0.005;
    mark.userData.pulseRing.scale.setScalar(1 + pulseProgress * 0.24);
    mark.userData.pulseRing.material.opacity = pulseStrength * 0.52;
    renderer.render(scene, camera);

    visibleOutputs.forEach((output) => {
      resizeOutput(output);
      output.context.clearRect(0, 0, output.canvas.width, output.canvas.height);
      output.context.drawImage(renderer.domElement, 0, 0, output.canvas.width, output.canvas.height);
      output.host.classList.add("is-3d");
    });

    if (!reducedMotion) frame = window.requestAnimationFrame(paint);
  }

  function requestPaint() {
    if (!disposed && !frame && !document.hidden && visibleOutputs.size) {
      frame = window.requestAnimationFrame(paint);
    }
  }

  function updateHostInteraction(host, state, active) {
    const states = hostInteractions.get(host);
    if (!states) return;
    if (active) states.add(state);
    else states.delete(state);
    host.classList.toggle("is-energized", states.size > 0);
    const nextTarget = Array.from(hostInteractions.values()).some((items) => items.size > 0) ? 1 : 0;
    if (nextTarget && !energyTarget) pulseAge = 0;
    energyTarget = nextTarget;
    requestPaint();
  }

  function listenInteraction(target, type, handler, options) {
    target.addEventListener(type, handler, options);
    interactionCleanups.push(() => target.removeEventListener(type, handler, options));
  }

  function releasePointer(event) {
    const pressed = pressedPointers.get(event.pointerId);
    if (!pressed) return;
    pressedPointers.delete(event.pointerId);
    updateHostInteraction(pressed.host, pressed.state, false);
  }

  outputs.forEach(({ host }) => {
    listenInteraction(host, "pointerenter", (event) => {
      if (event.pointerType === "mouse" || event.pointerType === "pen") {
        updateHostInteraction(host, "hover", true);
      }
    }, { passive: true });
    listenInteraction(host, "pointerleave", (event) => {
      if (event.pointerType === "mouse" || event.pointerType === "pen") {
        updateHostInteraction(host, "hover", false);
      }
    }, { passive: true });
    listenInteraction(host, "pointerdown", (event) => {
      const state = `press:${event.pointerId}`;
      pressedPointers.set(event.pointerId, { host, state });
      pulseAge = 0;
      updateHostInteraction(host, state, true);
    }, { passive: true });

    const link = host.closest("a");
    if (link) {
      listenInteraction(link, "focusin", () => updateHostInteraction(host, "focus", true));
      listenInteraction(link, "focusout", (event) => {
        if (!link.contains(event.relatedTarget)) updateHostInteraction(host, "focus", false);
      });
    }
  });
  listenInteraction(window, "pointerup", releasePointer, { passive: true });
  listenInteraction(window, "pointercancel", releasePointer, { passive: true });

  function clearInteractions() {
    hostInteractions.forEach((states, host) => {
      states.clear();
      host.classList.remove("is-energized");
    });
    pressedPointers.clear();
    energyTarget = 0;
    energyLevel = 0;
    pulseAge = 1;
    requestPaint();
  }
  listenInteraction(window, "blur", clearInteractions);

  const intersectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const output = outputs.find((item) => item.host === entry.target);
      if (!output) return;
      if (entry.isIntersecting) {
        visibleOutputs.add(output);
        resizeOutput(output);
      } else {
        visibleOutputs.delete(output);
      }
    });
    if (visibleOutputs.size) requestPaint();
    else if (frame) {
      window.cancelAnimationFrame(frame);
      frame = 0;
      lastTime = 0;
    }
  }, { threshold: 0.05 });
  outputs.forEach((output) => intersectionObserver.observe(output.host));

  const resizeObserver = new ResizeObserver(() => {
    visibleOutputs.forEach(resizeOutput);
    requestPaint();
  });
  outputs.forEach((output) => resizeObserver.observe(output.host));

  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const onMotionChange = (event) => {
    reducedMotion = event.matches;
    if (reducedMotion && frame) {
      window.cancelAnimationFrame(frame);
      frame = 0;
      lastTime = 0;
    }
    requestPaint();
  };
  const onVisibilityChange = () => {
    if (document.hidden && frame) {
      clearInteractions();
      window.cancelAnimationFrame(frame);
      frame = 0;
      lastTime = 0;
    } else if (document.hidden) {
      clearInteractions();
    } else {
      requestPaint();
    }
  };
  const teardown = () => {
    disposed = true;
    if (frame) window.cancelAnimationFrame(frame);
    intersectionObserver.disconnect();
    resizeObserver.disconnect();
    motionQuery.removeEventListener("change", onMotionChange);
    document.removeEventListener("visibilitychange", onVisibilityChange);
    window.removeEventListener("pagehide", teardown);
    interactionCleanups.forEach((cleanup) => cleanup());
    renderer.dispose();
    resources.forEach((resource) => resource.dispose());
  };

  motionQuery.addEventListener("change", onMotionChange);
  document.addEventListener("visibilitychange", onVisibilityChange);
  window.addEventListener("pagehide", teardown, { once: true });
}
