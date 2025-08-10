// import * as THREE from "three";
// import { OrbitControls } from "jsm/controls/OrbitControls.js";
// import spline from "./spline.js";
// import { EffectComposer } from "jsm/postprocessing/EffectComposer.js";
// import { RenderPass } from "jsm/postprocessing/RenderPass.js";
// import { UnrealBloomPass } from "jsm/postprocessing/UnrealBloomPass.js";

// const w = window.innerWidth;
// const h = window.innerHeight;
// const scene = new THREE.Scene();
// scene.fog = new THREE.FogExp2(0x000000, 0.3);
// const camera = new THREE.PerspectiveCamera(75, w / h, 0.1, 1000);
// camera.position.z = 5;
// const renderer = new THREE.WebGLRenderer({ antialias: true });
// renderer.setSize(w, h);
// document.body.appendChild(renderer.domElement);

// const controls = new OrbitControls(camera, renderer.domElement);
// controls.enableDamping = true;
// controls.dampingFactor = 0.03;

// // post-processing
// const renderScene = new RenderPass(scene, camera);
// const bloomPass = new UnrealBloomPass(new THREE.Vector2(w, h), 1.5, 0.4, 100);
// bloomPass.threshold = 0.002;
// bloomPass.strength = 2.5;
// bloomPass.radius = 0;
// const composer = new EffectComposer(renderer);
// composer.addPass(renderScene);
// composer.addPass(bloomPass);

// // create a line geometry from the spline
// const points = spline.getPoints(100);
// const geometry = new THREE.BufferGeometry().setFromPoints(points);
// const material = new THREE.LineBasicMaterial({ color: 0xff0000 });
// const line = new THREE.Line(geometry, material);
// // scene.add(line);

// // create a tube geometry form the spline
// const tubeGeo = new THREE.TubeGeometry(spline, 222, 0.65, 16, true);

// // cretae edges geometry from the spline
// const edges = new THREE.EdgesGeometry(tubeGeo, 0.2);
// const lineMat = new THREE.LineBasicMaterial({ color: 0xff0000 });
// const tubeLines = new THREE.LineSegments(edges, lineMat);
// scene.add(tubeLines);

// const numBoxes = 55;
// const size = 0.075;
// const boxGeo = new THREE.BoxGeometry(size, size, size);
// for (let i = 0; i < numBoxes; i += 1) {
//   const boxMat = new THREE.MeshBasicMaterial({
//     color: 0xffffff,
//     wireframe: true,
//   });
//   const box = new THREE.Mesh(boxGeo, boxMat);
//   const p = (i / numBoxes + Math.random() * 0.1) % 1;
//   const pos = tubeGeo.parameters.path.getPointAt(p);
//   pos.x += Math.random() - 0.4;
//   pos.z += Math.random() - 0.4;
//   box.position.copy(pos);
//   const rote = new THREE.Vector3(
//     Math.random() * Math.PI,
//     Math.random() * Math.PI,
//     Math.random() * Math.PI
//   );
//   box.rotation.set(rote.x, rote.y, rote.z);
//   const edges = new THREE.EdgesGeometry(boxGeo, 0.2);
//   const color = new THREE.Color().setHSL(p, 1, 0.5);
//   const lineMat = new THREE.LineBasicMaterial({ color });
//   const boxLines = new THREE.LineSegments(edges, lineMat);
//   boxLines.position.copy(pos);
//   boxLines.rotation.set(rote.x, rote.y, rote.z);
//   //   scene.add(box);
//   scene.add(boxLines);
// }

// function updateCamera(t) {
//   const time = t * 0.1;
//   const loopTime = 8 * 1000;
//   const p = (time % loopTime) / loopTime;
//   const pos = tubeGeo.parameters.path.getPointAt(p);
//   const lookAt = tubeGeo.parameters.path.getPointAt((p + 0.03) % 1);
//   camera.position.copy(pos);
//   camera.lookAt(lookAt);
// }

