// Enhanced 3D Coffee Shop Scene
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb); // light sky blue

// Camera
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 1.8, 4);
camera.lookAt(0, 0.8, 0);

// Renderer
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.getElementById('container').appendChild(renderer.domElement);

// Lights
const ambientLight = new THREE.AmbientLight(0x404040, 0.7);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 0.9);
directionalLight.position.set(5, 15, 8);
scene.add(directionalLight);

// Floor
const floorGeometry = new THREE.PlaneGeometry(20, 20);
const floorMaterial = new THREE.MeshStandardMaterial({ color: 0x8b4513 });
const floor = new THREE.Mesh(floorGeometry, floorMaterial);
floor.rotation.x = -Math.PI / 2;
floor.position.y = 0;
scene.add(floor);

// Simple back wall (optional)
const wallGeometry = new THREE.PlaneGeometry(10, 4);
const wallMaterial = new THREE.MeshStandardMaterial({ color: 0x8b4513, side: THREE.DoubleSide });
const backWall = new THREE.Mesh(wallGeometry, wallMaterial);
backWall.position.set(0, 2, -5);
backWall.rotation.y = Math.PI;
scene.add(backWall);

// Table
const tableTopGeo = new THREE.BoxGeometry(1.8, 0.1, 1.2);
const tableTopMat = new THREE.MeshStandardMaterial({ color: 0x8b4513 });
const tableTop = new THREE.Mesh(tableTopGeo, tableTopMat);
tableTop.position.y = 0.55;
scene.add(tableTop);

const legGeo = new THREE.BoxGeometry(0.1, 0.5, 0.1);
const legMat = new THREE.MeshStandardMaterial({ color: 0x8b4513 });
const positions = [
  { x: -0.85, z: -0.55 },
  { x: 0.85, z: -0.55 },
  { x: -0.85, z: 0.55 },
  { x: 0.85, z: 0.55 }
];
positions.forEach(pos => {
  const leg = new THREE.Mesh(legGeo, legMat);
  leg.position.set(pos.x, 0.25, pos.z);
  scene.add(leg);
});

// Coffee Cup
const cupHeight = 0.5;
const cupRadiusTop = 0.25;
const cupRadiusBottom = 0.15;
const cupGeometry = new THREE.CylinderGeometry(cupRadiusBottom, cupRadiusTop, cupHeight, 32);
const cupMaterial = new THREE.MeshStandardMaterial({ color: 0x8b4513 });
const cup = new THREE.Mesh(cupGeometry, cupMaterial);
cup.position.set(0, 0.55 + cupHeight/2, 0);
scene.add(cup);

// Steam (simple animated cylinders)
const steamGroup = new THREE.Group();
scene.add(steamGroup);

function createSteam() {
  const steamGeo = new THREE.CylinderGeometry(0.02, 0.01, 0.3, 8);
  const steamMat = new THREE.MeshStandardMaterial({ color: 0xffffff, opacity: 0.6, transparent: true });
  const steam = new THREE.Mesh(steamGeo, steamMat);
  steam.position.set(
    (Math.random() - 0.5) * 0.1,
    0.55 + cupHeight + 0.15,
    (Math.random() - 0.5) * 0.1
  );
  steam.scale.y = 0.5 + Math.random();
  steamGroup.add(steam);
  return steam;
}

const steamParticles = [];
for (let i = 0; i < 5; i++) {
  steamParticles.push(createSteam());
}

// Animation
const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);

  const elapsed = clock.getElapsedTime();

  // Animate steam rising and fading
  steamParticles.forEach(steam => {
    steam.position.y += 0.005;
    steam.scale.y += 0.002;
    steam.material.opacity -= 0.003;
    if (steam.material.opacity <= 0) {
      // reset steam
      steam.position.y = 0.55 + cupHeight + 0.15;
      steam.position.x = (Math.random() - 0.5) * 0.1;
      steam.position.z = (Math.random() - 0.5) * 0.1;
      steam.scale.y = 0.5 + Math.random();
      steam.material.opacity = 0.6;
    }
  });

  // Slowly rotate the whole scene for a gentle ambience
  // tableTop.rotation.y = elapsed * 0.05;

  renderer.render(scene, camera);
}

animate();

// Resize handling
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});