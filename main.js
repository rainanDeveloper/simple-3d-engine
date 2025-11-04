import { Camera } from "./src/camera.js";
import { Cube } from "./src/cube.js";
import { Vector3 } from "./src/math/vectors.js";
import { Renderer } from "./src/renderer.js";

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const ctx = canvas.getContext('2d');

const cube = new Cube(new Vector3(0, 0, 0), 4, 3);
const camera = new Camera(canvas.height, new Vector3(0, 0, -12));

canvas.addEventListener('wheel', (event) => { // zoom in/out support
  event.preventDefault();
  camera.zoom(- event.deltaY);
});

const renderer = new Renderer(ctx, canvas);
renderer.renderEdges = true;

cube.rotateY(0.5);
renderer.renderElement(cube, camera);
// function animate() {
//   ctx.clearRect(0, 0, canvas.width, canvas.height);
//   requestAnimationFrame(animate);
// }

// animate();