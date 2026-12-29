import * as THREE from 'three';
import { VRButton } from 'three/addons/webxr/VRButton.js';
import { OBJExporter } from 'three/addons/exporters/OBJExporter.js';

const V = (x=0,y=0,z=0) => new THREE.Vector3(x,y,z);
const rand = (a,b) => a + Math.random()*(b-a);

// ---------- Escena, cámara y renderer ----------
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xd9718a, 25, 75);
const camera = new THREE.PerspectiveCamera(70, innerWidth/innerHeight, .05, 200);
camera.position.set(0,1.6,0);
const renderer = new THREE.WebGLRenderer({antialias:true});
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.xr.enabled = true;
document.body.append(renderer.domElement, VRButton.createButton(renderer));
addEventListener('resize', () => {
  camera.aspect = innerWidth/innerHeight; camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});

function mesh(geo, color, parent=scene, extra={}) {
  const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({color, roughness:.7, ...extra}));
  parent.add(m); return m;
}

// ---------- Cielo con shader propio ----------
scene.add(new THREE.Mesh(new THREE.SphereGeometry(90,32,16), new THREE.ShaderMaterial({
  side: THREE.BackSide, fog:false,
  vertexShader: `varying vec3 p; void main(){ p=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `varying vec3 p; void main(){
    vec3 d=normalize(p); float h=max(d.y,0.);
    vec3 c=mix(vec3(1.,.55,.35), vec3(.75,.3,.55), smoothstep(0.,.2,h));
    c=mix(c, vec3(.12,.08,.3), smoothstep(.2,.7,h));
    float s=max(dot(d,normalize(vec3(-.4,.18,-1.))),0.);
    c+=vec3(1.,.8,.4)*(pow(s,900.)+.35*pow(s,25.));
    gl_FragColor=vec4(c,1.); }`
})));

// ---------- Iluminación ----------
scene.add(new THREE.HemisphereLight(0xffd9c2, 0x26452f, .8));
const sun = new THREE.DirectionalLight(0xffb27a, 2.2);
sun.position.set(-8,12,4);
sun.castShadow = true;
sun.shadow.mapSize.set(1024,1024);
Object.assign(sun.shadow.camera, {left:-18, right:18, top:20, bottom:-20, far:50});
sun.target.position.set(0,0,-10);
scene.add(sun, sun.target);

// ---------- Paisaje ----------
const ground = mesh(new THREE.CircleGeometry(80,48), 0x3f7d4e);
ground.rotation.x = -Math.PI/2; ground.receiveShadow = true;
const deck = mesh(new THREE.CylinderGeometry(1.4,1.5,.1,32), 0x8a5a3b);
deck.position.y = -.05; deck.receiveShadow = true;

// objetos repetidos con instancing: muchas copias, una sola llamada de dibujo
const dummy = new THREE.Object3D(), tint = new THREE.Color();
function scatter(geo, n, colors, place) {
  const im = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({roughness:.9}), n);
  for (let i=0;i<n;i++) {
    dummy.rotation.set(0,0,0); place(i, dummy); dummy.updateMatrix();
    im.setMatrixAt(i, dummy.matrix); im.setColorAt(i, tint.set(colors[i%colors.length]));
  }
  scene.add(im); return im;
}
const ball = new THREE.SphereGeometry(1,16,12);
const trees = Array.from({length:55}, () => { const a=rand(0,6.28), r=rand(17,38); return [Math.cos(a)*r, Math.sin(a)*r, rand(.8,1.3)]; });
scatter(new THREE.CylinderGeometry(.15,.28,2,12), 55, [0x6b4330], (i,d) => {
  const [x,z,k]=trees[i]; d.position.set(x,k,z); d.scale.setScalar(k); });
scatter(ball, 165, [0x2f7d5b,0x3f9966,0x277052,0xd9688c], (i,d) => {
  const [x,z,k]=trees[i/3|0], n=i%3; d.position.set(x+(n-1)*.6*k, k*(2.3+(n===1?.8:0)), z); d.scale.setScalar(k*(n===1?1.15:.85)); });
scatter(new THREE.SphereGeometry(1,32,16), 18, [0x55397a,0x6a4485,0x452d68], (i,d) => {
  const a=i/18*6.28; d.position.set(Math.cos(a)*60,-1,Math.sin(a)*60); d.scale.set(rand(11,16),rand(7,15),rand(11,16)); });
const blade = new THREE.ConeGeometry(.035,.3,5); blade.translate(0,.15,0);
scatter(blade, 2500, [0x58a85a,0x74bd5e,0x3f8f55], (i,d) => {
  const a=rand(0,6.28), r=rand(1.7,17); let x=Math.cos(a)*r, z=Math.sin(a)*r;
  const dz=z+13; if (Math.hypot(x,dz)<9.3) x = -x + (x<0?10:-10);
  d.position.set(x,0,z); d.scale.setScalar(Math.hypot(x,dz)<9.3?0:rand(.6,1.5)); d.rotation.z=rand(-.25,.25); });
const puffs = Array.from({length:10}, () => [rand(-45,45), rand(14,24), rand(-55,-30)]);
const clouds = scatter(ball, 50, [0xffc2b4,0xf7a8c0], (i,d) => {
  const [x,y,z]=puffs[i/5|0]; d.position.set(x+(i%5-2)*1.5, y+rand(-.3,.4), z); d.scale.set(rand(1.6,2.4),rand(.8,1.4),1.4); });

// ---------- Acabado: tono cinematográfico, reflejos del cielo y nitidez ----------
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.xr.setFramebufferScaleFactor(1.2);
const envScene = new THREE.Scene(); envScene.add(scene.children[0].clone());
scene.environment = new THREE.PMREMGenerator(renderer).fromScene(envScene,0,.1,200).texture;

const flames = [];
for (const [x,z] of [[-2,-2],[2,-2],[-6,-12],[6,-12]]) {
  mesh(new THREE.CylinderGeometry(.05,.08,1.4,8), 0x4a2d1d).position.set(x,.7,z);
  const f = mesh(new THREE.ConeGeometry(.12,.35,8), 0xffb03a, scene, {emissive:0xff6a00, emissiveIntensity:2});
  f.position.set(x,1.55,z);
  const l = new THREE.PointLight(0xff8a30, 6, 9); l.position.set(x,1.7,z); scene.add(l);
  flames.push({f,l});
}
const starPos = [];
for (let i=0;i<300;i++) { const v = V().randomDirection().multiplyScalar(80); v.y = Math.abs(v.y)*.6+25; starPos.push(v); }
scene.add(new THREE.Points(new THREE.BufferGeometry().setFromPoints(starPos),
  new THREE.PointsMaterial({color:0xffffff, size:.25, fog:false})));

// ---------- Arco y flecha ----------
const bow = new THREE.Group(); scene.add(bow);
const curve = new THREE.CatmullRomCurve3([V(0,-.6,.12), V(0,-.3,-.02), V(0,0,-.05), V(0,.3,-.02), V(0,.6,.12)]);
mesh(new THREE.TubeGeometry(curve,80,.018,16), 0xb5652b, bow, {roughness:.4});
mesh(new THREE.CylinderGeometry(.028,.028,.14,10), 0x7b2d8e, bow).position.z = -.05;
const stringGeo = new THREE.BufferGeometry().setFromPoints([V(0,.6,.12), V(0,0,.12), V(0,-.6,.12)]);
bow.add(new THREE.Line(stringGeo, new THREE.LineBasicMaterial({color:0xfff4d6})));

function makeArrow() {
  const g = new THREE.Group();
  mesh(new THREE.CylinderGeometry(.008,.008,.72,6), 0xe8c48a, g).rotation.x = Math.PI/2;
  g.children[0].position.z = -.36;
  const tip = mesh(new THREE.ConeGeometry(.025,.08,8), 0xdfe8ff, g, {metalness:.6, emissive:0x334466});
  tip.rotation.x = -Math.PI/2; tip.position.z = -.75;
  for (let i=0;i<3;i++) {
    const p = new THREE.Group(); p.rotation.z = i*Math.PI*2/3;
    mesh(new THREE.BoxGeometry(.003,.04,.12), 0xff3d7f, p).position.set(0,.025,-.07);
    g.add(p);
  }
  return g;
}
const nocked = makeArrow(); bow.add(nocked);
const arrows = [];

// ---------- Textos en canvas ----------
function panel(lines, w, h, bg='#2b1b4d') {
  const c = document.createElement('canvas'); c.width = 768; c.height = Math.round(768*h/w);
  const x = c.getContext('2d');
  if (bg) { x.fillStyle = bg; x.beginPath(); x.roundRect(0,0,c.width,c.height,40); x.fill(); }
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineWidth = 10; x.strokeStyle = '#2b1b4d';
  lines.forEach((t,i) => {
    x.font = `bold ${i?48:86}px system-ui`; x.fillStyle = i?'#fff':'#ffd21f';
    const y = c.height*(i+1)/(lines.length+1);
    if (!bg) x.strokeText(t,384,y,740);
    x.fillText(t,384,y,740);
  });
  const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace;
  return new THREE.Mesh(new THREE.PlaneGeometry(w,h), new THREE.MeshBasicMaterial({map, transparent:true, fog:false}));
}
function drop(o) { scene.remove(o); o.geometry.dispose(); o.material.map.dispose(); o.material.dispose(); }

// ---------- Estado e interfaces ----------
const MODES = {time:'Contrarreloj', survival:'Supervivencia', practice:'Práctica'};
let state, mode='time', score=0, combo=0, time=0, elapsed=0, wave=1, lives=3, slow=0, power=null, shots=0;
const signs = [], popups = [], balloons = [], particles = [];
let hud = null, hudText = '';
function setHUD(lines) {
  const key = lines.join('|'); if (key === hudText) return; hudText = key;
  if (hud) drop(hud);
  hud = panel(lines,4,1.5); hud.position.set(0,3.8,-7); scene.add(hud);
}
function sign(text, x, y, z, action) {
  const m = panel([text],1.9,.7,'#7b2d8e'); m.position.set(x,y,z); m.lookAt(0,1.6,0);
  m.userData.action = action; scene.add(m); signs.push(m);
}
function clearAll() {
  labExit();
  signs.splice(0).forEach(drop);
  balloons.splice(0).forEach(b => scene.remove(b.g));
  power = null; slow = 0;
}
const getBest = m => { try { return +localStorage.getItem('best-'+m) || 0; } catch { return 0; } };
function showMenu() {
  clearAll(); state = 'menu';
  setHUD(['Globos al atardecer','Dispara a un cartel para elegir', `Récords: ${getBest('time')} y ${getBest('survival')}`]);
  Object.keys(MODES).forEach((k,i) => sign(MODES[k], (i-1)*2.2, 2.1, -5, () => start(k)));
  sign('Cómo jugar', -1.1, 1.1, -5, showHelp);
  sign('Evaluación', 1.1, 1.1, -5, showLab);
}
function helpPanel() {
  const c = document.createElement('canvas'); c.width = 1536; c.height = 1000;
  const x = c.getContext('2d');
  const box = (X,Y,W,H,col,r=28) => { x.fillStyle = col; x.beginPath(); x.roundRect(X,Y,W,H,r); x.fill(); };
  const txt = (t,X,Y,size,col='#fff',w=700) => { x.font = `${size>40?'bold ':''}${size}px system-ui`; x.fillStyle = col; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t,X,Y,w); };
  box(0,0,1536,1000,'#1d1238',48);
  txt('CÓMO JUGAR',768,75,80,'#ffd21f',1400);
  [['Quest 2',['1. Acerca la mano a la cuerda','2. Mantén el gatillo y jala','3. Suelta para disparar']],
   ['PC',['1. Apunta con el mouse','2. Mantén presionado el clic','3. Suelta para disparar']]].forEach(([t,steps],i) => {
    const X = 40+i*748; box(X,140,708,290,'#33235c');
    txt(t,X+354,190,50,'#2ee6d6');
    steps.forEach((l,j) => txt(l,X+354,265+j*60,38,'#fff',660));
  });
  [['Contrarreloj','90 segundos'],['Supervivencia','3 vidas'],['Práctica','Sin límite']].forEach(([t,d],i) => {
    const X = 40+i*499; box(X,455,458,140,'#7b2d8e'); txt(t,X+229,500,46); txt(d,X+229,558,34,'#ffe9a8');
  });
  [['#ffd21f','Dorado','+50 puntos'],['#aee8ff','Celeste','Cámara lenta'],['#000000','Negro','¡Bomba! -50'],['#d1123f','Jefe','5 flechas']].forEach(([col,t,d],i) => {
    const X = 40+i*374; box(X,620,334,200,'#33235c');
    x.fillStyle = col; x.strokeStyle = '#fff'; x.lineWidth = 4; x.beginPath(); x.ellipse(X+167,678,32,40,0,0,7); x.fill(); x.stroke();
    txt(t,X+167,748,42); txt(d,X+167,794,32,'#ffe9a8',310);
  });
  box(40,845,1456,120,'#4a2d6e');
  txt('Combo x5: flecha triple     •     Combo x10: flecha de fuego',768,880,36,'#ffd21f',1400);
  txt('Modo Evaluación: teclas 1 a 7 o dispara a los carteles',768,932,34,'#fff',1400);
  const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8;
  return new THREE.Mesh(new THREE.PlaneGeometry(4.6,3), new THREE.MeshBasicMaterial({map, transparent:true, fog:false, toneMapped:false}));
}
function showHelp() {
  clearAll(); state = 'help';
  if (hud) { drop(hud); hud = null; hudText = ''; }
  const m = helpPanel(); m.position.set(0,2.25,-5); m.userData.action = () => {}; scene.add(m); signs.push(m);
  sign('Volver', 0, .35, -4.8, showMenu);
}
function start(m) {
  clearAll(); mode = m; state = 'play';
  score = combo = elapsed = 0; wave = 1; lives = 3; time = 90;
  sign('Menú', -4, 1.4, -3, showMenu);
}
function endRound() {
  clearAll(); state = 'over';
  const old = getBest(mode);
  try { localStorage.setItem('best-'+mode, Math.max(old,score)); } catch {}
  setHUD([score > old ? '¡Nuevo récord!' : 'Fin del juego', `${score} puntos, oleada ${wave}`]);
  sign('Reintentar', -1.2, 1.8, -5, () => start(mode));
  sign('Menú', 1.2, 1.8, -5, showMenu);
  for (let i=0;i<6;i++) setTimeout(() => burst(V(rand(-8,8), rand(5,9), -14), COLORS[i%5], 60), i*400);
}
function updateHUD() {
  if (state !== 'play') return;
  const extra = mode==='time' ? `${Math.ceil(time)} s` : mode==='survival' ? `Vidas: ${lives}` : 'Sin límite';
  setHUD([`${score} pts`, `Oleada ${wave}. ${extra}. Combo x${combo}`,
    power ? `Flecha ${power}: ${shots}` : slow > 0 ? 'Cámara lenta' : MODES[mode]]);
}
function popup(text, pos) {
  const m = panel([text],1.6,.5,null); m.position.copy(pos); m.lookAt(0,1.6,0);
  scene.add(m); popups.push({m, life:1});
}

// ---------- Globos y efectos ----------
const COLORS = [0xff3d7f, 0x2ee6d6, 0x7c5cff, 0xff8c2e, 0x8cff4f];
const balloonGeo = new THREE.LatheGeometry(Array.from({length:33}, (_,i) => {
  const a = i/32*Math.PI; return new THREE.Vector2(.36*Math.sin(a)*(.86+.14*(1-Math.cos(a))/2), -.43*Math.cos(a)); }), 40);
const TYPES = {normal:{points:10}, gold:{color:0xffd21f, points:50}, ice:{color:0xaee8ff, points:20},
  bomb:{color:0x15101c, points:-50}, boss:{color:0xd1123f, points:300, hp:5}};
function spawnBalloon(type) {
  if (!type) { const r = Math.random(); type = r<.1?'gold' : r<.17?'ice' : r<.17+Math.min(wave*.03,.18)?'bomb' : 'normal'; }
  const info = TYPES[type], color = info.color ?? COLORS[Math.random()*COLORS.length|0];
  const g = new THREE.Group();
  const body = mesh(balloonGeo, color, g, {roughness:.12, metalness:.35, emissive:color, emissiveIntensity:.18});
  body.castShadow = true;
  mesh(new THREE.ConeGeometry(.06,.09,8), color, g).position.y = -.45;
  if (type==='bomb') mesh(new THREE.SphereGeometry(.08), 0xff2200, g, {emissive:0xff2200, emissiveIntensity:2}).position.y = .47;
  g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([V(0,-.48,0), V(.04,-.75,0), V(-.02,-1.05,0)]),
    new THREE.LineBasicMaterial({color:0xffffff})));
  g.position.set(rand(-7,7), rand(-.5,1), rand(-16,-6));
  if (type==='boss') { g.scale.setScalar(3.5); g.position.set(0,2,-13); }
  scene.add(g);
  const speed = type==='boss' ? .12 : rand(.3,.7)*(1+wave*.12);
  balloons.push({g, color, type, points:info.points, hp:info.hp||1, speed, body, age:0, size:g.scale.x, phase:rand(0,6)});
}
const shard = new THREE.SphereGeometry(.045,10,8);
function burst(pos, color, n=28) {
  const mat = new THREE.MeshBasicMaterial({color, fog:false, transparent:true, blending:THREE.AdditiveBlending, depthWrite:false});
  for (let k=0;k<n;k++) {
    const m = new THREE.Mesh(shard, mat); m.position.copy(pos); scene.add(m);
    particles.push({m, v:V().randomDirection().multiplyScalar(rand(1,4)), life:1});
  }
  flash.position.copy(pos); flash.color.set(color); flash.intensity = 14;
  beep(500+rand(0,300), 60, .15, 'square');
}
// una sola luz reutilizada: crear luces en juego recompila shaders y traba el visor
const flash = new THREE.PointLight(0xffffff, 0, 9); scene.add(flash);

function damage(b) {
  const i = balloons.indexOf(b); if (i < 0) return;
  if (--b.hp > 0) { popup(`Jefe: ${b.hp}`, b.g.position); burst(b.g.position, 0xffffff, 10); return; }
  balloons.splice(i,1); scene.remove(b.g); burst(b.g.position, b.color, b.type==='boss'?90:28);
  if (b.type==='bomb') { combo = 0; score = Math.max(0, score-50); popup('¡Bomba! -50', b.g.position); loseLife(); return; }
  combo++;
  const pts = b.points * Math.min(combo,5); score += pts; popup(`+${pts}`, b.g.position);
  if (b.type==='ice') slow = 6;
  if (combo % 10 === 5) { power = 'triple'; shots = 5; }
  if (combo % 10 === 0) { power = 'fuego'; shots = 3; }
}
function loseLife() { if (mode==='survival' && state==='play' && --lives <= 0) endRound(); }

// ---------- Lago con shader de olas y luciérnagas ----------
const water = new THREE.ShaderMaterial({
  uniforms:{t:{value:0}},
  vertexShader:`uniform float t; varying vec2 u; varying float h;
    void main(){ u=position.xy; vec3 p=position; h=sin(p.x*1.6+t*2.)*cos(p.y*1.3+t*1.4);
    p.z+=h*.06; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,
  fragmentShader:`uniform float t; varying vec2 u; varying float h;
    void main(){ vec3 c=mix(vec3(.1,.12,.35),vec3(.85,.4,.55),h*.5+.5);
    c+=vec3(1.,.8,.5)*pow(max(sin(u.x*5.+t)*sin(u.y*7.-t*2.),0.),12.);
    gl_FragColor=vec4(c,1.); }`
});
const lake = new THREE.Mesh(new THREE.RingGeometry(.01,9,64,24), water);
lake.rotation.x = -Math.PI/2; lake.position.set(0,.09,-13); scene.add(lake);
const flies = new THREE.Points(new THREE.BufferGeometry().setFromPoints(
  Array.from({length:80}, () => V(rand(-12,12), rand(.3,3), rand(-20,4)))),
  new THREE.PointsMaterial({color:0xfff27a, size:.07}));
scene.add(flies);

// ---------- Sonido sintetizado ----------
let audio;
const initAudio = () => { audio ||= new AudioContext(); audio.resume(); };
function beep(freq, endFreq, dur, type='sine') {
  if (!audio) return;
  const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime;
  o.type = type; o.frequency.setValueAtTime(freq,t); o.frequency.exponentialRampToValueAtTime(endFreq,t+dur);
  g.gain.setValueAtTime(.2,t); g.gain.exponentialRampToValueAtTime(.001,t+dur);
  o.connect(g).connect(audio.destination); o.start(t); o.stop(t+dur);
}

// ---------- Controles VR ----------
const hands = [0,1].map(i => {
  const ray = renderer.xr.getController(i), grip = renderer.xr.getControllerGrip(i);
  const h = {ray, grip, side: i ? 'right' : 'left', pad:null};
  ray.addEventListener('connected', e => { h.side = e.data.handedness; h.pad = e.data.gamepad; });
  ray.addEventListener('selectstart', () => {
    initAudio();
    if (h.side === bowSide) return;
    const nockPoint = bow.localToWorld(V(0,0,.12));
    if (grip.getWorldPosition(V()).distanceTo(nockPoint) < .25) { drawing = h; buzz(h,.4,40); }
  });
  ray.addEventListener('selectend', () => { if (drawing === h) release(); });
  ray.addEventListener('squeezestart', () => { if (!drawing) bowSide = h.side; }); // zurdos
  const orb = mesh(new THREE.SphereGeometry(.03,12,8), 0x2ee6d6, grip, {emissive:0x2ee6d6});
  h.orb = orb;
  scene.add(ray, grip);
  return h;
});
const buzz = (h, s, ms) => h?.pad?.hapticActuators?.[0]?.pulse(s,ms);
let bowSide = 'left', drawing = null, pull = 0, cooldown = 0;

let twang = 0;
function release() {
  if (pull > .08) {
    const spread = power==='triple' ? [-.08,0,.08] : [0];
    for (const off of spread) {
      const a = makeArrow();
      nocked.getWorldPosition(a.position); nocked.getWorldQuaternion(a.quaternion);
      a.rotateY(off); scene.add(a);
      const v = V(0,0,-1).applyQuaternion(a.quaternion).multiplyScalar(10 + pull*55);
      arrows.push({a, v, life:4, fire: power==='fuego'});
    }
    if (power && --shots <= 0) power = null;
    beep(220,70,.2,'triangle'); hands.forEach(h => buzz(h,.9,80));
    cooldown = .35; twang = .09;
  }
  drawing = null; pull = 0;
}

// ---------- Controles de PC (para probar) ----------
const mouse = new THREE.Vector2(); let mouseDown = false;
const caster = new THREE.Raycaster();
addEventListener('pointermove', e => mouse.set(e.clientX/innerWidth*2-1, 1-e.clientY/innerHeight*2));
renderer.domElement.addEventListener('pointerdown', () => { initAudio(); mouseDown = true; });
addEventListener('pointerup', () => { if (mouseDown && !renderer.xr.isPresenting) release(); mouseDown = false; });
renderer.xr.addEventListener('sessionstart', () => { initAudio(); showMenu(); });

function updateBow(dt) {
  if (renderer.xr.isPresenting) {
    const hold = hands.find(h => h.side === bowSide) || hands[0];
    hands.forEach(h => h.orb.visible = h !== hold);
    hold.grip.getWorldPosition(bow.position);
    if (drawing) {
      const back = drawing.grip.getWorldPosition(V());
      const up = V(0,1,0).applyQuaternion(hold.ray.quaternion);
      bow.quaternion.setFromRotationMatrix(new THREE.Matrix4().lookAt(back, bow.position, up));
      const next = THREE.MathUtils.clamp(back.distanceTo(bow.position) - .12, 0, .55);
      if (Math.floor(next*20) !== Math.floor(pull*20)) buzz(drawing, .15+next, 15);
      pull = next;
    } else hold.ray.getWorldQuaternion(bow.quaternion);
  } else {
    bow.position.set(.18,1.45,-.6);
    caster.setFromCamera(mouse, camera);
    bow.lookAt(bow.position.clone().multiplyScalar(2).sub(caster.ray.at(15,V())));
    if (mouseDown) pull = Math.min(pull + dt*.6, .55);
  }
  twang *= .9;
  stringGeo.attributes.position.setZ(1, .12+pull+Math.sin(performance.now()*.08)*twang); stringGeo.attributes.position.needsUpdate = true;
  nocked.position.z = .12+pull;
  cooldown -= dt; nocked.visible = cooldown <= 0;
}

// ---------- Modo Evaluación: chakana 3D (unidades: metros) ----------
const U = .2/3, CY = 1, TABLE = .6, R = .02, HOLE = .05, G = 9.81;
const OUT = [[1,3],[1,2],[2,2],[2,1],[3,1],[3,-1],[2,-1],[2,-2],[1,-2],[1,-3],[-1,-3],[-1,-2],[-2,-2],[-2,-1],[-3,-1],[-3,1],[-2,1],[-2,2],[-1,2],[-1,3]].map(([x,y]) => new THREE.Vector2(x*U,y*U));
const shape = new THREE.Shape(OUT); shape.holes.push(new THREE.Path().absarc(0,0,HOLE,0,Math.PI*2,true));
const chGeo = new THREE.ExtrudeGeometry(shape, {depth:.04, bevelEnabled:false, curveSegments:48}); chGeo.translate(0,0,-.02); chGeo.rotateX(-Math.PI/2);
const labG = new THREE.Group(); labG.visible = false; scene.add(labG);
const chakana = mesh(chGeo, 0xd98a2b, labG, {roughness:.2, metalness:.3}); chakana.name = 'chakana_40x40x4cm'; chakana.castShadow = true;
const table = mesh(new THREE.BoxGeometry(1.2,.04,.9), 0xeeeeee, labG, {roughness:.9}); table.position.set(0,TABLE-.02,-1.5); table.receiveShadow = true;
const ball4 = mesh(new THREE.SphereGeometry(R,32,16), 0x2ee6d6, labG, {roughness:.3}); ball4.castShadow = true;
const spot = new THREE.SpotLight(0xffffff, 0, 6, .5, .1); spot.position.set(.6,2.3,-1); spot.target.position.set(0,CY,-1.5);
spot.castShadow = true; spot.shadow.mapSize.set(2048,2048); spot.shadow.bias = -.0005; labG.add(spot, spot.target);
const hemi = scene.children.find(o => o.isHemisphereLight);
const L = {T:2, A:.2, amb:.4, rough:.2, drop:0, osc:true};
let lt = 0, fall = null, msg = 'Elige una prueba', prevX = 0, rising = true, lastMax = null, period = '--';
const panelDOM = document.createElement('div');
panelDOM.style.cssText = 'position:fixed;right:12px;top:12px;width:270px;background:#1d1238ee;color:#fff;padding:12px;border-radius:10px;display:none;font-size:14px';
document.body.append(panelDOM);
const out = document.createElement('div'); out.style.whiteSpace = 'pre-line';
const actions = [
  ['1 Periodo 2 s / 4 s', () => { L.T = L.T===2?4:2; L.osc = true; fall = null; lt = 0; lastMax = null; period = '--'; msg = 'Midiendo entre dos máximos'; }],
  ['2 Soltar al centro', () => dropBall(0)],
  ['3 Soltar a 10 cm', () => dropBall(.1)],
  ['4 Rugosidad 0.2 / 0.9', () => { L.rough = L.rough===.2?.9:.2; msg = 'Cambió solo la rugosidad'; }],
  ['5 Luz ambiente 0.4 / 0.8', () => { L.amb = L.amb===.4?.8:.4; msg = 'Cambió solo la luz ambiente'; }],
  ['6 Restaurar', () => resetLab()],
  ['7 Detener / mover chakana', () => { L.osc = !L.osc; fall = null; lastMax = null; period = '--'; msg = L.osc ? 'Chakana en movimiento' : 'Chakana detenida en el centro'; }],
];
actions.forEach(([t,fn]) => { const b = document.createElement('button'); b.textContent = t; b.style.cssText = 'display:block;width:100%;margin:4px 0;padding:7px'; b.onclick = fn; panelDOM.append(b); });
for (const [t,fn] of [['Exportar malla (.obj)', () => {
    const c = chakana.clone(); c.position.set(0,0,0); c.updateMatrixWorld();
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([new OBJExporter().parse(c)])); a.download = 'chakana_40x40x4cm.obj'; a.click(); }],
  ['Volver al menú', () => showMenu()]]) { const b = document.createElement('button'); b.textContent = t; b.style.cssText = 'margin:4px 4px 0 0;padding:6px'; b.onclick = fn; panelDOM.append(b); }
panelDOM.append(out);
addEventListener('keydown', e => { if (state === 'lab') actions[+e.key-1]?.[1](); });

function dropBall(x) {
  L.drop = x;
  fall = {y: CY+.02+.3+R, v:0, t:0, hit:null};
  msg = `Soltada a ${x*100} cm del centro, 30 cm sobre la chakana`;
}
function resetLab() {
  Object.assign(L, {T:2, amb:.4, rough:.2, drop:0, osc:true}); fall = null; lt = 0; lastMax = null; period = '--'; msg = 'Estado inicial restaurado';
}
function showLab() {
  clearAll(); state = 'lab'; resetLab(); labG.visible = true; panelDOM.style.display = 'block'; sun.intensity = 0;
  if (!renderer.xr.isPresenting) { camera.position.set(0,1.9,-.55); camera.lookAt(0,.85,-1.5); }
  actions.forEach(([t,fn],i) => { sign(t.slice(2), i===6?0:i<3?-.95:.95, i===6?1.98:1.55-(i%3)*.3, i===6?-2.2:-1.6, fn); signs.at(-1).scale.setScalar(.35); });
  sign('Menú', 0, 1.75, -2.2, showMenu); signs.at(-1).scale.setScalar(.35);
}
function labExit() {
  if (!labG.visible) return;
  labG.visible = false; panelDOM.style.display = 'none'; sun.intensity = 2.2; hemi.intensity = .8;
  camera.position.set(0,1.6,0); camera.rotation.set(0,0,0);
}
function labUpdate(dt) {
  if (state !== 'lab') return;
  hemi.intensity = L.amb; spot.intensity = 9; chakana.material.roughness = L.rough;
  if (L.osc) {
    lt += dt; const x = L.A*Math.sin(2*Math.PI*lt/L.T);
    if (rising && x < prevX) { if (lastMax !== null) period = (lt-lastMax).toFixed(2); lastMax = lt; }
    rising = x > prevX; prevX = x; chakana.position.set(x,CY,-1.5);
  } else chakana.position.set(0,CY,-1.5);
  if (fall) for (let i=0; i<8; i++) {
    const h = dt/8, d = Math.abs(L.drop - chakana.position.x), before = fall.y - R;
    fall.v -= G*h; fall.y += fall.v*h;
    const solid = d + R > HOLE && d < .2;
    if (!fall.cross && fall.y - R <= CY+.02) fall.cross = d + R <= HOLE ? '¡Encestaste! Pasó por la ventana' : d < .2 ? 'Chocó con la chakana' : 'Cayó fuera de la chakana';
    let floor = null;
    if (solid && before >= CY+.02 - 1e-4 && fall.y - R <= CY+.02) floor = [CY+.02, 'chakana'];
    else if (fall.y - R <= TABLE) floor = [TABLE, 'mesa'];
    if (floor) {
      fall.y = floor[0]+R; if (!fall.hit) { fall.hit = floor[1]; msg = `${fall.cross}. Primer contacto: ${floor[1]} a los ${fall.t.toFixed(2)} s`; beep(fall.cross[0]==='¡'?900:300,200,.2); }
      fall.v = Math.abs(fall.v) > .2 ? -fall.v*.5 : 0;
    }
    fall.t += h;
  }
  ball4.position.set(L.drop, fall ? fall.y : CY+.02+.3+R, -1.5);
  out.textContent = `Chakana 40 x 40 x 4 cm, ventana 10 cm\nEsfera 4 cm\nPeriodo fijado: ${L.T} s | medido: ${period} s\nAmplitud: ${L.A*100} cm\nRugosidad: ${L.rough} | Ambiente: ${L.amb}\n${msg}`;
  setHUD(['Evaluación', msg, `T ${L.T} s (medido ${period}) | rugosidad ${L.rough} | ambiente ${L.amb}`]);
}

// ---------- Pantalla de carga ----------
const loadDiv = document.getElementById('load');
setTimeout(() => { loadDiv.style.opacity = 0; setTimeout(() => loadDiv.remove(), 800); }, Math.max(0, 3200 - performance.now()));
// dentro del visor no se ve el HTML: el logo aparece como panel 3D
const logoTex = new THREE.TextureLoader().load(document.getElementById('logo').src); logoTex.colorSpace = THREE.SRGBColorSpace;
const splash = new THREE.Mesh(new THREE.PlaneGeometry(1.4,1), new THREE.MeshBasicMaterial({map:logoTex, transparent:true, fog:false, depthTest:false, toneMapped:false}));
splash.position.set(0,1.6,-2); splash.renderOrder = 10; splash.visible = false; scene.add(splash);
let splashT = 0;
renderer.xr.addEventListener('sessionstart', () => { splashT = 3; });

// ---------- Bucle principal ----------
const clock = new THREE.Clock(), line = new THREE.Line3(), near = V(), hitRay = new THREE.Raycaster();
const tip = a => V(0,0,-.75).applyQuaternion(a.quaternion).add(a.position);
showMenu();
renderer.setAnimationLoop(() => {
  const dt = Math.min(clock.getDelta(), .05), t = clock.elapsedTime;
  updateBow(dt);
  water.uniforms.t.value = t; clouds.position.x = Math.sin(t*.03)*8; flies.position.y = Math.sin(t)*.25; flies.rotation.y = Math.sin(t*.1)*.1;
  flash.intensity *= .85; slow -= dt;
  const bdt = slow > 0 ? dt*.3 : dt;

  if (state === 'play') {
    elapsed += dt;
    const w = 1 + Math.floor(elapsed/15);
    if (w !== wave) { wave = w; popup(`Oleada ${w}`, V(0,2.6,-4)); if (w%3===0) spawnBalloon('boss'); }
    if (balloons.length < Math.min(8+wave, 16)) spawnBalloon();
    if (mode==='time' && (time -= dt) <= 0) endRound();
  }
  for (const b of [...balloons]) {
    const p = b.g.position;
    // aparición elástica y respiración (squash & stretch)
    const k = Math.min((b.age += dt*1.8), 1) - 1, ease = 1 + 2.7*k*k*k + 1.7*k*k;
    b.g.scale.setScalar(b.size*Math.max(ease,.01));
    const q = Math.sin(t*3+b.phase)*.035; b.body.scale.set(1-q, 1+q, 1-q);
    b.g.rotation.x = Math.cos(t*1.2+b.phase)*.08;
    p.y += b.speed*bdt;
    p.x += Math.sin(t*(wave>2?2:1)+b.phase)*(wave>2?1.2:.3)*bdt;
    b.g.rotation.z = Math.sin(t*1.5+b.phase)*.1;
    if (p.y > 7) {
      p.y = -.5;
      if (b.type !== 'bomb') { combo = 0; loseLife(); }
    }
  }
  for (let i=arrows.length-1;i>=0;i--) {
    const r = arrows[i]; r.life -= dt;
    if (r.life > 0 && r.a.position.y > .03) {
      line.start.copy(tip(r.a));
      r.v.y -= 9.8*dt; r.a.position.addScaledVector(r.v, dt);
      r.a.quaternion.setFromUnitVectors(V(0,0,-1), r.v.clone().normalize());
      line.end.copy(tip(r.a));
      // estela
      const m = new THREE.Mesh(shard, new THREE.MeshBasicMaterial({color:r.fire?0xff6a00:0x9ff7ff}));
      m.position.copy(line.start); scene.add(m); particles.push({m, v:V(), life:r.fire?.6:.25});

      hitRay.set(line.start, line.end.clone().sub(line.start).normalize()); hitRay.far = line.distance();
      const s = hitRay.intersectObjects(signs)[0];
      if (s) { r.hit = true; r.life = 0; burst(s.point, 0xffd21f); s.object.userData.action(); }
      for (const b of [...balloons]) {
        if (r.life <= 0 || !balloons.includes(b)) continue;
        line.closestPointToPoint(b.g.position, true, near);
        if (near.distanceTo(b.g.position) > .4*b.g.scale.x) continue;
        r.hit = true;
        if (b.type==='boss') r.life = 0;
        if (r.fire) {
          r.life = 0; burst(near, 0xff6a00, 60);
          balloons.filter(o => o!==b && o.type!=='bomb' && o.g.position.distanceTo(b.g.position) < 3).forEach(damage);
        }
        damage(b);
      }
    }
    if (r.life <= 0) {
      scene.remove(r.a); arrows.splice(i,1);
      if (!r.hit) combo = 0;
    }
  }
  for (let i=particles.length-1;i>=0;i--) {
    const p = particles[i]; p.life -= dt; p.v.y -= 3*dt;
    p.v.multiplyScalar(1-1.5*dt); p.m.position.addScaledVector(p.v,dt);
    p.m.scale.setScalar(Math.max(p.life,0));
    if (p.life <= 0) { scene.remove(p.m); particles.splice(i,1); }
  }
  for (let i=popups.length-1;i>=0;i--) {
    const p = popups[i]; p.life -= dt; p.m.position.y += dt*.6; p.m.material.opacity = p.life; p.m.scale.setScalar(1 + Math.max(p.life-.8,0)*2);
    if (p.life <= 0) { drop(p.m); popups.splice(i,1); }
  }
  flames.forEach(({f,l},i) => {
    const k = 1 + Math.sin(t*13+i)*.15 + Math.sin(t*23+i*3)*.1;
    f.scale.set(1,k,1); l.intensity = 6*k;
  });
  updateHUD();
  labUpdate(dt);
  splashT -= dt; splash.visible = splashT > 0; splash.scale.setScalar(Math.min(1, Math.max(.01, 3-splashT)));
  if (!renderer.xr.isPresenting) bow.visible = state !== 'lab' && state !== 'help'; else bow.visible = true;
  renderer.render(scene, camera);
});
