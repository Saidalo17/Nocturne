import * as THREE from "three";

// Цвета совпадают с палитрой в globals.css.
const LACQUER = 0x682d32;
const BRASS = 0xc5a46d;
const IVORY = 0xe8ddc9;
const EBONY = 0x100d0d;
const WINE_GLOW = 0xa8484f;

const WHITE_KEYS = 21;
const KEYBOARD_WIDTH = 2.8;
const WHITE_SEMITONES = [0, 2, 4, 5, 7, 9, 11];

type Part = {
  object: THREE.Object3D;
  home: THREE.Vector3;
  offset: THREE.Vector3;
  spin: number;
  delay: number;
};

type Key = { mesh: THREE.Mesh; baseY: number; pressedAt: number };

/** Контур крышки и корпуса рояля, вид сверху. */
function bodyShape(): THREE.Shape {
  const shape = new THREE.Shape();
  shape.moveTo(-1.5, 0);
  shape.lineTo(1.5, 0);
  shape.lineTo(1.5, 1.1);
  shape.bezierCurveTo(1.5, 2.1, 0.35, 1.9, 0.2, 2.8);
  shape.bezierCurveTo(0.05, 3.8, -1.5, 3.8, -1.5, 2.9);
  shape.closePath();
  return shape;
}

function slab(height: number): THREE.ExtrudeGeometry {
  const geometry = new THREE.ExtrudeGeometry(bodyShape(), {
    depth: height,
    bevelEnabled: false,
    curveSegments: 40,
  });
  // Контур лежит в плоскости XY, кладём его горизонтально.
  geometry.rotateX(-Math.PI / 2);
  return geometry;
}

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const ease = (t: number) => 1 - (1 - t) ** 3;

