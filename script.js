/* ==========================================================================
   1. CORE UI LOGIC (Theme Toggle, Menu Toggle, Modals)
   ========================================================================== */
function darkTheme() {
  var element = document.body;
  element.classList.toggle("dark-mode");
}

const menuToggle = document.getElementById("menu-toggle");
const navList = document.getElementById("nav-list");

if (menuToggle && navList) {
  menuToggle.addEventListener("click", () => {
    navList.classList.toggle("active");
  });
}

const modal = document.getElementById("projectModal");
const openBtn = document.getElementById("openModal");
const closeBtn = document.querySelector(".close-btn");

if (openBtn) {
  openBtn.addEventListener("click", () => {
    modal.style.display = "flex";
  });
}
if (closeBtn) {
  closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
  });
}

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});

/* ==========================================================================
   2. THREE.JS ENGINE - NEURAL NET MATRIX CONSTELLATION (Khali Center Space Fix)
   ========================================================================== */
function initThreeBackground() {
  const container = document.getElementById("three-container");
  if (!container) return;
  container.innerHTML = "";

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    55,
    window.innerWidth / window.innerHeight,
    0.1,
    1000,
  );
  camera.position.set(0, 0, 400);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);

  const visualStructure = new THREE.Group();
  scene.add(visualStructure);

  const particleCount = 1200;
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);
  const particleMeta = [];

  const baseColor = new THREE.Color(0x00f0ff);
  const accentColor = new THREE.Color(0x8b5cf6);

  const shapeComputer = [];
  const shapeKeyboard = [];
  const shapeMobile = [];
  const shapeStaticRobot = [];

  // MONITOR Math
  for (let x = -35; x <= 35; x += 5) {
    for (let y = -20; y <= 25; y += 5) {
      shapeComputer.push(new THREE.Vector3(x, y, 0));
    }
  }
  for (let y = -35; y < -20; y += 4)
    shapeComputer.push(new THREE.Vector3(0, y, -5));
  for (let x = -15; x <= 15; x += 4)
    shapeComputer.push(new THREE.Vector3(x, -35, 5));

  // KEYBOARD Math
  for (let x = -54; x <= 54; x += 4) {
    shapeKeyboard.push(new THREE.Vector3(x, -10, 24));
    shapeKeyboard.push(new THREE.Vector3(x, -10, -24));
  }
  for (let z = -24; z <= 24; z += 4) {
    shapeKeyboard.push(new THREE.Vector3(-54, -10, z));
    shapeKeyboard.push(new THREE.Vector3(54, -10, z));
  }
  for (let x = -48; x <= 48; x += 6) {
    for (let z = -18; z <= 18; z += 6) {
      const keyHeight = Math.sin(x) * 1.2;
      shapeKeyboard.push(new THREE.Vector3(x, -10 + keyHeight, z));
    }
  }

  // SMARTPHONE Math
  for (let x = -18; x <= 18; x += 3) {
    for (let y = -30; y <= 30; y += 3) {
      if (
        Math.abs(x) === 18 ||
        Math.abs(y) === 30 ||
        (y > -25 && y < 25 && x % 6 === 0)
      ) {
        shapeMobile.push(new THREE.Vector3(x, y, 0));
      }
    }
  }
  for (let x = -6; x <= 6; x += 2)
    shapeMobile.push(new THREE.Vector3(x, 27, 1));
  for (let angle = 0; angle < Math.PI * 2; angle += 0.5) {
    shapeMobile.push(new THREE.Vector3(Math.cos(angle) * 4, -24, 1));
  }

  // ROBOT HEAD Math
  for (let x = -24; x <= 24; x += 4) {
    for (let y = -20; y <= 24; y += 4) {
      shapeStaticRobot.push(new THREE.Vector3(x, y, 0));
    }
  }
  for (let angle = 0; angle < Math.PI * 2; angle += 0.3) {
    shapeStaticRobot.push(new THREE.Vector3(-10 + Math.cos(angle) * 5, 6, 4));
    shapeStaticRobot.push(new THREE.Vector3(10 + Math.cos(angle) * 5, 6, 4));
  }
  for (let x = -12; x <= 12; x += 4) {
    shapeStaticRobot.push(new THREE.Vector3(x, -10, 3));
    shapeStaticRobot.push(new THREE.Vector3(x, -14, 3));
  }
  for (let y = -4; y <= 4; y += 2) {
    shapeStaticRobot.push(new THREE.Vector3(-27, y, 0));
    shapeStaticRobot.push(new THREE.Vector3(27, y, 0));
  }
  for (let y = 24; y <= 40; y += 4)
    shapeStaticRobot.push(new THREE.Vector3(0, y, 0));
  shapeStaticRobot.push(new THREE.Vector3(0, 44, 0));

  // --- INITIALIZE PARTICLES ---
  for (let i = 0; i < particleCount; i++) {
    const angle = Math.random() * Math.PI * 2;
    const radius = 140 + Math.random() * 260;
    const freeX = Math.cos(angle) * radius;
    const freeY = Math.sin(angle) * radius;
    const freeZ = (Math.random() - 0.5) * 600;

    positions[i * 3] = freeX;
    positions[i * 3 + 1] = freeY;
    positions[i * 3 + 2] = freeZ;

    let tgtX = 0,
      tgtY = 0,
      tgtZ = 0;
    let componentType = 0;

    if (i < 300) {
      const pt = shapeComputer[i % shapeComputer.length];
      tgtX = pt.x;
      tgtY = pt.y;
      tgtZ = pt.z;
      componentType = 0;
    } else if (i < 600) {
      const pt = shapeMobile[i % shapeMobile.length];
      tgtX = pt.x;
      tgtY = pt.y;
      tgtZ = pt.z;
      componentType = 1;
    } else if (i < 900) {
      const pt = shapeKeyboard[i % shapeKeyboard.length];
      tgtX = pt.x;
      tgtY = pt.y;
      tgtZ = pt.z;
      componentType = 2;
    } else {
      const pt = shapeStaticRobot[i % shapeStaticRobot.length];
      tgtX = pt.x;
      tgtY = pt.y;
      tgtZ = pt.z;
      componentType = 3;
    }

    particleMeta.push({
      freeX: freeX,
      freeY: freeY,
      freeZ: freeZ,
      angle: angle,
      radius: radius,
      speed: 0.01 + Math.random() * 0.02,
      compX: tgtX,
      compY: tgtY,
      compZ: tgtZ,
      type: componentType,
      morphProgress: 0,
    });

    const mixedColor = baseColor.clone().lerp(accentColor, Math.random());
    colors[i * 3] = mixedColor.r;
    colors[i * 3 + 1] = mixedColor.g;
    colors[i * 3 + 2] = mixedColor.b;
  }

  const pointsGeometry = new THREE.BufferGeometry();
  pointsGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(positions, 3),
  );
  pointsGeometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

  const pointsMaterial = new THREE.PointsMaterial({
    size: 4.5,
    vertexColors: true,
    transparent: true,
    opacity: 0.95,
    blending: THREE.AdditiveBlending,
  });

  const pointsMesh = new THREE.Points(pointsGeometry, pointsMaterial);
  visualStructure.add(pointsMesh);

  // --- NEW: Dynamic Neural Web Constellation Line Setup (Fixes Empty Center) ---
  const lineGeometry = new THREE.BufferGeometry();
  // Max connection pairs allowed per render pass to protect device frames
  const maxConnections = 180;
  const linePositions = new Float32Array(maxConnections * 2 * 3);
  const lineColors = new Float32Array(maxConnections * 2 * 3);

  lineGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(linePositions, 3),
  );
  lineGeometry.setAttribute("color", new THREE.BufferAttribute(lineColors, 3));

  const lineMaterial = new THREE.LineBasicMaterial({
    transparent: true,
    opacity: 0.25,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  const lineMesh = new THREE.LineSegments(lineGeometry, lineMaterial);
  visualStructure.add(lineMesh);

  // --- RUNTIME INTERACTION SETUP ---
  const mouse = { x: 0, y: 0, targetX: 0, targetY: 0, isHovering: false };
  let scrollY = 0;
  let targetScrollY = 0;

  const activeZones = {
    computer: false,
    mobile: false,
    keyboard: false,
    cpu: false,
  };
  const isDesktop = window.matchMedia("(min-width: 971px)");

  window.addEventListener("mousemove", (e) => {
    mouse.targetX = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    mouse.isHovering = true;

    if (isDesktop.matches) {
      if (mouse.targetX >= 0) {
        activeZones.computer = mouse.targetY > 0;
        activeZones.mobile = mouse.targetY <= 0;
        activeZones.keyboard = false;
        activeZones.cpu = false;
      } else {
        activeZones.keyboard = mouse.targetY > 0;
        activeZones.cpu = mouse.targetY <= 0;
        activeZones.computer = false;
        activeZones.mobile = false;
      }
    } else {
      activeZones.computer = mouse.targetX < 0 && mouse.targetY > 0;
      activeZones.mobile = mouse.targetX < 0 && mouse.targetY <= 0;
      activeZones.keyboard = mouse.targetX >= 0 && mouse.targetY > 0;
      activeZones.cpu = mouse.targetX >= 0 && mouse.targetY <= 0;
    }
  });

  window.addEventListener("mouseleave", () => {
    mouse.isHovering = false;
    activeZones.computer =
      activeZones.mobile =
      activeZones.keyboard =
      activeZones.cpu =
        false;
  });

  window.addEventListener("scroll", () => {
    targetScrollY = window.scrollY;
  });

  const clock = new THREE.Clock();

  function renderFrame() {
    requestAnimationFrame(renderFrame);

    const elapsedTime = clock.getElapsedTime();
    const posArr = pointsGeometry.attributes.position.array;

    mouse.x += (mouse.targetX - mouse.x) * 0.08;
    mouse.y += (mouse.targetY - mouse.y) * 0.08;
    scrollY += (targetScrollY - scrollY) * 0.1;

    const centerX = isDesktop.matches ? 140 + mouse.x * 15 : 0 + mouse.x * 10;
    const centerY = isDesktop.matches ? 0 + mouse.y * 12 : -10 + mouse.y * 8;

    for (let i = 0; i < particleCount; i++) {
      const data = particleMeta[i];
      let isZoneActive = false;
      let quadrantCenterX = centerX;
      let quadrantCenterY = centerY;

      if (isDesktop.matches) {
        if (data.type === 0) {
          isZoneActive = activeZones.computer;
          quadrantCenterX = centerX;
          quadrantCenterY = centerY + 30;
        } else if (data.type === 1) {
          isZoneActive = activeZones.mobile;
          quadrantCenterX = centerX;
          quadrantCenterY = centerY - 30;
        } else if (data.type === 2) {
          isZoneActive = activeZones.keyboard;
          quadrantCenterX = centerX - 280;
          quadrantCenterY = centerY + 30;
        } else {
          isZoneActive = activeZones.cpu;
          quadrantCenterX = centerX - 280;
          quadrantCenterY = centerY - 30;
        }
      } else {
        quadrantCenterX = isDesktop.matches ? 120 : 0;
        if (data.type === 0) isZoneActive = activeZones.computer;
        else if (data.type === 1) isZoneActive = activeZones.mobile;
        else if (data.type === 2) isZoneActive = activeZones.keyboard;
        else isZoneActive = activeZones.cpu;
      }

      if (mouse.isHovering && isZoneActive) {
        data.morphProgress += (1 - data.morphProgress) * 0.09;
      } else {
        data.morphProgress += (0 - data.morphProgress) * 0.06;
      }

      const waveFactor = Math.sin(elapsedTime * 1.5 + data.freeZ * 0.01) * 12;
      const backgroundX =
        Math.cos(data.angle + elapsedTime * data.speed) *
        (data.radius + waveFactor);
      const backgroundY =
        Math.sin(data.angle + elapsedTime * data.speed) *
        (data.radius + waveFactor);
      const backgroundZ = data.freeZ;

      let shapeX = quadrantCenterX + data.compX;
      let shapeY = quadrantCenterY + data.compY;
      let shapeZ = data.compZ;

      if (data.type === 2) {
        const cosX = Math.cos(-0.5);
        const sinX = Math.sin(-0.5);
        shapeY = quadrantCenterY + (data.compY * cosX - data.compZ * sinX);
        shapeZ = data.compY * sinX + data.compZ * cosX + mouse.y * 10;
      } else {
        const cosY = Math.cos(0.25);
        const sinY = Math.sin(0.25);
        shapeX = quadrantCenterX + (data.compX * cosY - data.compZ * sinY);
        shapeZ = data.compX * sinY + data.compZ * cosY + mouse.x * 10;
      }

      posArr[i * 3] = THREE.MathUtils.lerp(
        backgroundX,
        shapeX,
        data.morphProgress,
      );
      posArr[i * 3 + 1] = THREE.MathUtils.lerp(
        backgroundY,
        shapeY,
        data.morphProgress,
      );
      posArr[i * 3 + 2] = THREE.MathUtils.lerp(
        backgroundZ,
        shapeZ,
        data.morphProgress,
      );
    }
    pointsGeometry.attributes.position.needsUpdate = true;

    // --- NEW ENGINE ROUTINE: Dynamic Inter-node Grid Tracking Engine ---
    let lineIdx = 0;
    const linePosArr = lineGeometry.attributes.position.array;
    const lineColArr = lineGeometry.attributes.color.array;

    // Proximity lookup matrix to build constellation tracks across the screen center
    for (let i = 0; i < particleCount && lineIdx < maxConnections; i += 7) {
      for (
        let j = i + 1;
        j < particleCount && lineIdx < maxConnections;
        j += 13
      ) {
        const dx = posArr[i * 3] - posArr[j * 3];
        const dy = posArr[i * 3 + 1] - posArr[j * 3 + 1];
        const dz = posArr[i * 3 + 2] - posArr[j * 3 + 2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

        // Connect nodes if they pass within center space spatial parameters
        if (dist < 65) {
          const pA = lineIdx * 2 * 3;
          const pB = (lineIdx * 2 + 1) * 3;

          linePosArr[pA] = posArr[i * 3];
          linePosArr[pA + 1] = posArr[i * 3 + 1];
          linePosArr[pA + 2] = posArr[i * 3 + 2];

          linePosArr[pB] = posArr[j * 3];
          linePosArr[pB + 1] = posArr[j * 3 + 1];
          linePosArr[pB + 2] = posArr[j * 3 + 2];

          // Connection links fade out based on proximity values
          const alphaFade = (1.0 - dist / 65) * 0.35;

          lineColArr[pA] = baseColor.r * alphaFade;
          lineColArr[pA + 1] = baseColor.g * alphaFade;
          lineColArr[pA + 2] = baseColor.b * alphaFade;

          lineColArr[pB] = accentColor.r * alphaFade;
          lineColArr[pB + 1] = accentColor.g * alphaFade;
          lineColArr[pB + 2] = accentColor.b * alphaFade;

          lineIdx++;
        }
      }
    }
    // Set line pool index limits to restrict render calls on missing segments
    lineGeometry.setDrawRange(0, lineIdx * 2);
    lineGeometry.attributes.position.needsUpdate = true;
    lineGeometry.attributes.color.needsUpdate = true;

    visualStructure.rotation.y = elapsedTime * 0.01 + mouse.x * 0.02;
    visualStructure.rotation.x = mouse.y * 0.02;

    camera.position.y = -scrollY * 0.4;
    camera.lookAt(0, -scrollY * 0.4, 0);

    renderer.render(scene, camera);
  }

  renderFrame();

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}

/* ==========================================================================
   3. HIGH-END CUSTOMIZED 2D CANVAS EFFECTS PER FEATURE CARD
   ========================================================================== */
const activeCardRuntimes = {};
const cardColorMap = {
  0: "rgba(119, 88, 221, 0.5)",
  1: "rgba(20, 20, 192, 0.5)",
  2: "rgba(0, 128, 0, 0.5)",
  3: "rgba(255, 69, 0, 0.5)",
};

function startCardAnimation(cardIndex) {
  const canvas = document.getElementById(`canvas-card-${cardIndex}`);
  if (!canvas) return;

  if (activeCardRuntimes[cardIndex])
    cancelAnimationFrame(activeCardRuntimes[cardIndex]);

  const ctx = canvas.getContext("2d");
  const cardRect = canvas.parentElement.getBoundingClientRect();

  canvas.width = cardRect.width * window.devicePixelRatio;
  canvas.height = cardRect.height * window.devicePixelRatio;
  ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

  const streamColor = cardColorMap[cardIndex] || "rgba(119, 88, 221, 0.5)";
  let stepTracker = 0;

  function drawEngineFrame() {
    ctx.clearRect(0, 0, cardRect.width, cardRect.height);
    stepTracker += 0.015;

    ctx.save();
    ctx.lineWidth = 1.8;

    if (cardIndex === 0) {
      let scanX =
        ((cardRect.width * (stepTracker * 0.8)) % (cardRect.width + 100)) - 50;
      let gradient = ctx.createLinearGradient(scanX - 50, 0, scanX + 50, 0);
      gradient.addColorStop(0, "rgba(255,255,255,0)");
      gradient.addColorStop(0.5, streamColor);
      gradient.addColorStop(1, "rgba(255,255,255,0)");

      ctx.strokeStyle = gradient;
      ctx.beginPath();
      for (let x = 0; x < cardRect.width; x += 3) {
        let yBase = cardRect.height / 2;
        if (Math.abs(x - scanX) < 50) {
          yBase += (Math.random() - 0.5) * 26 * (1 - Math.abs(x - scanX) / 50);
        }
        if (x === 0) ctx.moveTo(x, yBase);
        else ctx.lineTo(x, yBase);
      }
      ctx.stroke();
    } else if (cardIndex === 1) {
      ctx.strokeStyle = streamColor;
      ctx.beginPath();
      for (let x = 0; x < cardRect.width; x += 2) {
        let y = cardRect.height / 2 + Math.sin(x * 0.04 + stepTracker * 4) * 12;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      ctx.save();
      ctx.strokeStyle = "rgba(20, 20, 192, 0.18)";
      ctx.beginPath();
      for (let x = 0; x < cardRect.width; x += 2) {
        let y = cardRect.height / 2 + Math.cos(x * 0.04 - stepTracker * 3) * 12;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();
    } else if (cardIndex === 2) {
      let scanLineX = (cardRect.width * (stepTracker * 0.6)) % cardRect.width;
      ctx.strokeStyle = streamColor;
      ctx.beginPath();

      for (let x = 0; x < cardRect.width; x += 2) {
        let y = cardRect.height / 2;
        let delta = Math.abs(x - scanLineX);
        if (delta < 25) {
          y += Math.sin(x * 0.3) * 18 * Math.exp(-delta * 0.1);
        }
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    } else if (cardIndex === 3) {
      ctx.strokeStyle = streamColor;
      let maxRadius = Math.max(cardRect.width, cardRect.height) * 0.6;
      let radiusLoop = (stepTracker * 45) % maxRadius;

      ctx.beginPath();
      ctx.arc(45, cardRect.height / 2, radiusLoop, 0, Math.PI * 2);
      ctx.globalAlpha = Math.max(0, 1 - radiusLoop / maxRadius);
      ctx.stroke();

      if (radiusLoop > maxRadius * 0.4) {
        ctx.beginPath();
        ctx.arc(
          45,
          cardRect.height / 2,
          radiusLoop - maxRadius * 0.4,
          0,
          Math.PI * 2,
        );
        ctx.globalAlpha = Math.max(
          0,
          1 - (radiusLoop - maxRadius * 0.4) / maxRadius,
        );
        ctx.stroke();
      }
    }

    ctx.restore();
    activeCardRuntimes[cardIndex] = requestAnimationFrame(drawEngineFrame);
  }

  drawEngineFrame();
}

function stopCardAnimation(cardIndex) {
  if (activeCardRuntimes[cardIndex]) {
    cancelAnimationFrame(activeCardRuntimes[cardIndex]);
    delete activeCardRuntimes[cardIndex];
  }

  const canvas = document.getElementById(`canvas-card-${cardIndex}`);
  if (canvas) {
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}

/* ==========================================================================
   4. ABOUT CARDS - DYNAMIC GRID BOUNDED MACRO ROW EXPANSION ENGINE
   ========================================================================== */
const aboutCardRuntimes = {};

function startAboutAnimation(cardIndex, iconEmoji) {
  const canvas = document.getElementById(`canvas-about-${cardIndex}`);
  if (!canvas) return;

  if (aboutCardRuntimes[cardIndex])
    cancelAnimationFrame(aboutCardRuntimes[cardIndex]);

  const ctx = canvas.getContext("2d");
  let canvasBounds = canvas.parentElement.getBoundingClientRect();

  canvas.width = canvasBounds.width * window.devicePixelRatio;
  canvas.height = canvasBounds.height * window.devicePixelRatio;
  ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

  const flightObject = { timer: 0, spin: 0 };

  function animateFlightLoop() {
    canvasBounds = canvas.parentElement.getBoundingClientRect();

    if (
      canvas.width !== canvasBounds.width * window.devicePixelRatio ||
      canvas.height !== canvasBounds.height * window.devicePixelRatio
    ) {
      canvas.width = canvasBounds.width * window.devicePixelRatio;
      canvas.height = canvasBounds.height * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    }

    ctx.clearRect(0, 0, canvasBounds.width, canvasBounds.height);
    flightObject.timer += 0.03;

    const x =
      canvasBounds.width / 2 +
      Math.sin(flightObject.timer) * (canvasBounds.width * 0.42);
    const y =
      canvasBounds.height / 2 +
      Math.cos(flightObject.timer * 1.3) * (canvasBounds.height * 0.32);
    flightObject.spin = Math.sin(flightObject.timer * 0.8) * 0.25;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(flightObject.spin);

    ctx.font = "42px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    ctx.shadowBlur = 20;
    ctx.shadowColor = "rgba(119, 88, 221, 0.5)";

    ctx.fillText(iconEmoji, 0, 0);
    ctx.restore();

    aboutCardRuntimes[cardIndex] = requestAnimationFrame(animateFlightLoop);
  }

  animateFlightLoop();
}

function stopAboutAnimation(cardIndex) {
  if (aboutCardRuntimes[cardIndex]) {
    cancelAnimationFrame(aboutCardRuntimes[cardIndex]);
    delete aboutCardRuntimes[cardIndex];
  }

  const canvas = document.getElementById(`canvas-about-${cardIndex}`);
  if (canvas) {
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}

document.addEventListener("DOMContentLoaded", initThreeBackground);