// function animate(t = 0) {
//   requestAnimationFrame(animate);
//   updateCamera(t);
//   composer.render(scene, camera);
//   controls.update();
// }

// animate();

// function handleWindowResize() {
//   camera.aspect = window.innerWidth / window.innerHeight;
//   camera.updateProjectionMatrix();
//   renderer.setSize(window.innerWidth, window.innerHeight);
// }
// window.addEventListener("resize", handleWindowResize, false);

import * as THREE from "three";
import { OrbitControls } from "jsm/controls/OrbitControls.js";
import spline from "./spline.js";
import { EffectComposer } from "jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "jsm/postprocessing/UnrealBloomPass.js";

const w = window.innerWidth;
const h = window.innerHeight;
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x000000, 0.1); // Reduced fog for better visibility
const camera = new THREE.PerspectiveCamera(75, w / h, 0.1, 1000);
camera.position.z = 5;
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(w, h);
renderer.toneMapping = THREE.ReinhardToneMapping;
renderer.toneMappingExposure = 2.3;
document.body.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.03;

// Enhanced post-processing for the wormhole effect
const renderScene = new RenderPass(scene, camera);
const bloomPass = new UnrealBloomPass(new THREE.Vector2(w, h), 3, 0.4, 0.85);
bloomPass.threshold = 0.01;
bloomPass.strength = 2;
bloomPass.radius = 0.3;
const composer = new EffectComposer(renderer);
composer.addPass(renderScene);
composer.addPass(bloomPass);

// Create the main wormhole tube with grid pattern
const tubeGeo = new THREE.TubeGeometry(spline, 300, 1.2, 32, true);

// Create the main wireframe tunnel structure
const edges = new THREE.EdgesGeometry(tubeGeo, 0.2);
const tunnelMaterial = new THREE.LineBasicMaterial({
  color: 0x00ffaa, // Cyan-green color
  transparent: true,
  opacity: 0.8,
});
const tubeLines = new THREE.LineSegments(edges, tunnelMaterial);
scene.add(tubeLines);

// Create additional ring structures for the grid effect
const ringGeometry = new THREE.RingGeometry(0.5, 1.5, 32);
const numRings = 50;

for (let i = 0; i < numRings; i++) {
  const t = i / numRings;
  const pos = tubeGeo.parameters.path.getPointAt(t);
  const nextPos = tubeGeo.parameters.path.getPointAt((t + 0.01) % 1);

  // Create ring edges
  const ringEdges = new THREE.EdgesGeometry(ringGeometry);
  const ringMaterial = new THREE.LineBasicMaterial({
    color: new THREE.Color().setHSL(0.5 + t * 0.2, 1, 0.5),
    transparent: true,
    opacity: 0.6,
  });
  const ring = new THREE.LineSegments(ringEdges, ringMaterial);

  // Position and orient the ring
  ring.position.copy(pos);
  ring.lookAt(nextPos);
  ring.scale.setScalar(0.5 + t * 0.3);

  scene.add(ring);
}

// Create glowing nodes/particles
const numNodes = 200;
const nodeGeometry = new THREE.SphereGeometry(0.02, 6, 4);

for (let i = 0; i < numNodes; i++) {
  const nodeMaterial = new THREE.MeshBasicMaterial({
    color: new THREE.Color().setHSL(0.4 + Math.random() * 0.4, 1, 0.8),
    transparent: true,
    opacity: 0.9,
  });

  const node = new THREE.Mesh(nodeGeometry, nodeMaterial);

  // Position nodes along and around the tunnel
  const t = Math.random();
  const pos = tubeGeo.parameters.path.getPointAt(t);
  const radius = 0.5 + Math.random() * 1.5;
  const angle = Math.random() * Math.PI * 2;

  pos.x += Math.cos(angle) * radius;
  pos.y += Math.sin(angle) * radius;
  pos.z += (Math.random() - 0.5) * 0.5;

  node.position.copy(pos);
  node.userData = {
    originalPos: pos.clone(),
    phase: Math.random() * Math.PI * 2,
  };

  scene.add(node);
}

