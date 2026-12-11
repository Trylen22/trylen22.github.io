import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { createInk, normalDepthMaterial } from '../ink.js';

async function mount() {
  const host = document.querySelector('.trainer');
  const canvas = host.querySelector('canvas');
  const views = host.querySelector('.views');
  const model = await new GLTFLoader().loadAsync('opta.glb');
  const renderer = new THREE.WebGLRenderer({canvas});
  const dpr = Math.min(devicePixelRatio, 2);
  renderer.setPixelRatio(dpr);
  const ink = createInk(renderer, {dpr,hatch:5,wobble:.6});
  const mesh = model.scene.children[0];
  mesh.geometry = mesh.geometry.toNonIndexed();
  mesh.geometry.computeVertexNormals();
  mesh.material = normalDepthMaterial();
  const camera = new THREE.OrthographicCamera(-1,1,1,-1,.01,3);
  const angles = [[.62,.36],[0,0],[Math.PI/2,0]];
  let [yaw,pitch] = angles[0];

  function draw() {
    const {clientWidth:w,clientHeight:h} = host;
    const half = w/h < 1 ? .34 : .30;
    camera.top = half;
    camera.bottom = -half;
    camera.right = half*w/h;
    camera.left = -camera.right;
    camera.updateProjectionMatrix();
    camera.position.setFromSphericalCoords(.43, Math.PI/2-pitch, yaw);
    camera.lookAt(0,0,0);
    ink.render(model.scene,camera);
  }
  function resize() {
    const {clientWidth:w,clientHeight:h} = host;
    renderer.setSize(w,h,false);
    ink.setSize(w,h);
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
  buttons.forEach((btn,i) => btn.onclick = () => rotate(...angles[i],i));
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
