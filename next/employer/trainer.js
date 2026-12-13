import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { createInk, normalDepthMaterial } from '../ink.js';

// Compare exact texels at twice the output resolution. Linear filtering mixes
// unrelated surfaces and makes small steps disappear or flicker when orbiting.
const drafting = `
  uniform sampler2D tND;
  uniform vec3 ground, pen;
  uniform float px, pitchMM;
  vec4 sampleAt(ivec2 p) {
    return texelFetch(tND, p, 0);
  }
  float stroke(ivec2 p) {
    vec4 c = sampleAt(p);
    bool empty = all(equal(c.rgb, vec3(0)));
    vec3 n = normalize(c.rgb * 2. - 1.);
    float edge = 0.;
    const ivec2 offsets[4] = ivec2[4](ivec2(1,0),ivec2(-1,0),ivec2(0,1),ivec2(0,-1));
    for (int i=0; i<4; i++) {
      ivec2 d = offsets[i] * int(round(px));
      vec4 s = sampleAt(p+d);
      if (empty != all(equal(s.rgb, vec3(0)))) return 1.;
      if (empty) continue;
      vec3 other = normalize(s.rgb * 2. - 1.);
      float crease = 1. - smoothstep(.52, .83, dot(n,other));
      // Distance from the neighbour to the current plane in mm. A sloping
      // flat face has changing camera depth but zero plane separation.
      vec3 delta = vec3(vec2(d)*pitchMM, (c.a-s.a)*1000.);
      float stepMM = abs(dot(delta,n));
      edge = max(edge, max(crease, smoothstep(.18,.55,stepMM)));
    }
    if (!empty && dot(n,normalize(vec3(-.6,.8,.55))) < -.26) {
      float stripe = abs(fract(float(p.x+p.y)/(16.*px))-.5)*8.;
      edge = max(edge, .55*(1.-smoothstep(.15,.75,stripe)));
    }
    return edge;
  }
  void main() {
    ivec2 p = ivec2(gl_FragCoord.xy)*2;
    float coverage = .25*(stroke(p)+stroke(p+ivec2(1,0))+
                          stroke(p+ivec2(0,1))+stroke(p+ivec2(1,1)));
    gl_FragColor = vec4(mix(ground,pen,coverage),1.);
  }`;

async function mount() {
  const host = document.querySelector('.trainer');
  const canvas = host.querySelector('canvas');
  const views = host.querySelector('.views');
  const model = await new GLTFLoader().loadAsync('opta.glb');
  const renderer = new THREE.WebGLRenderer({canvas});
  const dpr = Math.max(1, Math.min(devicePixelRatio, 2));
  renderer.setPixelRatio(dpr);
  const ink = createInk(renderer, {dpr: 1, fragmentShader: drafting});
  ink.uniforms.px.value = dpr;
  ink.uniforms.pitchMM = {value: 0};
  // Center half-float depths on the assembly for submillimeter steps.
  const distance = .43;
  const mesh = model.scene.children[0];
  mesh.geometry = mesh.geometry.toNonIndexed();
  mesh.geometry.computeVertexNormals();
  mesh.material = normalDepthMaterial(distance);
  const camera = new THREE.OrthographicCamera(-1,1,1,-1,.14,.72);
  const angles = [[.62,.36],[0,0],[Math.PI/2,0]];
  let [yaw,pitch] = angles[0];

  function draw() {
    const {clientWidth:w,clientHeight:h} = host;
    const half = w/h < 1 ? .34 : .30;
    ink.uniforms.pitchMM.value = half * 1000 / canvas.height;
    camera.top = half;
    camera.bottom = -half;
    camera.right = half*w/h;
    camera.left = -camera.right;
    camera.updateProjectionMatrix();
    camera.position.setFromSphericalCoords(distance, Math.PI/2-pitch, yaw);
    camera.lookAt(0,0,0);
    ink.render(model.scene,camera);
  }
  function resize() {
    const {clientWidth:w,clientHeight:h} = host;
    renderer.setSize(w,h,false);
    // Four samples per output pixel, including at fractional display scales.
    ink.setSize(2*canvas.width,2*canvas.height);
    draw();
  }
  resize();
  new ResizeObserver(resize).observe(host);
  const buttons = [...views.children];
  function rotate(x,y,selected) {
    yaw = x;
    pitch = Math.max(-1.5,Math.min(1.5,y));
    buttons.forEach((button,i) => button.setAttribute('aria-pressed',i === selected));
    draw();
  }
  const wiring = host.querySelector('.wiring'), note = host.querySelector('small');
  wiring.style.cursor = 'zoom-in';
  wiring.onclick = () => window.open(wiring.src, '_blank', 'noopener');
  function showWiring(on) {
    wiring.hidden = !on; canvas.hidden = on;
    note.textContent = on ? 'Wiring diagram, rev 5 · click to enlarge' : 'Drag to orbit';
  }
  buttons.forEach((btn,i) => btn.onclick = btn.classList.contains('elec')
    ? () => { showWiring(true); buttons.forEach((b,j) => b.setAttribute('aria-pressed', j === i)); }
    : () => { showWiring(false); rotate(...angles[i],i); });
  let lastX, lastY;
  canvas.onpointerdown = e => {
    lastX = e.clientX;
    lastY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove = e => {
    if (!canvas.hasPointerCapture(e.pointerId)) return;
    rotate(yaw-(e.clientX-lastX)*.01,pitch+(e.clientY-lastY)*.01);
    lastX = e.clientX;
    lastY = e.clientY;
  };
  canvas.onkeydown = e => {
    const step = {ArrowLeft:[-.15,0],ArrowRight:[.15,0],ArrowUp:[0,.15],ArrowDown:[0,-.15]}[e.key];
    if (step) {
      e.preventDefault();
      rotate(yaw+step[0],pitch+step[1]);
    }
  };
  host.querySelector('img').hidden = true;
  canvas.hidden = views.hidden = false;
  host.querySelector('small').textContent = 'Drag to orbit';
}
mount().catch(console.warn);