// Create connecting lines between nearby nodes
const nodes = scene.children.filter(
  (child) => child.geometry && child.geometry.type === "SphereGeometry"
);
const connectionLines = new THREE.BufferGeometry();
const connectionPositions = [];

for (let i = 0; i < nodes.length; i++) {
  for (let j = i + 1; j < nodes.length; j++) {
    const distance = nodes[i].position.distanceTo(nodes[j].position);
    if (distance < 0.8) {
      // Connect only nearby nodes
      connectionPositions.push(
        nodes[i].position.x,
        nodes[i].position.y,
        nodes[i].position.z,
        nodes[j].position.x,
        nodes[j].position.y,
        nodes[j].position.z
      );
    }
  }
}

connectionLines.setAttribute(
  "position",
  new THREE.Float32BufferAttribute(connectionPositions, 3)
);
const connectionMaterial = new THREE.LineBasicMaterial({
  color: 0x00ff88,
  transparent: true,
  opacity: 0.3,
});
const connections = new THREE.LineSegments(connectionLines, connectionMaterial);
scene.add(connections);

// Create floating wireframe cubes
const numCubes = 30;
const cubeSize = 0.1;
const cubeGeo = new THREE.BoxGeometry(cubeSize, cubeSize, cubeSize);

for (let i = 0; i < numCubes; i++) {
  const edges = new THREE.EdgesGeometry(cubeGeo);
  const t = Math.random();
  const color = new THREE.Color().setHSL(0.4 + t * 0.3, 1, 0.6);
  const cubeMaterial = new THREE.LineBasicMaterial({ color });
  const cube = new THREE.LineSegments(edges, cubeMaterial);

  const pos = tubeGeo.parameters.path.getPointAt(t);
  pos.x += (Math.random() - 0.5) * 2;
  pos.y += (Math.random() - 0.5) * 2;
  pos.z += (Math.random() - 0.5) * 2;

  cube.position.copy(pos);
  cube.rotation.set(
    Math.random() * Math.PI,
    Math.random() * Math.PI,
    Math.random() * Math.PI
  );

  cube.userData = {
    rotationSpeed: {
      x: (Math.random() - 0.5) * 0.02,
      y: (Math.random() - 0.5) * 0.02,
      z: (Math.random() - 0.5) * 0.02,
    },
  };

  scene.add(cube);
}

function updateCamera(t) {
  const time = t * 0.3; // Slower movement
  const loopTime = 15 * 1000; // Longer loop
  const p = (time % loopTime) / loopTime;
  const pos = tubeGeo.parameters.path.getPointAt(p);
  const lookAt = tubeGeo.parameters.path.getPointAt((p + 0.05) % 1);
  camera.position.copy(pos);
  camera.lookAt(lookAt);
}

function animate(t = 0) {
  requestAnimationFrame(animate);

  // Animate nodes with subtle pulsing
  scene.children.forEach((child) => {
    if (child.geometry && child.geometry.type === "SphereGeometry") {
      const pulseScale = 1 + Math.sin(t * 0.003 + child.userData.phase) * 0.2;
      child.scale.setScalar(pulseScale);

      // Subtle floating motion
      child.position.y =
        child.userData.originalPos.y +
        Math.sin(t * 0.002 + child.userData.phase) * 0.1;
    }

    // Rotate wireframe cubes
    if (child.userData && child.userData.rotationSpeed) {
      child.rotation.x += child.userData.rotationSpeed.x;
      child.rotation.y += child.userData.rotationSpeed.y;
      child.rotation.z += child.userData.rotationSpeed.z;
    }
  });

  // Update tunnel material opacity with subtle pulsing
  tunnelMaterial.opacity = 0.6 + Math.sin(t * 0.001) * 0.2;

  updateCamera(t);
  composer.render(scene, camera);
  controls.update();
}

animate();

function handleWindowResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  composer.setSize(window.innerWidth, window.innerHeight);
}
window.addEventListener("resize", handleWindowResize, false);
