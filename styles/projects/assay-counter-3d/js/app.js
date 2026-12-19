// The Assay Counter 3D — Main application
// Scene setup, camera, controls, station navigation, scorecard panel
(function () {
  'use strict';

  const { APPLICATIONS, METRICS, STATIONS, scoreBand, overallScore, stageFor, verdict } = window.AssayData;

  // --- State ---
  let currentApp = 0;
  let currentStation = null;
  let isDark = false;

  // --- Theme ---
  const themeBtn = document.getElementById('btn-theme');
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    themeBtn.textContent = isDark ? 'Light' : 'Dark';
  }
  themeBtn.onclick = () => { isDark = !isDark; applyTheme(); updateScene(); };
  if (matchMedia('(prefers-color-scheme:dark)').matches) { isDark = true; }
  applyTheme();

  // --- Application picker ---
  const picker = document.getElementById('app-pick');
  APPLICATIONS.forEach((a, i) => {
    const opt = document.createElement('option');
    opt.value = i; opt.textContent = a.business;
    picker.appendChild(opt);
  });
  picker.onchange = () => { currentApp = +picker.value; updateAll(); };

  // --- Station strip ---
  const strip = document.getElementById('strip');
  function buildStrip() {
    strip.innerHTML = '';
    STATIONS.forEach((s) => {
      const btn = document.createElement('button');
      btn.className = 'chip';
      btn.setAttribute('data-hue', s.hue);
      btn.innerHTML = `<i></i><b>${s.id}</b><span>${s.name}</span>`;
      btn.onclick = () => selectStation(s.id);
      strip.appendChild(btn);
    });
  }
  buildStrip();

  function highlightStrip(id) {
    strip.querySelectorAll('.chip').forEach((c, i) => {
      c.classList.toggle('on', STATIONS[i].id === id);
    });
  }

  // --- Panel rendering ---
  const panel = document.getElementById('panel');

  function ringSvg(pct, color, size = 40) {
    const r = size * 0.42, c = 2 * Math.PI * r, d = c * (1 - pct);
    return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">
      <circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="var(--rule)" stroke-width="3"/>
      <circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${color}" stroke-width="3"
        stroke-dasharray="${c}" stroke-dashoffset="${d}" stroke-linecap="round"
        transform="rotate(-90 ${size/2} ${size/2})"/>
    </svg>`;
  }

  const COLOR_MAP = { good: 'var(--h-score)', ok: 'var(--h-verify)', warn: 'var(--h-review)', bad: 'var(--h-gate)' };

  function renderGauge(key, row) {
    const m = METRICS[key]; if (!m) return '';
    const val = +row[key], s = scoreBand(key, val);
    return `<div class="gauge">
      <div class="gauge-ring">${ringSvg(s.pct, COLOR_MAP[s.color])}
        <div class="val c-${s.color}">${val}</div>
      </div>
      <div>
        <div class="gauge-label">${m.label}</div>
        <div class="gauge-value">${val}${m.unit}</div>
        <div class="gauge-band c-${s.color}">${s.band}</div>
      </div>
    </div>`;
  }

  function gateStatus(stationId, row) {
    const stage = stageFor(row);
    if (stationId < stage) return '<span class="gate-status gate-passed">Passed</span>';
    if (stationId === stage) return '<span class="gate-status gate-active">Active</span>';
    return '<span class="gate-status gate-pending">Pending</span>';
  }

  function renderPanel(stationId) {
    const s = STATIONS.find(st => st.id === stationId);
    if (!s) return;
    const row = APPLICATIONS[currentApp];
    const score = overallScore(row);

    let gaugesHtml = '';
    if (s.metrics.length > 0) {
      const metricGauges = s.metrics.map(key => {
        if (key === 'qualificationScore') {
          const sc = scoreBand('qualificationScore', score) || { pct: score/100, color: score >= 80 ? 'good' : score >= 60 ? 'ok' : score >= 40 ? 'warn' : 'bad', band: verdict(score) };
          return `<div class="gauge">
            <div class="gauge-ring">${ringSvg(score/100, COLOR_MAP[sc.color || 'ok'])}
              <div class="val c-${sc.color || 'ok'}">${score}</div>
            </div>
            <div>
              <div class="gauge-label">Qualification Score</div>
              <div class="gauge-value">${score}/100</div>
              <div class="gauge-band c-${sc.color || 'ok'}">${verdict(score)}</div>
            </div>
          </div>`;
        }
        return renderGauge(key, row);
      }).join('');
      gaugesHtml = `<div class="panel-sub">Metrics at this station</div><div class="gauge-row">${metricGauges}</div>`;
    }

    panel.innerHTML = `
      <div data-hue="${s.hue}" data-station="${s.id}">
        <div class="panel-kicker"><span class="dot"></span>Station ${s.id} of 10</div>
        <h2 class="panel-name">${s.name}</h2>
        <div class="panel-metaphor">${s.metaphor} · ${s.style}</div>
        <p class="panel-desc">${s.desc}</p>
        <div>${gateStatus(s.id, row)}</div>
        ${gaugesHtml}
        <div class="panel-nav">
          <button ${s.id <= 1 ? 'disabled' : ''} onclick="window._selectStation(${s.id - 1})">&#8592; Prev</button>
          <button ${s.id >= 10 ? 'disabled' : ''} onclick="window._selectStation(${s.id + 1})">Next &#8594;</button>
        </div>
      </div>`;
  }

  function selectStation(id) {
    currentStation = id;
    highlightStrip(id);
    renderPanel(id);
    focusCamera(id);
  }
  window._selectStation = selectStation;

  function updateAll() {
    if (currentStation) renderPanel(currentStation);
    updateScene();
  }

  // --- Three.js scene ---
  const stage = document.getElementById('stage');
  let scene, camera, renderer, controls;
  const stationGroups = [];
  const SPACING = 14;
  const HALL_LENGTH = STATIONS.length * SPACING;

  function initScene() {
    scene = new THREE.Scene();

    // Camera
    camera = new THREE.PerspectiveCamera(50, stage.clientWidth / stage.clientHeight, 0.1, 500);
    camera.position.set(0, 18, 50);
    camera.lookAt(0, 4, 0);

    // Renderer
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setSize(stage.clientWidth, stage.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    stage.appendChild(renderer.domElement);

    // Lights
    const ambient = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambient);
    const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
    dirLight.position.set(20, 30, 20);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.set(2048, 2048);
    dirLight.shadow.camera.left = -60; dirLight.shadow.camera.right = 60;
    dirLight.shadow.camera.top = 60; dirLight.shadow.camera.bottom = -60;
    scene.add(dirLight);

    // Floor
    const floorGeo = new THREE.PlaneGeometry(HALL_LENGTH + 20, 30);
    const floorMat = new THREE.MeshStandardMaterial({ color: 0xd4d0c8, roughness: 0.9 });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    // Build stations
    buildStations();

    // Simple orbit with mouse
    let isDragging = false, prevX = 0, prevY = 0;
    let orbitAngle = 0, orbitPitch = 0.3;
    let targetPos = new THREE.Vector3(0, 10, 40);
    let targetLook = new THREE.Vector3(0, 4, 0);

    stage.addEventListener('pointerdown', (e) => { isDragging = true; prevX = e.clientX; prevY = e.clientY; });
    window.addEventListener('pointerup', () => { isDragging = false; });
    window.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      orbitAngle += (e.clientX - prevX) * 0.005;
      orbitPitch = Math.max(-0.3, Math.min(1.2, orbitPitch + (e.clientY - prevY) * 0.005));
      prevX = e.clientX; prevY = e.clientY;
      updateCameraFromOrbit();
    });
    stage.addEventListener('wheel', (e) => {
      e.preventDefault();
      const dist = targetPos.distanceTo(targetLook);
      const newDist = Math.max(10, Math.min(80, dist + e.deltaY * 0.05));
      const dir = targetPos.clone().sub(targetLook).normalize();
      targetPos.copy(targetLook).add(dir.multiplyScalar(newDist));
      updateCameraFromOrbit();
    }, { passive: false });

    function updateCameraFromOrbit() {
      const dist = targetPos.distanceTo(targetLook);
      targetPos.set(
        targetLook.x + Math.sin(orbitAngle) * Math.cos(orbitPitch) * dist,
        targetLook.y + Math.sin(orbitPitch) * dist,
        targetLook.z + Math.cos(orbitAngle) * Math.cos(orbitPitch) * dist
      );
    }

    // Click detection
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    stage.addEventListener('click', (e) => {
      if (isDragging) return;
      mouse.x = (e.clientX / stage.clientWidth) * 2 - 1;
      mouse.y = -(e.clientY / stage.clientHeight) * 2 + 1;
      raycaster.setFromCamera(mouse, camera);
      for (let i = 0; i < stationGroups.length; i++) {
        const hits = raycaster.intersectObjects(stationGroups[i].children, true);
        if (hits.length > 0) { selectStation(i + 1); return; }
      }
    });

    // Keyboard
    window.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' && currentStation && currentStation < 10) selectStation(currentStation + 1);
      else if (e.key === 'ArrowLeft' && currentStation && currentStation > 1) selectStation(currentStation - 1);
      else if (e.key === 'Escape') { currentStation = null; highlightStrip(null); resetCamera(); showWelcome(); }
    });

    // Animate
    function animate() {
      requestAnimationFrame(animate);
      camera.position.lerp(targetPos, 0.05);
      camera.lookAt(targetLook);
      renderer.render(scene, camera);
    }
    animate();

    function resetCamera() {
      orbitAngle = 0; orbitPitch = 0.3;
      targetPos.set(0, 18, 50);
      targetLook.set(0, 4, 0);
    }

    window.addEventListener('resize', () => {
      camera.aspect = stage.clientWidth / stage.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(stage.clientWidth, stage.clientHeight);
    });

    window._focusCamera = function(id) {
      const x = (id - 1) * SPACING - (HALL_LENGTH - SPACING) / 2;
      targetLook.set(x, 3, 0);
      targetPos.set(x + 6, 10, 18);
      orbitAngle = 0.3; orbitPitch = 0.4;
    };
  }

  function focusCamera(id) { if (window._focusCamera) window._focusCamera(id); }

  function showWelcome() {
    panel.innerHTML = `<div class="panel-welcome">
      <h2>Welcome</h2>
      <p>Click a station below or press <b>Tour</b> to walk through the qualification engine.</p>
      <p style="color:var(--muted);font-size:13px">Arrow keys move between stations. Escape returns here.</p>
    </div>`;
  }

  // --- Station geometry ---
  // Each station is a group of Three.js meshes colored by its metaphor palette

  const PALETTES = {
    1:  { base: 0x3a2a1a, accent: 0xb8944a, surface: 0xf0e4c8 },  // Library
    2:  { base: 0x8a8a7a, accent: 0xa03020, surface: 0xd4c8a8 },  // Fortress
    3:  { base: 0xeeeee8, accent: 0x40a060, surface: 0x4a8aaa },  // Medical
    4:  { base: 0x2a1a0a, accent: 0xb8944a, surface: 0x1a1a18 },  // Assay
    5:  { base: 0x6a7078, accent: 0xc8a830, surface: 0xe8e4e0 },  // Vault
    6:  { base: 0x0a1628, accent: 0x3080b0, surface: 0x7ab8f0 },  // Canal
    7:  { base: 0x1a3a2a, accent: 0xe8c830, surface: 0xf0ede4 },  // Classroom
    8:  { base: 0xb89a6a, accent: 0xc08050, surface: 0xf5ede0 },  // Kitchen
    9:  { base: 0xc4714a, accent: 0x7a9e6e, surface: 0x4a3828 },  // Greenhouse
    10: { base: 0xe8dcc8, accent: 0xd4a840, surface: 0x8a6a40 },  // Market
  };

  function makeMat(color, opts = {}) {
    return new THREE.MeshStandardMaterial({ color, roughness: opts.roughness || 0.7, metalness: opts.metalness || 0.1, ...opts });
  }

  function buildStations() {
    STATIONS.forEach((s) => {
      const group = new THREE.Group();
      const x = (s.id - 1) * SPACING - (HALL_LENGTH - SPACING) / 2;
      group.position.set(x, 0, 0);
      const pal = PALETTES[s.id];

      // Base platform
      const platGeo = new THREE.BoxGeometry(10, 0.4, 8);
      const platMat = makeMat(pal.base);
      const plat = new THREE.Mesh(platGeo, platMat);
      plat.position.y = 0.2; plat.castShadow = true; plat.receiveShadow = true;
      group.add(plat);

      // Station-specific objects
      buildStationObjects(group, s.id, pal);

      // Label post
      const postGeo = new THREE.CylinderGeometry(0.08, 0.08, 6, 8);
      const postMat = makeMat(0x888888, { metalness: 0.3 });
      const post = new THREE.Mesh(postGeo, postMat);
      post.position.set(-4, 3.4, 3.5);
      group.add(post);

      // Number plate
      const numGeo = new THREE.BoxGeometry(1.4, 0.8, 0.1);
      const numMat = makeMat(pal.accent, { metalness: 0.4 });
      const num = new THREE.Mesh(numGeo, numMat);
      num.position.set(-4, 6.2, 3.5);
      group.add(num);

      scene.add(group);
      stationGroups.push(group);
    });
  }

  function buildStationObjects(group, id, pal) {
    const row = APPLICATIONS[currentApp];
    const baseMat = makeMat(pal.base);
    const accMat = makeMat(pal.accent, { metalness: 0.3 });
    const surfMat = makeMat(pal.surface);

    switch (id) {
      case 1: { // Library — card catalog, bookshelves
        // Bookshelf back wall
        const shelf = new THREE.Mesh(new THREE.BoxGeometry(8, 5, 0.3), baseMat);
        shelf.position.set(0, 2.9, -3.5); shelf.castShadow = true;
        group.add(shelf);
        // Shelf planks
        for (let i = 0; i < 4; i++) {
          const plank = new THREE.Mesh(new THREE.BoxGeometry(7.6, 0.15, 1.2), surfMat);
          plank.position.set(0, 0.8 + i * 1.3, -3); plank.castShadow = true;
          group.add(plank);
          // Books on shelf
          for (let j = 0; j < 6; j++) {
            const h = 0.6 + Math.random() * 0.5;
            const book = new THREE.Mesh(new THREE.BoxGeometry(0.4, h, 0.9), makeMat(
              [0x8a2020, 0x2a4a6a, 0x4a6a2a, 0x6a4a2a, 0x2a2a5a, 0x5a2a4a][j]
            ));
            book.position.set(-3 + j * 1.2, 0.8 + i * 1.3 + h / 2 + 0.1, -2.9);
            book.castShadow = true;
            group.add(book);
          }
        }
        // Card catalog (small chest of drawers)
        const cab = new THREE.Mesh(new THREE.BoxGeometry(2.4, 2, 1.4), accMat);
        cab.position.set(2.5, 1.4, 1.5); cab.castShadow = true;
        group.add(cab);
        for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) {
          const drawer = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.4, 0.1), surfMat);
          drawer.position.set(2.1 + c * 1.1, 0.7 + r * 0.6, 2.2);
          group.add(drawer);
        }
        break;
      }
      case 2: { // Fortress — gate, walls
        // Wall segments
        const wallL = new THREE.Mesh(new THREE.BoxGeometry(3, 5, 1.2), baseMat);
        wallL.position.set(-2.5, 2.9, -2); wallL.castShadow = true;
        group.add(wallL);
        const wallR = new THREE.Mesh(new THREE.BoxGeometry(3, 5, 1.2), baseMat);
        wallR.position.set(2.5, 2.9, -2); wallR.castShadow = true;
        group.add(wallR);
        // Portcullis
        for (let i = 0; i < 5; i++) {
          const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 4.5, 6), accMat);
          bar.position.set(-0.8 + i * 0.4, 2.65, -2);
          group.add(bar);
        }
        // Crenellations
        for (let i = 0; i < 4; i++) {
          const cren = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.6, 1.4), baseMat);
          cren.position.set(-3.5 + i * 2.3, 5.7, -2); cren.castShadow = true;
          group.add(cren);
        }
        break;
      }
      case 3: { // Medical — monitor, exam table
        // Exam table
        const table = new THREE.Mesh(new THREE.BoxGeometry(4, 0.3, 2), surfMat);
        table.position.set(0, 1.3, 0); table.castShadow = true;
        group.add(table);
        for (const x of [-1.5, 1.5]) {
          const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.9, 8), makeMat(0xa0a8b0, {metalness:0.4}));
          leg.position.set(x, 0.85, 0.7); group.add(leg);
          const leg2 = leg.clone(); leg2.position.z = -0.7; group.add(leg2);
        }
        // Monitor on stand
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 3, 8), makeMat(0xa0a8b0, {metalness:0.4}));
        pole.position.set(2.5, 2.4, -1); group.add(pole);
        const screen = new THREE.Mesh(new THREE.BoxGeometry(2, 1.4, 0.15), makeMat(0x1a1a2a));
        screen.position.set(2.5, 3.6, -1); screen.castShadow = true;
        group.add(screen);
        // Green vital line on screen
        const vital = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.06, 0.02), makeMat(0x40a060, {emissive:0x40a060, emissiveIntensity:0.5}));
        vital.position.set(2.5, 3.6, -0.9);
        group.add(vital);
        // Stethoscope (simplified as a torus + tube)
        const stethGeo = new THREE.TorusGeometry(0.3, 0.06, 8, 16);
        const steth = new THREE.Mesh(stethGeo, accMat);
        steth.position.set(-1, 1.6, 0); steth.rotation.x = Math.PI / 2;
        group.add(steth);
        break;
      }
      case 4: { // Assay — balance scale, touchstone
        // Bench
        const bench = new THREE.Mesh(new THREE.BoxGeometry(8, 0.4, 3), baseMat);
        bench.position.set(0, 1.3, 0); bench.castShadow = true;
        group.add(bench);
        // Balance scale post
        const scalePost = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.2, 3, 8), accMat);
        scalePost.position.set(0, 2.9, 0); group.add(scalePost);
        // Beam
        const beam = new THREE.Mesh(new THREE.BoxGeometry(4, 0.12, 0.12), accMat);
        beam.position.set(0, 4.2, 0); group.add(beam);
        // Pans
        for (const side of [-1.8, 1.8]) {
          const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.2, 4), accMat);
          chain.position.set(side, 3.5, 0); group.add(chain);
          const pan = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 0.08, 16), accMat);
          pan.position.set(side, 2.9, 0); group.add(pan);
        }
        // Touchstone
        const stone = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.3, 1.2), makeMat(0x1a1a18));
        stone.position.set(-2.5, 1.65, 0.5); stone.castShadow = true;
        group.add(stone);
        break;
      }
      case 5: { // Vault — door, dial
        // Vault frame
        const frame = new THREE.Mesh(new THREE.BoxGeometry(6, 6, 0.6), baseMat);
        frame.position.set(0, 3.4, -3); frame.castShadow = true;
        group.add(frame);
        // Door (thick disc)
        const doorGeo = new THREE.CylinderGeometry(2.2, 2.2, 0.8, 32);
        const door = new THREE.Mesh(doorGeo, makeMat(0x7a7a80, {metalness:0.6, roughness:0.3}));
        door.rotation.x = Math.PI / 2;
        door.position.set(0, 3.2, -2.5); door.castShadow = true;
        group.add(door);
        // Combination dial
        const dialGeo = new THREE.CylinderGeometry(0.6, 0.6, 0.15, 24);
        const dial = new THREE.Mesh(dialGeo, accMat);
        dial.rotation.x = Math.PI / 2;
        dial.position.set(0, 3.2, -2); group.add(dial);
        // Handle bars
        const handleGeo = new THREE.CylinderGeometry(0.08, 0.08, 1.8, 8);
        const handle = new THREE.Mesh(handleGeo, makeMat(0x888888, {metalness:0.5}));
        handle.position.set(1.2, 3.2, -2.1); group.add(handle);
        break;
      }
      case 6: { // Canal Locks — chamber, water, gauge
        // Lock walls
        const wallL = new THREE.Mesh(new THREE.BoxGeometry(0.5, 3, 7), baseMat);
        wallL.position.set(-2.5, 1.9, 0); wallL.castShadow = true;
        group.add(wallL);
        const wallR = new THREE.Mesh(new THREE.BoxGeometry(0.5, 3, 7), baseMat);
        wallR.position.set(2.5, 1.9, 0); wallR.castShadow = true;
        group.add(wallR);
        // Water (height varies by score)
        const score = overallScore(row);
        const waterH = Math.max(0.2, (score / 100) * 2.5);
        const waterMat = makeMat(0x3080b0, { transparent: true, opacity: 0.6 });
        const water = new THREE.Mesh(new THREE.BoxGeometry(4.5, waterH, 6.5), waterMat);
        water.position.set(0, 0.4 + waterH / 2, 0);
        water.name = 'water';
        group.add(water);
        // Gate (front)
        const gate = new THREE.Mesh(new THREE.BoxGeometry(5.5, 3.5, 0.3), accMat);
        gate.position.set(0, 2.1, 3.3); gate.castShadow = true;
        group.add(gate);
        // Gauge post
        const gPost = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 3.5, 6), accMat);
        gPost.position.set(3.2, 2.1, 2); group.add(gPost);
        break;
      }
      case 7: { // Classroom — blackboard, desk
        // Blackboard
        const board = new THREE.Mesh(new THREE.BoxGeometry(7, 3.5, 0.2), makeMat(0x1a3a2a));
        board.position.set(0, 3.5, -3.5); board.castShadow = true;
        group.add(board);
        // Frame
        const boardFrame = new THREE.Mesh(new THREE.BoxGeometry(7.4, 3.9, 0.1), accMat);
        boardFrame.position.set(0, 3.5, -3.6); group.add(boardFrame);
        // Desk
        const desk = new THREE.Mesh(new THREE.BoxGeometry(3, 0.2, 2), surfMat);
        desk.position.set(0, 1.2, 1); desk.castShadow = true;
        group.add(desk);
        // Bell
        const bellGeo = new THREE.SphereGeometry(0.3, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2);
        const bell = new THREE.Mesh(bellGeo, accMat);
        bell.position.set(2, 1.5, 1); group.add(bell);
        break;
      }
      case 8: { // Kitchen — counter, scale, bowls
        // Counter
        const counter = new THREE.Mesh(new THREE.BoxGeometry(8, 0.5, 3), baseMat);
        counter.position.set(0, 1.3, 0); counter.castShadow = true;
        group.add(counter);
        // Kitchen scale
        const scaleBase = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 1, 0.4, 16), accMat);
        scaleBase.position.set(0, 1.75, 0); group.add(scaleBase);
        const scalePlat = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 0.1, 16), surfMat);
        scalePlat.position.set(0, 2.0, 0); group.add(scalePlat);
        // Mixing bowl
        const bowlGeo = new THREE.SphereGeometry(0.7, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2);
        const bowl = new THREE.Mesh(bowlGeo, surfMat);
        bowl.position.set(-2.5, 1.9, 0.5); bowl.rotation.x = Math.PI;
        group.add(bowl);
        // Jars
        for (let i = 0; i < 3; i++) {
          const jar = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.8, 8), makeMat([0xc08050, 0x6a7a40, 0xc84030][i]));
          jar.position.set(2 + i * 0.7, 1.95, -0.8); group.add(jar);
        }
        break;
      }
      case 9: { // Greenhouse — pot, growth
        // Bench
        const bench = new THREE.Mesh(new THREE.BoxGeometry(7, 0.3, 2.5), makeMat(0x8a7a60));
        bench.position.set(0, 1.1, 0); bench.castShadow = true;
        group.add(bench);
        // Pots with plants
        for (let i = 0; i < 4; i++) {
          // Pot
          const potGeo = new THREE.CylinderGeometry(0.5, 0.35, 0.7, 12);
          const pot = new THREE.Mesh(potGeo, makeMat(0xc4714a));
          pot.position.set(-2.5 + i * 1.6, 1.6, 0); pot.castShadow = true;
          group.add(pot);
          // Soil
          const soil = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.1, 12), makeMat(0x4a3828));
          soil.position.set(-2.5 + i * 1.6, 1.95, 0); group.add(soil);
          // Stem
          const h = 0.5 + i * 0.4;
          const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, h, 4), makeMat(0x5a8a4a));
          stem.position.set(-2.5 + i * 1.6, 2.0 + h / 2, 0); group.add(stem);
          // Leaf
          const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.2, 6, 4), makeMat(0x7a9e6e));
          leaf.position.set(-2.5 + i * 1.6 + 0.15, 2.0 + h, 0); leaf.scale.set(1, 0.4, 1);
          group.add(leaf);
        }
        // Grow lamp
        const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 1.2, 0.4, 8), makeMat(0xdddddd, {metalness:0.3}));
        lamp.position.set(0, 4.5, 0); group.add(lamp);
        const lampPole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2, 6), makeMat(0x888888));
        lampPole.position.set(0, 5.5, 0); group.add(lampPole);
        break;
      }
      case 10: { // Market — stall, cash drawer, coins
        // Stall counter
        const stall = new THREE.Mesh(new THREE.BoxGeometry(7, 0.4, 2.5), baseMat);
        stall.position.set(0, 1.3, 1); stall.castShadow = true;
        group.add(stall);
        // Awning posts
        for (const x of [-3, 3]) {
          const awP = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 4, 6), makeMat(0x8a6a40));
          awP.position.set(x, 3.4, 2); group.add(awP);
        }
        // Awning
        const awning = new THREE.Mesh(new THREE.BoxGeometry(7, 0.1, 2.5), makeMat(0xc83030));
        awning.position.set(0, 5.2, 1.5); awning.castShadow = true;
        awning.rotation.x = -0.15;
        group.add(awning);
        // Cash drawer
        const drawer = new THREE.Mesh(new THREE.BoxGeometry(2, 0.5, 1.5), accMat);
        drawer.position.set(0, 1.75, 1); drawer.castShadow = true;
        group.add(drawer);
        // Coin stacks
        for (let i = 0; i < 4; i++) {
          const h = 0.3 + i * 0.15;
          const coins = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, h, 12), makeMat(0xd4a840, {metalness:0.5}));
          coins.position.set(-2 + i * 0.7, 1.55 + h / 2, 1.8);
          group.add(coins);
        }
        break;
      }
    }
  }

  function updateScene() {
    // Update dynamic elements (water level in canal, etc.)
    if (stationGroups[5]) {
      const row = APPLICATIONS[currentApp];
      const score = overallScore(row);
      const waterH = Math.max(0.2, (score / 100) * 2.5);
      const water = stationGroups[5].getObjectByName('water');
      if (water) {
        water.scale.y = waterH / water.geometry.parameters.height;
        water.position.y = 0.4 + waterH / 2;
      }
    }
    // Update scene background
    const bgColor = isDark ? 0x0e0e10 : 0xf2f2ef;
    scene.background = new THREE.Color(bgColor);
    scene.fog = new THREE.Fog(bgColor, 40, 90);
  }

  // --- Tour ---
  const tourBtn = document.getElementById('btn-tour');
  let touring = false, tourTimer = null;
  tourBtn.onclick = () => {
    if (touring) { stopTour(); return; }
    touring = true; tourBtn.textContent = 'Stop';
    tourBtn.setAttribute('data-on', '');
    let idx = 0;
    function next() {
      if (!touring || idx >= STATIONS.length) { stopTour(); return; }
      selectStation(STATIONS[idx].id);
      idx++;
      tourTimer = setTimeout(next, 4000);
    }
    next();
  };
  function stopTour() {
    touring = false; clearTimeout(tourTimer);
    tourBtn.textContent = 'Tour';
    tourBtn.removeAttribute('data-on');
  }

  // --- Init ---
  initScene();
  updateScene();
})();