export function mountPiano(container: HTMLElement): () => void {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.domElement.style.touchAction = "pan-y";
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(0, 4.2, 9.2);
  camera.lookAt(0, -0.1, 0);

  scene.add(new THREE.HemisphereLight(IVORY, LACQUER, 1.6));
  const key = new THREE.DirectionalLight(BRASS, 2.6);
  key.position.set(3, 5, 4);
  const rim = new THREE.PointLight(WINE_GLOW, 30, 20);
  rim.position.set(-4, 1.5, -2);
  scene.add(key, rim);

  const lacquer = new THREE.MeshStandardMaterial({
    color: LACQUER,
    metalness: 0.55,
    roughness: 0.22,
  });
  const brass = new THREE.MeshStandardMaterial({
    color: BRASS,
    metalness: 0.75,
    roughness: 0.32,
  });
  const ivory = new THREE.MeshStandardMaterial({
    color: IVORY,
    roughness: 0.4,
  });
  const ebony = new THREE.MeshStandardMaterial({
    color: EBONY,
    roughness: 0.3,
  });
  const outline = new THREE.LineBasicMaterial({
    color: BRASS,
    transparent: true,
  });
  const solids = [lacquer, brass, ivory, ebony];

  const piano = new THREE.Group();
  const model = new THREE.Group();
  model.position.set(0, 0.1, 1.5);
  piano.add(model);
  scene.add(piano);

  const parts: Part[] = [];
  function addPart(
    object: THREE.Object3D,
    offset: [number, number, number],
    delay = 0,
    spin = 0.8,
  ) {
    model.add(object);
    parts.push({
      object,
      home: object.position.clone(),
      offset: new THREE.Vector3(...offset),
      spin,
      delay,
    });
  }

  function outlined(geometry: THREE.BufferGeometry, material: THREE.Material) {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.add(
      new THREE.LineSegments(new THREE.EdgesGeometry(geometry, 25), outline),
    );
    return mesh;
  }

  // Корпус
  addPart(outlined(slab(0.5), lacquer), [0, -1.2, -0.8], 0, 0.3);

  // Латунная рама со струнами внутри корпуса
  const plate = new THREE.Mesh(slab(0.02), brass);
  plate.scale.set(0.9, 1, 0.9);
  plate.position.set(0, 0.5, -0.17);
  addPart(plate, [0, 1.4, 0], 0.15);

  const strings = new THREE.Group();
  for (let i = 0; i < 16; i++) {
    const length = 2.9 - i * 0.12;
    const string = new THREE.Mesh(
      new THREE.BoxGeometry(0.008, 0.008, length),
      ivory,
    );
    string.position.set(-1.2 + i * 0.13, 0.545, -0.3 - length / 2);
    strings.add(string);
  }
  addPart(strings, [0, 2, 0], 0.25, 0);

  // Открытая крышка на петлях вдоль левого края
  const lidGeometry = slab(0.07);
  lidGeometry.translate(1.5, 0, 0);
  const lid = new THREE.Group();
  const lidPanel = outlined(lidGeometry, lacquer);
  lidPanel.rotation.z = 0.62;
  lid.add(lidPanel);
  lid.position.set(-1.5, 0.54, 0);
  addPart(lid, [-1.6, 2.2, 0], 0.2);

  const prop = new THREE.Mesh(
    new THREE.CylinderGeometry(0.025, 0.025, 1.35),
    brass,
  );
  prop.position.set(0.55, 1.2, -0.7);
  prop.rotation.z = -0.28;
  addPart(prop, [1.8, 1, 0], 0.4);

  // Клавиатура
  const bed = outlined(new THREE.BoxGeometry(3, 0.18, 0.55), lacquer);
  bed.position.set(0, 0.13, 0.27);
  addPart(bed, [0, -0.6, 1.4], 0.1);

  for (const side of [-1, 1]) {
    const cheek = outlined(new THREE.BoxGeometry(0.1, 0.34, 0.55), lacquer);
    cheek.position.set(side * 1.45, 0.3, 0.27);
    addPart(cheek, [side * 1.6, 0, 0.6], 0.25);
  }

  const keys: Key[] = [];
  const keyWidth = KEYBOARD_WIDTH / WHITE_KEYS;
  function addKey(mesh: THREE.Mesh, semitone: number, index: number) {
    mesh.userData.semitone = semitone;
    keys.push({ mesh, baseY: mesh.position.y, pressedAt: -1000 });
    addPart(
      mesh,
      [0, 1 + (index % 5) * 0.25, 1.2],
      0.35 + (index / WHITE_KEYS) * 0.3,
      0.4,
    );
  }

  for (let i = 0; i < WHITE_KEYS; i++) {
    const octave = Math.floor(i / 7);
    const semitone = octave * 12 + WHITE_SEMITONES[i % 7];
    const x = -KEYBOARD_WIDTH / 2 + keyWidth * (i + 0.5);
    const white = new THREE.Mesh(
      new THREE.BoxGeometry(keyWidth * 0.9, 0.09, 0.44),
      ivory,
    );
    white.position.set(x, 0.265, 0.31);
    addKey(white, semitone, i);

    // Чёрной клавиши нет после ми и си.
    if (![2, 6].includes(i % 7) && i < WHITE_KEYS - 1) {
      const black = new THREE.Mesh(
        new THREE.BoxGeometry(keyWidth * 0.55, 0.1, 0.27),
        ebony,
      );
      black.position.set(x + keyWidth / 2, 0.34, 0.22);
      addKey(black, semitone + 1, i);
    }
  }

  // Ножки и педали
  const legSpots: [number, number][] = [
    [-1.25, 0.05],
    [1.25, 0.05],
    [-0.8, -2.8],
  ];
  legSpots.forEach(([x, z], index) => {
    const leg = outlined(
      new THREE.CylinderGeometry(0.13, 0.07, 1.35, 12),
      lacquer,
    );
    leg.position.set(x, -0.67, z);
    addPart(leg, [x, -1.6, 0], 0.3 + index * 0.08);
  });

  for (const x of [-0.2, 0.2]) {
    const rod = outlined(new THREE.BoxGeometry(0.05, 1.2, 0.05), lacquer);
    rod.position.set(x, -0.6, -0.08);
    addPart(rod, [x * 4, -1.2, 0.5], 0.5);
  }
  const lyre = outlined(new THREE.BoxGeometry(0.6, 0.1, 0.16), lacquer);
  lyre.position.set(0, -1.2, -0.08);
  addPart(lyre, [0, -1.4, 0.5], 0.5);

  for (const x of [-0.16, 0, 0.16]) {
    const pedal = new THREE.Mesh(
      new THREE.BoxGeometry(0.07, 0.04, 0.26),
      brass,
    );
    pedal.position.set(x, -1.2, 0.05);
    addPart(pedal, [x * 6, -1, 1], 0.55);
  }

  // Звук создаётся только после нажатия, как того требуют браузеры.
  let audio: AudioContext | null = null;
  function play(semitone: number) {
    audio ??= new AudioContext();
    const now = audio.currentTime;
    const gain = audio.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.25, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.6);
    gain.connect(audio.destination);
    const frequency = 130.81 * 2 ** (semitone / 12);
    for (const [type, multiple] of [
      ["triangle", 1],
      ["sine", 2],
    ] as const) {
      const oscillator = audio.createOscillator();
      oscillator.type = type;
      oscillator.frequency.value = frequency * multiple;
      oscillator.connect(gain);
      oscillator.start(now);
      oscillator.stop(now + 1.7);
    }
  }

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let tilt = 0;

  function keyUnder(event: PointerEvent): Key | undefined {
    const box = renderer.domElement.getBoundingClientRect();
    pointer.set(
      ((event.clientX - box.left) / box.width) * 2 - 1,
      -((event.clientY - box.top) / box.height) * 2 + 1,
    );
    raycaster.setFromCamera(pointer, camera);
    const hit = raycaster.intersectObjects(
      keys.map((item) => item.mesh),
      false,
    )[0];
    return keys.find((item) => item.mesh === hit?.object);
  }

  function handleDown(event: PointerEvent) {
    const pressed = keyUnder(event);
    if (!pressed) return;
    pressed.pressedAt = performance.now();
    play(pressed.mesh.userData.semitone as number);
  }

  function handleMove(event: PointerEvent) {
    renderer.domElement.style.cursor = keyUnder(event) ? "pointer" : "default";
    tilt = pointer.x;
  }

  renderer.domElement.addEventListener("pointerdown", handleDown);
  renderer.domElement.addEventListener("pointermove", handleMove);

  const resize = new ResizeObserver(() => {
    const { clientWidth, clientHeight } = container;
    renderer.setSize(clientWidth, clientHeight);
    camera.aspect = clientWidth / clientHeight;
    camera.updateProjectionMatrix();
  });
  resize.observe(container);

  let progress = reduced ? 1 : 0;
  let turn = 0;

  function frame(time: number) {
    const box = container.getBoundingClientRect();
    // 0 — блок только показался снизу, 1 — он в центре экрана.
    const target = reduced
      ? 1
      : clamp(
          (window.innerHeight - box.top) /
            ((window.innerHeight + box.height) / 2),
        );
    progress += (target - progress) * 0.08;

    for (const part of parts) {
      const local = ease(clamp((progress - part.delay * 0.6) / 0.55));
      const away = 1 - local;
      part.object.position.copy(part.home).addScaledVector(part.offset, away);
      part.object.rotation.y = away * part.spin;
    }

    // Сначала виден только латунный контур, затем проступает лак.
    const opacity = clamp((progress - 0.15) / 0.6);
    for (const material of solids) {
      material.transparent = opacity < 1;
      material.opacity = opacity;
    }
    outline.opacity = 1 - opacity * 0.45;

    for (const item of keys) {
      const since = performance.now() - item.pressedAt;
      if (since < 220) {
        item.mesh.position.y -= Math.sin((since / 220) * Math.PI) * 0.05;
      }
    }

    const sway = reduced ? 0 : Math.sin(time / 3500) * 0.06;
    turn += (tilt * 0.18 - turn) * 0.05;
    piano.rotation.y = 0.75 - progress * 0.35 + sway + turn;
    renderer.render(scene, camera);
  }

  // Пока рояль за пределами экрана, ничего не рисуем.
  const visibility = new IntersectionObserver(([entry]) => {
    renderer.setAnimationLoop(entry.isIntersecting ? frame : null);
  });
  visibility.observe(container);

  return () => {
    renderer.setAnimationLoop(null);
    visibility.disconnect();
    resize.disconnect();
    renderer.domElement.removeEventListener("pointerdown", handleDown);
    renderer.domElement.removeEventListener("pointermove", handleMove);
    scene.traverse((object) => {
      if (
        object instanceof THREE.Mesh ||
        object instanceof THREE.LineSegments
      ) {
        object.geometry.dispose();
      }
    });
    [...solids, outline].forEach((material) => material.dispose());
    renderer.dispose();
    renderer.domElement.remove();
    void audio?.close();
  };
}
