import { Vector3 } from "./math/vectors.js";

export class Camera {
  constructor(
    canvasHeight,
    position = new Vector3(0, 0, 0),
    rotation = new Vector3(0, 0, 0),
    fov = 45,
  ) {
    if (!canvasHeight) throw new Error('Camera focal length cannot be set if canvas size is not informed')
    this.position = position;
    this.rotation = rotation;
    this.fov = fov;

    // Convert FOV (in degrees) to focal length based on a virtual "sensor size"
    this.focalLength = (canvasHeight / 2) / Math.tan((this.fov / 2) * Math.PI / 180);
  }

  zoom(delta, target = new Vector3(0, 0, 0)) {
    // Direction from camera to target
    const direction = target.subtract(this.position).normalize();

    const distance = target.distance(this.position);


    const scaledDelta = delta * 0.01 * Math.log10(distance + 1);
    let newPosition = this.position.add(direction.scale(scaledDelta));

    // Clamp: don't go inside the target
    if (newPosition.distance(target) < 5) return; // minimum distance = 10 units
    this.position = newPosition;
  }
}