// import GUI from 'lil-gui';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';

/**
 * Base
 */

const canvas = document.querySelector('canvas.webgl');
const scene = new THREE.Scene();

/**
 * Loaders
 */
const textureLoader = new THREE.TextureLoader();

const dracoLoader = new DRACOLoader();
dracoLoader.setDecoderPath('draco/');

const gltfLoader = new GLTFLoader();
gltfLoader.setDRACOLoader(dracoLoader);

/**
 * Textures / Materials
 */
const bakedTexture = textureLoader.load('iso.jpg');
bakedTexture.flipY = false;
bakedTexture.colorSpace = THREE.SRGBColorSpace;

const bakedMaterial = new THREE.MeshBasicMaterial({
  map: bakedTexture,
});

/**
 * Raycaster
 */
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

/**
 * Interactive objects
 */
let aboutMesh = null;
let projectsPlane = null;
let githubPlane = null;
let linkedinPlane = null;
let currentIntersect = null;

/**
 * Your links
 */
const GITHUB_URL = 'https://github.com/fsmali';
const LINKEDIN_URL = 'https://www.linkedin.com/in/ali-dede/';

/**
 * Popup DOM
 */
const aboutPopup = document.getElementById('aboutPopup');
const closePopup = document.getElementById('closePopup');
const projectsPanel = document.getElementById('projectsPanel');
const closeProjects = document.getElementById('closeProjects');

const closeAllPanels = () => {
  aboutPopup.classList.add('hidden');
  projectsPanel.classList.add('hidden');
};

/**
 * Close buttons
 */
if (closePopup) {
  closePopup.addEventListener('click', () => {
    closeAllPanels();
  });
}

if (closeProjects) {
  closeProjects.addEventListener('click', () => {
    closeAllPanels();
  });
}

/**
 * Load model
 */
gltfLoader.load('isoroom.glb', (gltf) => {
  gltf.scene.traverse((child) => {
    if (child.isMesh) {
      child.material = bakedMaterial;
    }
  });

  aboutMesh = gltf.scene.getObjectByName('about-plane');
  projectsPlane = gltf.scene.getObjectByName('projects-plane');
  githubPlane = gltf.scene.getObjectByName('github-plane');
  linkedinPlane = gltf.scene.getObjectByName('linkedin-plane');

  console.log('aboutMesh:', aboutMesh);
  console.log('projectsPlane:', projectsPlane);
  console.log('githubPlane:', githubPlane);
  console.log('linkedinPlane:', linkedinPlane);

  scene.add(gltf.scene);
});

/**
 * Sizes
 */
const sizes = {
  width: window.innerWidth,
  height: window.innerHeight,
};

window.addEventListener('resize', () => {
  sizes.width = window.innerWidth;
  sizes.height = window.innerHeight;

  camera.aspect = sizes.width / sizes.height;
  camera.updateProjectionMatrix();

  renderer.setSize(sizes.width, sizes.height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});

/**
 * Mouse move
 */
window.addEventListener('mousemove', (event) => {
  mouse.x = (event.clientX / sizes.width) * 2 - 1;
  mouse.y = -(event.clientY / sizes.height) * 2 + 1;
});

/**
 * Click
 */
window.addEventListener('click', () => {
  if (!currentIntersect) return;

  if (currentIntersect.object === aboutMesh) {
    closeAllPanels();
    aboutPopup.classList.remove('hidden');
  }

  if (currentIntersect.object === projectsPlane) {
    closeAllPanels();
    projectsPanel.classList.remove('hidden');
  }

  if (currentIntersect.object === githubPlane) {
    window.open(GITHUB_URL, '_blank', 'noopener,noreferrer');
  }

  if (currentIntersect.object === linkedinPlane) {
    window.open(LINKEDIN_URL, '_blank', 'noopener,noreferrer');
  }
});

/**
 * Camera
 */
const camera = new THREE.PerspectiveCamera(
  60,
  sizes.width / sizes.height,
  0.1,
  100,
);
camera.position.set(6, 5, 6);
scene.add(camera);

/**
 * Controls
 */
const controls = new OrbitControls(camera, canvas);
controls.target.set(0, 3, 0);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.minDistance = 3;
controls.maxDistance = 10;
controls.minPolarAngle = Math.PI / 4;
controls.maxPolarAngle = Math.PI / 2;
controls.minAzimuthAngle = Math.PI / 4 - 0.2;
controls.maxAzimuthAngle = Math.PI / 4 + 0.2;
controls.update();

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  alpha: true,
});
renderer.setSize(sizes.width, sizes.height);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setClearColor(0x000000, 0);

/**
 * Animate
 */
const tick = () => {
  raycaster.setFromCamera(mouse, camera);

  const clickableObjects = [];
  if (aboutMesh) clickableObjects.push(aboutMesh);
  if (projectsPlane) clickableObjects.push(projectsPlane);
  if (githubPlane) clickableObjects.push(githubPlane);
  if (linkedinPlane) clickableObjects.push(linkedinPlane);

  const intersects = raycaster.intersectObjects(clickableObjects);

  if (intersects.length > 0) {
    currentIntersect = intersects[0];
    document.body.style.cursor = 'pointer';
  } else {
    currentIntersect = null;
    document.body.style.cursor = 'default';
  }

  controls.update();
  renderer.render(scene, camera);
  window.requestAnimationFrame(tick);
};

tick();
