import { Vector3 } from "./math/vectors.js";
import { ThreeDElement } from "./three-d-element.js";

export class Cube extends ThreeDElement {
  constructor(center, size) {
    const vertices = []
    const edges = []
    const faces = []
    super(center, vertices, edges, faces);
    this.center = center;
    this.size = size;
    this.vertices = this.createVertices();
    this.edges = this.createEdges();
    this.faces = this.createFaces();
  }

  createVertices() {
    const s = this.size / 2;
    const { x, y, z } = this.center;

    return [
      new Vector3(x - s, y - s, z - s),
      new Vector3(x + s, y - s, z - s),
      new Vector3(x + s, y + s, z - s),
      new Vector3(x - s, y + s, z - s),
      new Vector3(x - s, y - s, z + s),
      new Vector3(x + s, y - s, z + s),
      new Vector3(x + s, y + s, z + s),
      new Vector3(x - s, y + s, z + s)
    ];
  }

  createEdges() {
    return [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7]
    ];
  }

  createFaces() {
    return [
      [0, 1, 2, 3],
      [4, 5, 6, 7],
      [0, 1, 5, 4],
      [2, 3, 7, 6],
      [1, 2, 6, 5],
      [0, 3, 7, 4],
    ]
  }
}