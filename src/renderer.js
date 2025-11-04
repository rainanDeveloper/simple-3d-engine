import { Vector3 } from "./math/vectors.js";

export class Renderer {
  constructor(ctx, canvas, lightDirection = new Vector3(0.5, 1, 1).normalize()) {
    this.ctx = ctx;
    this.canvas = canvas;
    this.lightDirection = lightDirection;
    this.renderEdges = false;

    if (this.lightDirection.getLength() !== 1) {
      this.lightDirection = this.lightDirection.normalize();
    }
  }

  project(point, camera) {
    // Transform relative to camera
    const relative = point.subtract(camera.position);

    // Cull anything behind or too close
    if (relative.z <= 0.1) return null;

    const f = camera.focalLength;
    const x2d = (relative.x * f) / relative.z;
    const y2d = (relative.y * f) / relative.z;

    // Translate to screen center
    const cx = this.canvas.width / 2;
    const cy = this.canvas.height / 2;

    return { x: cx + x2d, y: cy - y2d };
  }

  renderElement(element, camera) {
    const projected = element.vertices.map(v => this.project(v, camera));

    if (this.renderEdges) {
      projected.forEach(v => {
        this.ctx.beginPath();
        this.ctx.fillStyle = "#0af";
        this.ctx.arc(v.x, v.y, 4, 0, 2 * Math.PI);
        this.ctx.fill();
      })
    }

    this.ctx.beginPath();
    for (const [a, b] of element.edges) {
      const v1 = projected[a];
      const v2 = projected[b];

      // Skip if either vertex is invalid
      if (!v1 || !v2) continue;

      this.ctx.moveTo(v1.x, v1.y);
      this.ctx.lineTo(v2.x, v2.y);
    }

    this.ctx.strokeStyle = '#0af';
    this.ctx.lineWidth = 2;
    this.ctx.stroke();
  }
}