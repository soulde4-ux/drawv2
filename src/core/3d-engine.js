
import * as THREE from 'three';
import { extrudeWallsToRoof } from './roof-extrusion.js';

export function init3D(sceneData) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
  const renderer = new THREE.WebGLRenderer();

  document.body.appendChild(renderer.domElement);

  const walls = extrudeWallsToRoof(sceneData.walls);

  walls.forEach(w => {
    const geo = new THREE.BoxGeometry(1, w.height, 1);
    const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial());
    scene.add(mesh);
  });

  camera.position.z = 5;

  function animate() {
    requestAnimationFrame(animate);
    renderer.render(scene, camera);
  }
  animate();
}
