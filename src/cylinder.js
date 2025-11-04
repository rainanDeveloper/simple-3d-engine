import { Vector3 } from "./math/vectors.js"
import { ThreeDElement } from "./three-d-element.js"

export class Cylinder extends ThreeDElement {
  constructor(center, height, radius, verticesAmount = 32) {
    const vertices = []
    const edges = []
    super(center, vertices, edges)
    this.center = center
    this.height = height
    this.radius = radius
    this.verticesAmount = verticesAmount

    this.vertices = this.createVertices();
    this.edges = this.createEdges();
  }

  createVertices() {
    const topCenter = new Vector3(
      this.center.x,
      this.center.y + this.height / 2,
      this.center.z
    );

    const bottomCenter = new Vector3(
      this.center.x,
      this.center.y - this.height / 2,
      this.center.z
    );

    const topVertices = this.createCircleFromCenter(topCenter);
    const bottomVertices = this.createCircleFromCenter(bottomCenter);

    return [
      ...topVertices,
      ...bottomVertices
    ]
  }

  createCircleFromCenter(center) {
    const vertices = [];
    const step = (2 * Math.PI) / this.verticesAmount;

    for (let i = 0; i < this.verticesAmount; i++) {
      const angle = i * step;
      const x = center.x + this.radius * Math.cos(angle);
      const z = center.z + this.radius * Math.sin(angle);
      const y = center.y;

      vertices.push(new Vector3(x, y, z));
    }

    return vertices;
  }

  createEdges() {
    const edges = [];

    // Top circle edges
    for (let i = 0; i < this.verticesAmount; i++) {
      edges.push([i, (i + 1) % this.verticesAmount]);
    }

    // Bottom circle edges
    for (let i = 0; i < this.verticesAmount; i++) {
      edges.push([
        i + this.verticesAmount,
        ((i + 1) % this.verticesAmount) + this.verticesAmount,
      ]);
    }

    // Side edges (connect top and bottom)
    for (let i = 0; i < this.verticesAmount; i++) {
      edges.push([i, i + this.verticesAmount]);
    }

    return edges;
  }
}